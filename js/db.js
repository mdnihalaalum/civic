/* Namma Alert - Shared Firebase Realtime Database & Security Layer */
(function (global) {
  "use strict";

  const FIREBASE_DB_URL =
    "https://civicpulse-demo-40b38-default-rtdb.asia-southeast1.firebasedatabase.app/civicpulse_db_v2.json";
  const DB_KEY = "civicpulse_db_v2";
  const SESSION_KEY = "civicpulse_active_session_v2";
  const LOCKOUT_KEY = "civicpulse_admin_lockout_v2";
  const SALT = "CP_SALT_2026_";
  const MAX_LOGIN_ATTEMPTS = 5;
  const LOCKOUT_DURATION_MS = 30 * 1000;

  let isSavingToCloud = false;
  let lastLocalSaveAt = 0;

  function hashPassword(plain) {
    const text = SALT + String(plain || "");
    let h1 = (0xdeadbeef ^ text.length) >>> 0;
    let h2 = (0x41c6ce57 ^ text.length) >>> 0;
    for (let i = 0; i < text.length; i++) {
      const ch = text.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761) >>> 0;
      h2 = Math.imul(h2 ^ ch, 1597334677) >>> 0;
    }
    h1 = (Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)) >>> 0;
    h2 = (Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)) >>> 0;
    return h2.toString(16).padStart(8, "0") + h1.toString(16).padStart(8, "0");
  }

  function escapeHTML(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizePhone(phone) {
    return String(phone || "").replace(/\D/g, "").slice(-10);
  }

  function generateId(prefix) {
    return prefix + "_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
  }

  function generateTrackingCode() {
    const num = Math.floor(100000 + Math.random() * 900000);
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let suffix = "";
    for (let i = 0; i < 4; i++) suffix += chars[Math.floor(Math.random() * chars.length)];
    return `NA-${num}-${suffix}`;
  }

  function formatTime(iso) {
    try {
      return new Date(iso).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (e) {
      return iso;
    }
  }

  function getSeedData() {
    const now = new Date();
    const tMinus = (mins) => new Date(now.getTime() - mins * 60000).toISOString();

    return {
      areas: [
        { id: "vinoba_nagar", name: "Vinoba Nagar", ward: "Ward 11", lat: 13.3379, lng: 77.1173 },
        { id: "ph_colony", name: "P.H. Colony", ward: "Ward 12", lat: 13.3412, lng: 77.1125 },
        { id: "sit_extension", name: "SIT Extension", ward: "Ward 14", lat: 13.3269, lng: 77.1261 },
        { id: "batawadi", name: "Batawadi", ward: "Ward 18", lat: 13.3176, lng: 77.1318 },
        { id: "kyathsandra", name: "Kyathsandra", ward: "Ward 22", lat: 13.3075, lng: 77.1456 }
      ],
      residents: [
        { id: "res_01", name: "Aarav Sharma", email: "aarav.vn@gmail.com", phone: "9845011111", areaId: "vinoba_nagar", role: "resident" },
        { id: "res_02", name: "Priya Nair", email: "priya.ph@gmail.com", phone: "9845022222", areaId: "ph_colony", role: "resident" },
        { id: "res_03", name: "Karthik Rao", email: "karthik.sit@gmail.com", phone: "9845033333", areaId: "sit_extension", role: "resident" },
        { id: "res_04", name: "Sneha Kulkarni", email: "sneha.bt@gmail.com", phone: "9845044444", areaId: "batawadi", role: "resident" },
        { id: "res_05", name: "Rohan Verma", email: "rohan.ky@gmail.com", phone: "9845055555", areaId: "kyathsandra", role: "resident" }
      ],
      admins: [
        { id: "adm_01", username: "admin_vn", passwordHash: "4e6e1deb402cbdee", name: "Vinoba Nagar Ward Officer", areaId: "vinoba_nagar", role: "admin" },
        { id: "adm_02", username: "admin_ph", passwordHash: "f8c3b85563574182", name: "P.H. Colony Ward Officer", areaId: "ph_colony", role: "admin" },
        { id: "adm_03", username: "admin_sit", passwordHash: "e06b8feca637f97b", name: "SIT Extension Ward Officer", areaId: "sit_extension", role: "admin" },
        { id: "adm_04", username: "admin_bt", passwordHash: "905ccae02e6d8616", name: "Batawadi Ward Officer", areaId: "batawadi", role: "admin" },
        { id: "adm_05", username: "admin_ky", passwordHash: "0430f9f7ef70e3a5", name: "Kyathsandra Ward Officer", areaId: "kyathsandra", role: "admin" }
      ],
      alerts: [
        {
          id: "alt_seed_1",
          areaId: "vinoba_nagar",
          category: "Water Supply",
          priority: "CRITICAL",
          title: "Water supply interruption near 2nd Cross",
          description: "Main pipeline pressure check underway. Water supply will be restored by 1:30 PM.",
          eta: "1:30 PM",
          status: "active",
          createdBy: "Vinoba Nagar Ward Officer",
          createdAt: tMinus(45),
          resolvedAt: null
        },
        {
          id: "alt_seed_2",
          areaId: "ph_colony",
          category: "Electricity",
          priority: "HIGH",
          title: "Scheduled power maintenance, 10 AM to 1 PM",
          description: "BESCOM transformer servicing on Main Road. Please plan lifts and home equipment accordingly.",
          eta: "1:00 PM",
          status: "active",
          createdBy: "P.H. Colony Ward Officer",
          createdAt: tMinus(30),
          resolvedAt: null
        },
        {
          id: "alt_seed_3",
          areaId: "sit_extension",
          category: "Transportation",
          priority: "MEDIUM",
          title: "City bus route 4B diverted via 11th Main",
          description: "Due to drainage pipeline repair near SIT Main Gate, temporary stops are marked at the ward office.",
          eta: "2:15 PM",
          status: "active",
          createdBy: "SIT Extension Ward Officer",
          createdAt: tMinus(20),
          resolvedAt: null
        }
      ],
      schemes: [
        {
          id: "sch_seed_1",
          areaId: "vinoba_nagar",
          postType: "scheme",
          title: "Rooftop Solar Subsidy Drive 2026",
          department: "Energy & Civic Welfare",
          details: "Residents can apply for up to 40% subsidy on 1kW to 3kW rooftop solar panels at the ward office.",
          deadline: "31 Dec 2026",
          createdAt: tMinus(180)
        },
        {
          id: "sch_seed_2",
          areaId: "sit_extension",
          postType: "announcement",
          title: "LED Streetlight Upgrade Phase II",
          department: "",
          details: "Smart LED lights are being installed across all cross roads in SIT Extension this week.",
          deadline: "",
          createdAt: tMinus(120)
        }
      ],
      tickets: [],
      smsLogs: [
        {
          id: "sms_seed_1",
          areaId: "vinoba_nagar",
          recipientId: "res_01",
          recipientName: "Aarav Sharma",
          recipientPhone: "+91 9845011111",
          message: "[Namma Alert] Welcome to Vinoba Nagar Ward Board. You will receive SMS notices here when alerts are resolved.",
          sentAt: tMinus(200),
          read: false
        }
      ]
    };
  }

  function normalizeDB(data) {
    const seed = getSeedData();
    if (!data || typeof data !== "object") return seed;
    return {
      areas: Array.isArray(data.areas) && data.areas.length ? data.areas : seed.areas,
      residents: Array.isArray(data.residents) && data.residents.length ? data.residents : seed.residents,
      admins: Array.isArray(data.admins) && data.admins.length ? data.admins : seed.admins,
      alerts: Array.isArray(data.alerts) ? data.alerts : [],
      schemes: Array.isArray(data.schemes) ? data.schemes : [],
      tickets: Array.isArray(data.tickets) ? data.tickets : [],
      smsLogs: Array.isArray(data.smsLogs) ? data.smsLogs : []
    };
  }

  function loadDB() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      if (!raw) {
        const seed = getSeedData();
        localStorage.setItem(DB_KEY, JSON.stringify(seed));
        return seed;
      }
      return normalizeDB(JSON.parse(raw));
    } catch (e) {
      const seed = getSeedData();
      localStorage.setItem(DB_KEY, JSON.stringify(seed));
      return seed;
    }
  }

  function pushToCloud(db) {
    isSavingToCloud = true;
    lastLocalSaveAt = Date.now();
    return fetch(FIREBASE_DB_URL, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(db)
    })
      .catch((err) => console.warn("Cloud sync push failed:", err))
      .finally(() => {
        isSavingToCloud = false;
      });
  }

  function saveDB(db) {
    const clean = normalizeDB(db);
    localStorage.setItem(DB_KEY, JSON.stringify(clean));
    pushToCloud(clean);
  }

  async function syncFromCloud() {
    if (isSavingToCloud || Date.now() - lastLocalSaveAt < 1800) return;
    try {
      const res = await fetch(FIREBASE_DB_URL, { cache: "no-store" });
      if (!res.ok) return;
      const cloudData = await res.json();
      if (!cloudData) {
        pushToCloud(loadDB());
        return;
      }
      const normalized = normalizeDB(cloudData);
      const nextStr = JSON.stringify(normalized);
      if (localStorage.getItem(DB_KEY) !== nextStr) {
        localStorage.setItem(DB_KEY, nextStr);
        window.dispatchEvent(new CustomEvent("db:updated"));
      }
    } catch (e) {
      // Offline fallback
    }
  }

  syncFromCloud();
  setInterval(syncFromCloud, 2000);

  function resetDB() {
    const session = getSession();
    if (!session || session.role !== "admin") throw new Error("Unauthorized");
    const seed = getSeedData();
    saveDB(seed);
    return seed;
  }

  function getSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      return s && s.role && s.id ? s : null;
    } catch (e) {
      return null;
    }
  }

  function setSession(s) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(s));
  }

  function clearSession() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  function getLockoutState() {
    try {
      const raw = localStorage.getItem(LOCKOUT_KEY);
      return raw ? JSON.parse(raw) : { attempts: 0, lockedUntil: 0 };
    } catch (e) {
      return { attempts: 0, lockedUntil: 0 };
    }
  }

  function setLockoutState(state) {
    localStorage.setItem(LOCKOUT_KEY, JSON.stringify(state));
  }

  function loginResident(identifier) {
    const clean = String(identifier || "").trim();
    if (!clean) return { ok: false, error: "Enter your Gmail address or 10-digit phone number." };

    const db = loadDB();
    const lowerEmail = clean.toLowerCase();
    const cleanPhone = normalizePhone(clean);

    const user = db.residents.find((r) => {
      return r.email.toLowerCase() === lowerEmail || (cleanPhone.length === 10 && normalizePhone(r.phone) === cleanPhone);
    });

    if (!user) return { ok: false, error: "No resident account found for that Gmail or Phone number." };

    const session = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      areaId: user.areaId,
      role: "resident",
      loginAt: new Date().toISOString()
    };
    setSession(session);
    return { ok: true, session };
  }

  function loginAdmin(username, password) {
    const now = Date.now();
    const lock = getLockoutState();
    if (lock.lockedUntil && now < lock.lockedUntil) {
      const secs = Math.ceil((lock.lockedUntil - now) / 1000);
      return { ok: false, error: `Locked out. Try again in ${secs}s.` };
    }

    const cleanUser = String(username || "").trim();
    const cleanPass = String(password || "");
    if (!cleanUser || !cleanPass) return { ok: false, error: "Admin ID and Password are required." };

    const db = loadDB();
    const admin = db.admins.find((a) => a.username === cleanUser);
    if (!admin || admin.passwordHash !== hashPassword(cleanPass)) {
      const nextAttempts = (lock.attempts || 0) + 1;
      if (nextAttempts >= MAX_LOGIN_ATTEMPTS) {
        setLockoutState({ attempts: 0, lockedUntil: now + LOCKOUT_DURATION_MS });
        return { ok: false, error: "Too many failed attempts. Locked for 30 seconds." };
      }
      setLockoutState({ attempts: nextAttempts, lockedUntil: 0 });
      return { ok: false, error: `Invalid Admin ID or Password (${MAX_LOGIN_ATTEMPTS - nextAttempts} left).` };
    }

    setLockoutState({ attempts: 0, lockedUntil: 0 });
    const session = {
      id: admin.id,
      username: admin.username,
      name: admin.name,
      areaId: admin.areaId,
      role: "admin",
      loginAt: new Date().toISOString()
    };
    setSession(session);
    return { ok: true, session };
  }

  function findNearestArea(lat, lng) {
    const db = loadDB();
    let best = db.areas[0];
    let minDist = Infinity;
    for (const a of db.areas) {
      const dLat = (a.lat - lat) * Math.PI / 180;
      const dLng = (a.lng - lng) * Math.PI / 180;
      const x = Math.sin(dLat / 2) ** 2 +
        Math.cos(lat * Math.PI / 180) * Math.cos(a.lat * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
      const dist = 2 * 6371 * Math.asin(Math.sqrt(x));
      if (dist < minDist) {
        minDist = dist;
        best = a;
      }
    }
    return { area: best, distanceKm: Number(minDist.toFixed(2)) };
  }

  function getAreaName(areaId) {
    const db = loadDB();
    const found = db.areas.find((a) => a.id === areaId);
    return found ? found.name : areaId;
  }

  function updateResidentArea(newAreaId) {
    const session = getSession();
    if (!session || session.role !== "resident") throw new Error("Unauthorized");
    const db = loadDB();
    if (!db.areas.some((a) => a.id === newAreaId)) throw new Error("Invalid area");
    session.areaId = newAreaId;
    setSession(session);
    const res = db.residents.find((r) => r.id === session.id);
    if (res) {
      res.areaId = newAreaId;
      saveDB(db);
    }
    return session;
  }

  function submitTicket({ title, category, description, exactLocation, photoDataUrl, lat, lng, capturedAt }) {
    const session = getSession();
    if (!session || session.role !== "resident") throw new Error("Unauthorized");

    const validImageRegex = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;
    if (!photoDataUrl || !validImageRegex.test(photoDataUrl)) {
      throw new Error("Live camera capture is required.");
    }
    if (photoDataUrl.length > 1600000) throw new Error("Captured image is too large.");
    if (typeof lat !== "number" || typeof lng !== "number" || Number.isNaN(lat) || Number.isNaN(lng)) {
      throw new Error("Live GPS coordinates are required.");
    }

    const db = loadDB();
    const ticket = {
      id: generateId("tkt"),
      trackingCode: generateTrackingCode(),
      areaId: session.areaId,
      residentId: session.id,
      residentName: session.name,
      residentPhone: session.phone,
      title: String(title || category || "Civic Issue").trim().slice(0, 100),
      category: String(category || "General").slice(0, 60),
      description: String(description || "").trim().slice(0, 500),
      exactLocation: String(exactLocation || "").trim().slice(0, 120),
      photoDataUrl,
      resolvedPhotoDataUrl: null,
      resolvedAt: null,
      lat: Number(lat.toFixed(6)),
      lng: Number(lng.toFixed(6)),
      capturedAt: capturedAt || new Date().toISOString(),
      status: "Submitted",
      createdAt: new Date().toISOString()
    };
    db.tickets.unshift(ticket);
    saveDB(db);
    return ticket;
  }

  function deleteTicketAsResident(ticketId) {
    const session = getSession();
    if (!session || session.role !== "resident") throw new Error("Unauthorized");

    const db = loadDB();
    const idx = db.tickets.findIndex((t) => t.id === ticketId && t.residentId === session.id);
    if (idx === -1) throw new Error("Complaint not found.");

    db.tickets.splice(idx, 1);
    saveDB(db);
    return true;
  }

  function markSmsAsRead(areaId, residentId) {
    const db = loadDB();
    let changed = false;
    db.smsLogs.forEach((sms) => {
      if (sms.areaId === areaId && (!sms.recipientId || sms.recipientId === residentId) && !sms.read) {
        sms.read = true;
        changed = true;
      }
    });
    if (changed) saveDB(db);
  }

  function pushAlert({ category, priority, title, description, eta }) {
    const session = getSession();
    if (!session || session.role !== "admin") throw new Error("Unauthorized");

    const db = loadDB();
    const alert = {
      id: generateId("alt"),
      areaId: session.areaId,
      category: String(category || "General Announcement").slice(0, 50),
      priority: String(priority || "HIGH").toUpperCase(),
      title: String(title || "").trim().slice(0, 120),
      description: String(description || "").trim().slice(0, 600),
      eta: String(eta || "").trim().slice(0, 60),
      status: "active",
      createdBy: session.name,
      createdAt: new Date().toISOString(),
      resolvedAt: null
    };
    db.alerts.unshift(alert);
    saveDB(db);
    return alert;
  }

  function resolveAlertAndSendSMS(alertId) {
    const session = getSession();
    if (!session || session.role !== "admin") throw new Error("Unauthorized");

    const db = loadDB();
    const alert = db.alerts.find((a) => a.id === alertId && a.areaId === session.areaId);
    if (!alert) throw new Error("Alert not found in your assigned area.");
    if (alert.status === "resolved") return { alert, sentCount: 0 };

    alert.status = "resolved";
    alert.resolvedAt = new Date().toISOString();

    const areaName = getAreaName(session.areaId);
    const areaResidents = db.residents.filter((r) => r.areaId === session.areaId);
    let sentCount = 0;

    areaResidents.forEach((res) => {
      db.smsLogs.unshift({
        id: generateId("sms"),
        areaId: session.areaId,
        recipientId: res.id,
        recipientName: res.name,
        recipientPhone: "+91 " + res.phone,
        message: `[Namma Alert - ${areaName}] RESOLVED: "${alert.title}" (${alert.category}) is now completed. Normal service restored.`,
        sentAt: new Date().toISOString(),
        read: false
      });
      sentCount++;
    });

    saveDB(db);
    return { alert, sentCount };
  }

  function pushScheme({ postType, title, department, details, deadline }) {
    const session = getSession();
    if (!session || session.role !== "admin") throw new Error("Unauthorized");

    const type = postType === "announcement" ? "announcement" : "scheme";
    const db = loadDB();
    const scheme = {
      id: generateId("sch"),
      areaId: session.areaId,
      postType: type,
      title: String(title || "").trim().slice(0, 120),
      department: type === "scheme" ? String(department || "").trim().slice(0, 80) : "",
      details: String(details || "").trim().slice(0, 600),
      deadline: type === "scheme" ? String(deadline || "").trim().slice(0, 50) : "",
      createdAt: new Date().toISOString()
    };
    db.schemes.unshift(scheme);
    saveDB(db);
    return scheme;
  }

  function updateTicketStatus(ticketId, newStatus, resolvedPhotoDataUrl) {
    const session = getSession();
    if (!session || session.role !== "admin") throw new Error("Unauthorized");

    const allowed = ["Submitted", "Under Review", "In Progress", "Resolved"];
    if (!allowed.includes(newStatus)) throw new Error("Invalid status");

    const db = loadDB();
    const ticket = db.tickets.find((t) => t.id === ticketId && t.areaId === session.areaId);
    if (!ticket) throw new Error("Ticket not found in your assigned area.");

    if (newStatus === "Resolved") {
      const validImageRegex = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
      if (!resolvedPhotoDataUrl || !validImageRegex.test(resolvedPhotoDataUrl)) {
        throw new Error("A resolved proof photo is compulsory before marking a complaint as Resolved.");
      }
      if (resolvedPhotoDataUrl.length > 1600000) {
        throw new Error("Resolved photo is too large.");
      }
      ticket.resolvedPhotoDataUrl = resolvedPhotoDataUrl;
      ticket.resolvedAt = new Date().toISOString();

      const areaName = getAreaName(session.areaId);
      db.smsLogs.unshift({
        id: generateId("sms"),
        areaId: session.areaId,
        recipientId: ticket.residentId,
        recipientName: ticket.residentName,
        recipientPhone: "+91 " + ticket.residentPhone,
        message: `[Namma Alert - ${areaName}] Your complaint ${ticket.trackingCode || ""} (${ticket.category}) has been RESOLVED with proof photo. Open My Complaints to view.`,
        sentAt: new Date().toISOString(),
        read: false
      });
    }

    ticket.status = newStatus;
    saveDB(db);
    return ticket;
  }

  function deleteTicketAsAdmin(ticketId) {
    const session = getSession();
    if (!session || session.role !== "admin") throw new Error("Unauthorized");

    const db = loadDB();
    const idx = db.tickets.findIndex((t) => t.id === ticketId && t.areaId === session.areaId);
    if (idx === -1) throw new Error("Complaint not found in your assigned area.");
    if (db.tickets[idx].status !== "Resolved") {
      throw new Error("Only resolved complaints can be deleted by admin.");
    }

    db.tickets.splice(idx, 1);
    saveDB(db);
    return true;
  }

  function showToast(message, type = "info") {
    let container = document.getElementById("toastContainer");
    if (!container) {
      container = document.createElement("div");
      container.id = "toastContainer";
      container.className = "toast-container";
      document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3800);
  }

  global.DB = {
    DB_KEY,
    escapeHTML,
    formatTime,
    loadDB,
    resetDB,
    getSession,
    clearSession,
    loginResident,
    loginAdmin,
    findNearestArea,
    getAreaName,
    updateResidentArea,
    submitTicket,
    deleteTicketAsResident,
    markSmsAsRead,
    pushAlert,
    resolveAlertAndSendSMS,
    pushScheme,
    updateTicketStatus,
    deleteTicketAsAdmin,
    showToast
  };
})(window);
