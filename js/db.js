/* TumkurNow - Shared Firebase Realtime Database & Security Layer (Single Master Admin) */
(function (global) {
  "use strict";

  const FIREBASE_DB_URL =
    "https://civicpulse-demo-40b38-default-rtdb.asia-southeast1.firebasedatabase.app/tumkurnow_db_v4.json";
  const DB_KEY = "tumkurnow_db_v4";
  const SESSION_KEY = "tumkurnow_active_session_v4";
  const LOCKOUT_KEY = "tumkurnow_admin_lockout_v4";
  const SALT = "CP_SALT_2026_";
  const MAX_LOGIN_ATTEMPTS = 5;
  const LOCKOUT_DURATION_MS = 30 * 1000;

  /* =========================================================================
   * 5 BUSY TUMAKURU WARDS (3 Residents per Ward = 15 Total)
   * Slot 1 = Team member number | Slots 2-3 = Sample residents
   * Resident Login Password = ward1 / ward2 / ward3 / ward4 / ward5
   * ========================================================================= */
  const WARD_PASSWORDS = {
    mandipete: "ward1",
    sit_extension: "ward2",
    batawadi: "ward3",
    kyathsandra: "ward4",
    ss_puram: "ward5"
  };

  const AREAS_MASTER = [
    { id: "mandipete",     name: "Mandipete",     ward: "Ward 1", lat: 13.3409, lng: 77.1010 },
    { id: "sit_extension", name: "SIT Extension", ward: "Ward 2", lat: 13.3269, lng: 77.1261 },
    { id: "batawadi",      name: "Batawadi",      ward: "Ward 3", lat: 13.3176, lng: 77.1318 },
    { id: "kyathsandra",   name: "Kyathsandra",   ward: "Ward 4", lat: 13.3075, lng: 77.1456 },
    { id: "ss_puram",      name: "S.S. Puram",    ward: "Ward 5", lat: 13.3382, lng: 77.1102 }
  ];

  const RESIDENT_DIRECTORY = [
    // --- WARD 1: Mandipete (Password: ward1) ---
    { id: "res_mp_1",  name: "Team Member 1 (Mandipete)",     email: "team1.mandipete@gmail.com",   phone: "9380645020", areaId: "mandipete",     ward: "Ward 1", role: "resident" },
    { id: "res_mp_2",  name: "Aarav Sharma",                  email: "aarav.mp@gmail.com",          phone: "9845011111", areaId: "mandipete",     ward: "Ward 1", role: "resident" },
    { id: "res_mp_3",  name: "Meera Joshi",                   email: "meera.mp@gmail.com",          phone: "9845011112", areaId: "mandipete",     ward: "Ward 1", role: "resident" },

    // --- WARD 2: SIT Extension (Password: ward2) ---
    { id: "res_sit_1", name: "Team Member 2 (SIT Extension)", email: "team2.sit@gmail.com",         phone: "9986614761", areaId: "sit_extension", ward: "Ward 2", role: "resident" },
    { id: "res_sit_2", name: "Karthik Rao",                   email: "karthik.sit@gmail.com",       phone: "9845022222", areaId: "sit_extension", ward: "Ward 2", role: "resident" },
    { id: "res_sit_3", name: "Ananya Gowda",                  email: "ananya.sit@gmail.com",        phone: "9845022223", areaId: "sit_extension", ward: "Ward 2", role: "resident" },

    // --- WARD 3: Batawadi (Password: ward3) ---
    { id: "res_bt_1",  name: "Team Member 3 (Batawadi)",      email: "team3.batawadi@gmail.com",    phone: "9972994657", areaId: "batawadi",      ward: "Ward 3", role: "resident" },
    { id: "res_bt_2",  name: "Sneha Kulkarni",                email: "sneha.bt@gmail.com",          phone: "9845033333", areaId: "batawadi",      ward: "Ward 3", role: "resident" },
    { id: "res_bt_3",  name: "Darshan Hegde",                 email: "darshan.bt@gmail.com",        phone: "9845033334", areaId: "batawadi",      ward: "Ward 3", role: "resident" },

    // --- WARD 4: Kyathsandra (Password: ward4) ---
    { id: "res_ky_1",  name: "Team Member 4 (Kyathsandra)",   email: "team4.kyathsandra@gmail.com", phone: "8150920071", areaId: "kyathsandra",   ward: "Ward 4", role: "resident" },
    { id: "res_ky_2",  name: "Rohan Verma",                   email: "rohan.ky@gmail.com",          phone: "9845044444", areaId: "kyathsandra",   ward: "Ward 4", role: "resident" },
    { id: "res_ky_3",  name: "Kavya Murthy",                  email: "kavya.ky@gmail.com",          phone: "9845044445", areaId: "kyathsandra",   ward: "Ward 4", role: "resident" },

    // --- WARD 5: S.S. Puram (Password: ward5) ---
    { id: "res_ssp_1", name: "Team Member 5 (S.S. Puram)",    email: "team5.sspuram@gmail.com",     phone: "9343208063", areaId: "ss_puram",      ward: "Ward 5", role: "resident" },
    { id: "res_ssp_2", name: "Priya Nair",                    email: "priya.ssp@gmail.com",         phone: "9845055555", areaId: "ss_puram",      ward: "Ward 5", role: "resident" },
    { id: "res_ssp_3", name: "Vikram Shetty",                 email: "vikram.ssp@gmail.com",        phone: "9845055556", areaId: "ss_puram",      ward: "Ward 5", role: "resident" }
  ];

  function cloneResidents() {
    return RESIDENT_DIRECTORY.map((r) => Object.assign({}, r));
  }

  function cloneAreas() {
    return AREAS_MASTER.map((a) => Object.assign({}, a));
  }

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

  // Strict Data-URI Validators
  function sanitizeImageUrl(url) {
    const s = String(url || "");
    if (s.length > 1650000) return "";
    return /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s) ? s : "";
  }

  function sanitizeVideoUrl(url) {
    const s = String(url || "");
    if (!s || s.length > 1500000) return "";
    return /^data:video\/(webm|mp4)(?:;[a-zA-Z0-9=.,\s-]+)?;base64,[A-Za-z0-9+/=]+$/.test(s) ? s : "";
  }

  function safeCoord(val) {
    const n = Number(val);
    return Number.isFinite(n) && n >= -180 && n <= 180 ? Number(n.toFixed(6)) : 0;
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
    return `TN-${num}-${suffix}`;
  }

  function formatTime(iso, lang) {
    try {
      const locale = lang === "kn" ? "kn-IN" : lang === "hi" ? "hi-IN" : "en-IN";
      return new Date(iso).toLocaleString(locale, {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (e) {
      return iso;
    }
  }

  function getMasterAdminRecord() {
    return {
      id: "adm_master",
      username: "admin_main",
      passwordHash: "00b90a27f67b01a1",
      name: "City Municipal Admin",
      areaId: "ALL",
      role: "admin"
    };
  }

  function getSeedData() {
    const now = new Date();
    const tMinus = (mins) => new Date(now.getTime() - mins * 60000).toISOString();

    return {
      areas: cloneAreas(),
      residents: cloneResidents(),
      admins: [getMasterAdminRecord()],
      alerts: [
        {
          id: "alt_seed_1",
          areaId: "mandipete",
          category: "Water Supply",
          priority: "CRITICAL",
          title: "Water supply interruption near Mandipete Grain Market",
          description: "Main pipeline pressure check underway near 2nd Cross. Water supply will be restored by 1:30 PM.",
          eta: "1:30 PM",
          status: "active",
          createdBy: "City Municipal Admin",
          createdAt: tMinus(45),
          resolvedAt: null
        },
        {
          id: "alt_seed_2",
          areaId: "sit_extension",
          category: "Transportation",
          priority: "MEDIUM",
          title: "City bus route 4B diverted via 11th Main",
          description: "Due to drainage pipeline repair near SIT Main Gate, temporary stops are marked at the ward office.",
          eta: "2:15 PM",
          status: "active",
          createdBy: "City Municipal Admin",
          createdAt: tMinus(30),
          resolvedAt: null
        },
        {
          id: "alt_seed_3",
          areaId: "batawadi",
          category: "Electricity",
          priority: "HIGH",
          title: "Scheduled power maintenance, 10 AM to 1 PM",
          description: "BESCOM transformer servicing on Batawadi Main Road. Please plan lifts and commercial equipment accordingly.",
          eta: "1:00 PM",
          status: "active",
          createdBy: "City Municipal Admin",
          createdAt: tMinus(25),
          resolvedAt: null
        },
        {
          id: "alt_seed_4",
          areaId: "kyathsandra",
          category: "Road Closure",
          priority: "HIGH",
          title: "Service road lane restricted near NH-48 junction",
          description: "Heavy culvert repair work underway near Kyathsandra flyover approach. Use alternate market road.",
          eta: "5:00 PM",
          status: "active",
          createdBy: "City Municipal Admin",
          createdAt: tMinus(20),
          resolvedAt: null
        },
        {
          id: "alt_seed_5",
          areaId: "ss_puram",
          category: "Garbage Collection",
          priority: "MEDIUM",
          title: "Evening sanitation drive along S.S. Puram Main Road",
          description: "Additional tipper vans scheduled at 5:30 PM for commercial shops and residential cross roads.",
          eta: "6:30 PM",
          status: "active",
          createdBy: "City Municipal Admin",
          createdAt: tMinus(15),
          resolvedAt: null
        }
      ],
      schemes: [
        {
          id: "sch_seed_1",
          areaId: "mandipete",
          postType: "scheme",
          title: "Rooftop Solar Subsidy Drive 2026",
          department: "Energy & Civic Welfare",
          details: "Residents and shop owners can apply for up to 40% subsidy on 1kW to 3kW rooftop solar panels at the ward office.",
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
        },
        {
          id: "sch_seed_3",
          areaId: "batawadi",
          postType: "announcement",
          title: "Batawadi Footpath & Drainage Modernization",
          department: "",
          details: "Stormwater drain desilting and new pedestrian paving started from Batawadi Circle to APMC road.",
          deadline: "",
          createdAt: tMinus(100)
        }
      ],
      tickets: [],
      questions: [
        {
          id: "qa_seed_1",
          areaId: "mandipete",
          residentId: "res_mp_2",
          residentName: "Aarav Sharma",
          question: "Which city bus goes from Mandipete to Tumakuru KSRTC Bus Stand after 7:30 AM?",
          neededBy: new Date(now.getTime() + 36 * 3600000).toISOString(),
          status: "Answered",
          answer: "Bus Route 4A and 4B depart every 15 minutes from Mandipete Main Circle starting 6:45 AM.",
          aiAnswer: "",
          isPublicFaq: true,
          createdAt: tMinus(140),
          answeredAt: tMinus(90)
        },
        {
          id: "qa_seed_2",
          areaId: "sit_extension",
          residentId: "res_sit_2",
          residentName: "Karthik Rao",
          question: "What time does the morning garbage collection tipper arrive on SIT Main Road?",
          neededBy: new Date(now.getTime() + 30 * 3600000).toISOString(),
          status: "Answered",
          answer: "Municipal tipper vans cover SIT Extension between 7:15 AM and 8:30 AM daily.",
          aiAnswer: "",
          isPublicFaq: true,
          createdAt: tMinus(110),
          answeredAt: tMinus(70)
        }
      ],
      smsLogs: [
        {
          id: "sms_seed_1",
          areaId: "mandipete",
          recipientId: "res_mp_1",
          recipientName: "Team Member 1 (Mandipete)",
          recipientPhone: "+91 9380645020",
          message: "[TumkurNow] Welcome to Mandipete (Ward 1) Board. You will receive SMS confirmations here when alerts or complaints are resolved.",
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
      // Keep the 5 Tumakuru areas & resident directory authoritative (locked wards)
      areas: cloneAreas(),
      residents: cloneResidents(),
      admins: [getMasterAdminRecord()],
      alerts: Array.isArray(data.alerts) ? data.alerts : [],
      schemes: Array.isArray(data.schemes) ? data.schemes : [],
      tickets: Array.isArray(data.tickets) ? data.tickets : [],
      questions: Array.isArray(data.questions) ? data.questions : [],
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
  setInterval(syncFromCloud, 2500);

  function isMasterAdmin(session) {
    return Boolean(session && session.role === "admin" && session.id === "adm_master");
  }

  function resetDB() {
    const session = getSession();
    if (!isMasterAdmin(session)) throw new Error("Unauthorized");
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

  function loginResident(identifier, password) {
    const clean = String(identifier || "").trim();
    const cleanPass = String(password || "").trim().toLowerCase();
    if (!clean) return { ok: false, error: "Enter your registered 10-digit mobile number or Gmail address." };
    if (!cleanPass) return { ok: false, error: "Enter your Ward Password (e.g., ward1 to ward5)." };

    const db = loadDB();
    const lowerEmail = clean.toLowerCase();
    const cleanPhone = normalizePhone(clean);

    const user = db.residents.find((r) => {
      return r.email.toLowerCase() === lowerEmail || (cleanPhone.length === 10 && normalizePhone(r.phone) === cleanPhone);
    });

    if (!user) return { ok: false, error: "No resident account found for that phone number or Gmail." };

    const expectedPass = WARD_PASSWORDS[user.areaId];
    if (!expectedPass || cleanPass !== expectedPass) {
      return { ok: false, error: `Invalid Ward Password for ${getAreaName(user.areaId)}.` };
    }

    const session = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      areaId: user.areaId,
      ward: user.ward,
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

    const master = getMasterAdminRecord();
    if (cleanUser !== master.username || hashPassword(cleanPass) !== master.passwordHash) {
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
      id: master.id,
      username: master.username,
      name: master.name,
      areaId: "ALL",
      role: "admin",
      loginAt: new Date().toISOString()
    };
    setSession(session);
    return { ok: true, session };
  }

  function getArea(areaId) {
    return AREAS_MASTER.find((a) => a.id === areaId) || null;
  }

  function getAreaName(areaId) {
    if (areaId === "ALL") return "All Areas";
    const found = getArea(areaId);
    return found ? found.name : areaId;
  }

  function submitTicket({ title, category, description, exactLocation, photoDataUrl, videoDataUrl, lat, lng, capturedAt }) {
    const session = getSession();
    if (!session || session.role !== "resident") throw new Error("Unauthorized");

    const validImageRegex = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;
    if (!photoDataUrl || !validImageRegex.test(photoDataUrl)) {
      throw new Error("Live camera photo capture is required.");
    }
    if (photoDataUrl.length > 1600000) throw new Error("Captured image is too large.");

    let cleanVideo = "";
    if (videoDataUrl) {
      cleanVideo = sanitizeVideoUrl(videoDataUrl);
      if (!cleanVideo) throw new Error("Compressed video is invalid or exceeds 1.5 MB limit.");
    }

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
      videoDataUrl: cleanVideo || null,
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
      if (
        sms.areaId === areaId &&
        (!sms.recipientId || sms.recipientId === residentId) &&
        !sms.deletedByResident &&
        !sms.read
      ) {
        sms.read = true;
        changed = true;
      }
    });
    if (changed) saveDB(db);
  }

  function deleteSmsAsResident(smsId) {
    const session = getSession();
    if (!session || session.role !== "resident") throw new Error("Unauthorized");

    const db = loadDB();
    const idx = db.smsLogs.findIndex(
      (m) => m.id === smsId && m.areaId === session.areaId && (!m.recipientId || m.recipientId === session.id)
    );
    if (idx === -1) throw new Error("SMS not found.");

    if (db.smsLogs[idx].deletedByAdmin) {
      db.smsLogs.splice(idx, 1);
    } else {
      db.smsLogs[idx].deletedByResident = true;
      db.smsLogs[idx].read = true;
    }
    saveDB(db);
    return true;
  }

  function deleteSmsAsAdmin(smsId) {
    const session = getSession();
    if (!isMasterAdmin(session)) throw new Error("Unauthorized");

    const db = loadDB();
    const idx = db.smsLogs.findIndex((m) => m.id === smsId);
    if (idx === -1) throw new Error("SMS not found.");

    if (db.smsLogs[idx].deletedByResident) {
      db.smsLogs.splice(idx, 1);
    } else {
      db.smsLogs[idx].deletedByAdmin = true;
    }
    saveDB(db);
    return true;
  }

  function pushAlert({ areaId, category, priority, title, description, eta }) {
    const session = getSession();
    if (!isMasterAdmin(session)) throw new Error("Unauthorized");

    const db = loadDB();
    if (!db.areas.some((a) => a.id === areaId)) throw new Error("Select a valid target area.");

    const alert = {
      id: generateId("alt"),
      areaId,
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
    if (!isMasterAdmin(session)) throw new Error("Unauthorized");

    const db = loadDB();
    const alert = db.alerts.find((a) => a.id === alertId);
    if (!alert) throw new Error("Alert not found.");
    if (alert.status === "resolved") return { alert, sentCount: 0 };

    alert.status = "resolved";
    alert.resolvedAt = new Date().toISOString();

    const areaName = getAreaName(alert.areaId);
    const areaResidents = db.residents.filter((r) => r.areaId === alert.areaId);
    let sentCount = 0;

    areaResidents.forEach((res) => {
      db.smsLogs.unshift({
        id: generateId("sms"),
        areaId: alert.areaId,
        recipientId: res.id,
        recipientName: res.name,
        recipientPhone: "+91 " + res.phone,
        message: `[TumkurNow - ${areaName}] RESOLVED: "${alert.title}" (${alert.category}) is now completed. Normal service restored.`,
        sentAt: new Date().toISOString(),
        read: false
      });
      sentCount++;
    });

    saveDB(db);
    return { alert, sentCount };
  }

  function pushScheme({ areaId, postType, title, department, details, deadline }) {
    const session = getSession();
    if (!isMasterAdmin(session)) throw new Error("Unauthorized");

    const db = loadDB();
    if (!db.areas.some((a) => a.id === areaId)) throw new Error("Select a valid target area.");

    const type = postType === "announcement" ? "announcement" : "scheme";
    const scheme = {
      id: generateId("sch"),
      areaId,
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
    if (!isMasterAdmin(session)) throw new Error("Unauthorized");

    const allowed = ["Submitted", "Under Review", "In Progress", "Resolved"];
    if (!allowed.includes(newStatus)) throw new Error("Invalid status");

    const db = loadDB();
    const ticket = db.tickets.find((t) => t.id === ticketId);
    if (!ticket) throw new Error("Ticket not found.");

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

      const areaName = getAreaName(ticket.areaId);
      db.smsLogs.unshift({
        id: generateId("sms"),
        areaId: ticket.areaId,
        recipientId: ticket.residentId,
        recipientName: ticket.residentName,
        recipientPhone: "+91 " + ticket.residentPhone,
        message: `[TumkurNow - ${areaName}] Your complaint ${ticket.trackingCode || ""} (${ticket.category}) has been RESOLVED with before/after proof photo.`,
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
    if (!isMasterAdmin(session)) throw new Error("Unauthorized");

    const db = loadDB();
    const idx = db.tickets.findIndex((t) => t.id === ticketId);
    if (idx === -1) throw new Error("Complaint not found.");
    if (db.tickets[idx].status !== "Resolved") {
      throw new Error("Only resolved complaints can be deleted by admin.");
    }

    db.tickets.splice(idx, 1);
    saveDB(db);
    return true;
  }

  function toggleAlertAffected(alertId) {
    const session = getSession();
    if (!session || session.role !== "resident") throw new Error("Unauthorized");

    const db = loadDB();
    const alert = db.alerts.find((a) => a.id === alertId);
    if (!alert) throw new Error("Alert not found.");
    if (alert.status !== "active") throw new Error("This alert is already resolved.");

    if (!Array.isArray(alert.affectedBy)) alert.affectedBy = [];
    const idx = alert.affectedBy.indexOf(session.id);
    let marked = false;
    if (idx === -1) {
      alert.affectedBy.push(session.id);
      marked = true;
    } else {
      alert.affectedBy.splice(idx, 1);
      marked = false;
    }
    saveDB(db);
    return { marked, count: alert.affectedBy.length };
  }

  function submitQuestion({ question, neededBy }) {
    const session = getSession();
    if (!session || session.role !== "resident") throw new Error("Unauthorized");

    const cleanQ = String(question || "").trim();
    if (!cleanQ) throw new Error("Please enter your question.");

    const neededDate = new Date(neededBy);
    if (Number.isNaN(neededDate.getTime())) {
      throw new Error("Please select when you need this information.");
    }

    const minAllowedMs = Date.now() + 24 * 60 * 60 * 1000 - 60000;
    if (neededDate.getTime() < minAllowedMs) {
      throw new Error("Questions must be asked at least 24 hours before your required time. Use Report for urgent issues.");
    }

    const db = loadDB();
    const item = {
      id: generateId("qa"),
      areaId: session.areaId,
      residentId: session.id,
      residentName: session.name,
      residentPhone: session.phone,
      question: cleanQ.slice(0, 400),
      neededBy: neededDate.toISOString(),
      status: "Pending",
      answer: "",
      aiAnswer: "",
      isPublicFaq: false,
      createdAt: new Date().toISOString(),
      answeredAt: null
    };
    db.questions.unshift(item);
    saveDB(db);
    return item;
  }

  function saveAiAnswer(questionId, aiText) {
    const session = getSession();
    if (!session || session.role !== "resident") return null;
    const db = loadDB();
    const q = db.questions.find((item) => item.id === questionId && item.residentId === session.id);
    if (!q) return null;
    q.aiAnswer = String(aiText || "").trim().slice(0, 800);
    saveDB(db);
    return q;
  }

  function answerQuestion(questionId, answerText, shareToFaq) {
    const session = getSession();
    if (!isMasterAdmin(session)) throw new Error("Unauthorized");

    const cleanAns = String(answerText || "").trim();
    if (!cleanAns) throw new Error("Please enter an answer before submitting.");

    const db = loadDB();
    const q = db.questions.find((item) => item.id === questionId);
    if (!q) throw new Error("Question not found.");

    q.answer = cleanAns.slice(0, 600);
    q.status = "Answered";
    q.isPublicFaq = Boolean(shareToFaq);
    q.answeredAt = new Date().toISOString();

    const areaName = getAreaName(q.areaId);
    db.smsLogs.unshift({
      id: generateId("sms"),
      areaId: q.areaId,
      recipientId: q.residentId,
      recipientName: q.residentName,
      recipientPhone: "+91 " + (q.residentPhone || ""),
      message: `[TumkurNow - ${areaName}] Ward Desk answered your question: "${q.question.slice(0, 50)}..."`,
      sentAt: new Date().toISOString(),
      read: false
    });

    saveDB(db);
    return q;
  }

  function deleteQuestion(questionId) {
    const session = getSession();
    if (!session) throw new Error("Unauthorized");

    const db = loadDB();
    const idx = db.questions.findIndex((q) => {
      if (session.role === "admin") return q.id === questionId;
      return q.id === questionId && q.residentId === session.id;
    });
    if (idx === -1) throw new Error("Question not found.");

    db.questions.splice(idx, 1);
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
    sanitizeImageUrl,
    sanitizeVideoUrl,
    safeCoord,
    formatTime,
    loadDB,
    resetDB,
    getSession,
    clearSession,
    loginResident,
    loginAdmin,
    getArea,
    getAreaName,
    submitTicket,
    deleteTicketAsResident,
    markSmsAsRead,
    deleteSmsAsResident,
    deleteSmsAsAdmin,
    pushAlert,
    resolveAlertAndSendSMS,
    pushScheme,
    updateTicketStatus,
    deleteTicketAsAdmin,
    toggleAlertAffected,
    submitQuestion,
    saveAiAnswer,
    answerQuestion,
    deleteQuestion,
    showToast
  };
})(window);
