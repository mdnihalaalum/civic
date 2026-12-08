/* CivicPulse Shared Database & Security Layer (Firebase Realtime DB + localStorage cache) */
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

  // Deterministic hash (works offline and online)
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

  // Strict XSS Sanitizer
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
    return prefix + "_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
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

  // Seed Database: 5 Areas, 1 Public Resident per Area, 1 Admin per Area
  function getSeedData() {
    const now = new Date();
    const tMinus = (mins) => new Date(now.getTime() - mins * 60000).toISOString();

    return {
      areas: [
        { id: "vinoba_nagar", name: "Vinoba Nagar", lat: 13.3379, lng: 77.1173 },
        { id: "ph_colony", name: "P.H. Colony", lat: 13.3412, lng: 77.1125 },
        { id: "sit_extension", name: "SIT Extension", lat: 13.3269, lng: 77.1261 },
        { id: "batawadi", name: "Batawadi", lat: 13.3176, lng: 77.1318 },
        { id: "kyathsandra", name: "Kyathsandra", lat: 13.3075, lng: 77.1456 }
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
          title: "Morning Water Tanker Schedule Delayed",
          description: "Main pipeline pressure check near 2nd Cross. Supply expected to resume by 1:30 PM.",
          eta: "1:30 PM",
          status: "active",
          createdBy: "Vinoba Nagar Ward Officer",
          createdAt: tMinus(45),
          resolvedAt: null
        },
        {
          id: "alt_seed_2",
          areaId: "ph_colony",
          category: "Power Cut",
          title: "Scheduled Feeder Maintenance",
          description: "BESCOM transformer servicing on Main Road. Power will be restored within 2 hours.",
          eta: "2:00 PM",
          status: "active",
          createdBy: "P.H. Colony Ward Officer",
          createdAt: tMinus(30),
          resolvedAt: null
        },
        {
          id: "alt_seed_3",
          areaId: "sit_extension",
          category: "Bus Delay",
          title: "City Bus Route 4B Delayed by 25 Mins",
          description: "Traffic diversion near SIT Main Gate due to drainage repair work.",
          eta: "12:15 PM",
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
          title: "Rooftop Solar Subsidy Drive 2026",
          department: "Energy & Civic Welfare",
          details: "Residents can apply for up to 40% subsidy on 1kW–3kW rooftop solar panels at the ward office.",
          deadline: "31 Dec 2026",
          createdAt: tMinus(180)
        },
        {
          id: "sch_seed_2",
          areaId: "sit_extension",
          title: "LED Streetlight Upgrade Phase II",
          department: "Municipal Electrical Wing",
          details: "Smart LED lights are being installed across all cross roads in SIT Extension this week.",
          deadline: "20 Dec 2026",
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
          message: "[CivicPulse] Welcome to Vinoba Nagar Local Alert Board. You will receive SMS alerts here when issues are resolved.",
          sentAt: tMinus(200),
          read: false
        }
      ]
    };
  }

  // Firebase strips empty arrays, so normalize every loaded DB object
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
      .catch((err) => console.warn("Firebase sync push failed:", err))
      .finally(() => {
        isSavingToCloud = false;
      });
  }

  function saveDB(db) {
    const clean = normalizeDB(db);
    localStorage.setItem(DB_KEY, JSON.stringify(clean));
    pushToCloud(clean);
  }

  // Pull latest state from Firebase every 2 seconds for real-time phone-to-phone sync
  async function syncFromCloud() {
    if (isSavingToCloud || Date.now() - lastLocalSaveAt < 1800) return;
    try {
      const res = await fetch(FIREBASE_DB_URL, { cache: "no-store" });
      if (!res.ok) return;
      const cloudData = await res.json();
      if (!cloudData) {
        // First run on empty Firebase DB -> seed it
        const seed = loadDB();
        pushToCloud(seed);
        return;
      }
      const normalized = normalizeDB(cloudData);
      const nextStr = JSON.stringify(normalized);
      if (localStorage.getItem(DB_KEY) !== nextStr) {
        localStorage.setItem(DB_KEY, nextStr);
      }
    } catch (e) {
      // Offline fallback: keep using localStorage silently
    }
  }

  syncFromCloud();
  setInterval(syncFromCloud, 2000);

  function resetDB() {
    const session = getSession();
    if (!session || session.role !== "admin") {
      throw new Error("Unauthorized: Only admins can reset demo data.");
    }
    const seed = getSeedData();
    saveDB(seed);
    return seed;
  }

  // Session Management (Tab-isolated via sessionStorage)
  function getSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const session = JSON.parse(raw);
      if (!session || !session.role || !session.id) return null;
      return session;
    } catch (e) {
      return null;
    }
  }

  function setSession(sessionObj) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionObj));
  }

  function clearSession() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  // Strict Route Guards
  function requireResident() {
    const session = getSession();
    if (!session || session.role !== "resident") {
      clearSession();
      window.location.replace("index.html");
      return null;
    }
    return session;
  }

  function requireAdmin() {
    const session = getSession();
    if (!session || session.role !== "admin") {
      if (session && session.role === "resident") {
        window.location.replace("resident.html?blocked=1");
      } else {
        window.location.replace("admin-login.html");
      }
      return null;
    }
    const db = loadDB();
    const admin = db.admins.find((a) => a.id === session.id && a.areaId === session.areaId);
    if (!admin) {
      clearSession();
      window.location.replace("admin-login.html");
      return null;
    }
    return session;
  }

  // Brute-force Lockout Helpers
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

  // Authentication APIs
  function loginResident(identifier) {
    const clean = String(identifier || "").trim();
    if (!clean) return { ok: false, error: "Please enter your Gmail or Phone number." };

    const db = loadDB();
    const lowerEmail = clean.toLowerCase();
    const cleanPhone = normalizePhone(clean);

    const user = db.residents.find((r) => {
      const emailMatch = r.email.toLowerCase() === lowerEmail;
      const phoneMatch = cleanPhone.length === 10 && normalizePhone(r.phone) === cleanPhone;
      return emailMatch || phoneMatch;
    });

    if (!user) {
      return { ok: false, error: "No resident account found with that Gmail or Phone number." };
    }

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
      return { ok: false, error: `Too many failed attempts. Try again in ${secs} seconds.` };
    }

    const cleanUser = String(username || "").trim();
    const cleanPass = String(password || "");
    if (!cleanUser || !cleanPass) {
      return { ok: false, error: "Admin ID and Password are required." };
    }

    const db = loadDB();
    const admin = db.admins.find((a) => a.username === cleanUser);
    const inputHash = hashPassword(cleanPass);

    if (!admin || admin.passwordHash !== inputHash) {
      const nextAttempts = (lock.attempts || 0) + 1;
      if (nextAttempts >= MAX_LOGIN_ATTEMPTS) {
        setLockoutState({ attempts: 0, lockedUntil: now + LOCKOUT_DURATION_MS });
        return { ok: false, error: "Account locked for 30 seconds due to 5 failed login attempts." };
      }
      setLockoutState({ attempts: nextAttempts, lockedUntil: 0 });
      return {
        ok: false,
        error: `Invalid Admin ID or Password. (${MAX_LOGIN_ATTEMPTS - nextAttempts} attempts left)`
      };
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

  // Resident Actions
  function updateResidentArea(newAreaId) {
    const session = getSession();
    if (!session || session.role !== "resident") throw new Error("Unauthorized");
    const db = loadDB();
    const exists = db.areas.some((a) => a.id === newAreaId);
    if (!exists) throw new Error("Invalid area");
    session.areaId = newAreaId;
    setSession(session);
    const res = db.residents.find((r) => r.id === session.id);
    if (res) {
      res.areaId = newAreaId;
      saveDB(db);
    }
    return session;
  }

  function submitTicket({ category, description, photoDataUrl, lat, lng, capturedAt }) {
    const session = getSession();
    if (!session || session.role !== "resident") throw new Error("Unauthorized");

    const validImageRegex = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;
    if (!photoDataUrl || !validImageRegex.test(photoDataUrl)) {
      throw new Error("Invalid photo format. Live camera capture is required.");
    }
    if (photoDataUrl.length > 1500000) {
      throw new Error("Captured image is too large.");
    }
    if (typeof lat !== "number" || typeof lng !== "number" || Number.isNaN(lat) || Number.isNaN(lng)) {
      throw new Error("Live GPS coordinates are required.");
    }

    const db = loadDB();
    const ticket = {
      id: generateId("tkt"),
      areaId: session.areaId,
      residentId: session.id,
      residentName: session.name,
      residentPhone: session.phone,
      category: String(category || "General").slice(0, 60),
      description: String(description || "").trim().slice(0, 500),
      photoDataUrl,
      lat: Number(lat.toFixed(6)),
      lng: Number(lng.toFixed(6)),
      capturedAt: capturedAt || new Date().toISOString(),
      status: "Open",
      createdAt: new Date().toISOString()
    };
    db.tickets.unshift(ticket);
    saveDB(db);
    return ticket;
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

  // Admin Actions (Strictly RBAC + Area-Scoped)
  function pushAlert({ category, title, description, eta }) {
    const session = requireAdmin();
    if (!session) throw new Error("Unauthorized");

    const db = loadDB();
    const alert = {
      id: generateId("alt"),
      areaId: session.areaId,
      category: String(category || "General").slice(0, 50),
      title: String(title || "").trim().slice(0, 120),
      description: String(description || "").trim().slice(0, 600),
      eta: String(eta || "TBD").trim().slice(0, 60),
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
    const session = requireAdmin();
    if (!session) throw new Error("Unauthorized");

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
        message: `[CivicPulse ${areaName}] RESOLVED: "${alert.title}" (${alert.category}) is now completed. Normal service restored.`,
        sentAt: new Date().toISOString(),
        read: false
      });
      sentCount++;
    });

    saveDB(db);
    return { alert, sentCount };
  }

  function pushScheme({ title, department, details, deadline }) {
    const session = requireAdmin();
    if (!session) throw new Error("Unauthorized");

    const db = loadDB();
    const scheme = {
      id: generateId("sch"),
      areaId: session.areaId,
      title: String(title || "").trim().slice(0, 120),
      department: String(department || "Municipal Corporation").trim().slice(0, 80),
      details: String(details || "").trim().slice(0, 600),
      deadline: String(deadline || "Open").trim().slice(0, 50),
      createdAt: new Date().toISOString()
    };
    db.schemes.unshift(scheme);
    saveDB(db);
    return scheme;
  }

  function updateTicketStatus(ticketId, newStatus) {
    const session = requireAdmin();
    if (!session) throw new Error("Unauthorized");

    const allowed = ["Open", "In Progress", "Resolved"];
    if (!allowed.includes(newStatus)) throw new Error("Invalid status");

    const db = loadDB();
    const ticket = db.tickets.find((t) => t.id === ticketId && t.areaId === session.areaId);
    if (!ticket) throw new Error("Ticket not found in your assigned area.");

    ticket.status = newStatus;
    if (newStatus === "Resolved") {
      const areaName = getAreaName(session.areaId);
      db.smsLogs.unshift({
        id: generateId("sms"),
        areaId: session.areaId,
        recipientId: ticket.residentId,
        recipientName: ticket.residentName,
        recipientPhone: "+91 " + ticket.residentPhone,
        message: `[CivicPulse ${areaName}] Your complaint ticket (${ticket.category}) has been marked RESOLVED by the Ward Officer.`,
        sentAt: new Date().toISOString(),
        read: false
      });
    }
    saveDB(db);
    return ticket;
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
    setTimeout(() => {
      toast.remove();
    }, 4000);
  }

  global.DB = {
    DB_KEY,
    escapeHTML,
    formatTime,
    loadDB,
    resetDB,
    getSession,
    clearSession,
    requireResident,
    requireAdmin,
    loginResident,
    loginAdmin,
    findNearestArea,
    getAreaName,
    updateResidentArea,
    submitTicket,
    markSmsAsRead,
    pushAlert,
    resolveAlertAndSendSMS,
    pushScheme,
    updateTicketStatus,
    showToast
  };
})(window);