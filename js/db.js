/* CityPlus - Shared Firebase Realtime Database, User Registration & Security Layer */
(function (global) {
  "use strict";

  const FIREBASE_BASE_URL =
    "https://civicpulse-demo-40b38-default-rtdb.asia-southeast1.firebasedatabase.app/civicpulse_db_v2";
  const FIREBASE_DB_URL = FIREBASE_BASE_URL + ".json";
  const FIREBASE_USERS_URL = FIREBASE_BASE_URL + "/registeredResidents";
  const DB_KEY = "civicpulse_db_v2";
  const USERS_KEY = "civicpulse_users_v2";
  const SESSION_KEY = "civicpulse_active_session_v2";
  const LOCKOUT_KEY = "civicpulse_admin_lockout_v2";
  const SALT = "CP_SALT_2026_";
  const MAX_LOGIN_ATTEMPTS = 5;
  const LOCKOUT_DURATION_MS = 30 * 1000;

  const VIDEO_DATA_URL_RE = /^data:video\/(webm|mp4);base64,[A-Za-z0-9+/=]+$/;
  const MAX_VIDEO_DATA_URL_CHARS = 520000;

  const LOCALE_BY_LANG = { en: "en-IN", kn: "kn-IN", hi: "hi-IN" };

  const WARD_AREAS = [
    { id: "mandipete", name: "Mandipete", ward: "Ward 1", wardCode: "CP-W1-MP", lat: 13.3418, lng: 77.1010 },
    { id: "sit_main_road", name: "SIT Main Road & Extension", ward: "Ward 2", wardCode: "CP-W2-SIT", lat: 13.3269, lng: 77.1261 },
    { id: "batawadi", name: "Batawadi", ward: "Ward 3", wardCode: "CP-W3-BW", lat: 13.3292, lng: 77.1165 },
    { id: "kyathsandra", name: "Kyathsandra / NH-48 Corridor", ward: "Ward 4", wardCode: "CP-W4-KY", lat: 13.3145, lng: 77.1476 },
    { id: "ss_puram", name: "S.S. Puram", ward: "Ward 5", wardCode: "CP-W5-SSP", lat: 13.3372, lng: 77.1152 }
  ];

  /* No hardcoded resident accounts or passwords; all residents sign up via Create Account */
  const RESIDENT_DIRECTORY = [];
  const WARD_LOGINS = [];

  function cloneResidents() { return []; }
  function cloneAreas() { return WARD_AREAS.map((a) => Object.assign({}, a)); }

  let pendingCloudWrites = 0;
  let lastLocalSaveAt = 0;
  let memoryDB = null;
  let dbVersion = 0;
  let lastCloudSig = "";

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

  function sanitizeImageUrl(url) {
    const s = String(url || "");
    if (s.length > 1650000) return "";
    return /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s) ? s : "";
  }

  function sanitizeVideoUrl(url) {
    const s = String(url || "");
    if (s.length > MAX_VIDEO_DATA_URL_CHARS) return "";
    return VIDEO_DATA_URL_RE.test(s) ? s : "";
  }

  function safeCoord(val) {
    const n = Number(val);
    return Number.isFinite(n) && n >= -180 && n <= 180 ? Number(n.toFixed(6)) : 0;
  }

  function normalizePhone(phone) { return String(phone || "").replace(/\D/g, "").slice(-10); }
  function normalizeEmail(email) { return String(email || "").trim().toLowerCase(); }
  function generateId(prefix) { return prefix + "_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6); }

  function generateTrackingCode() {
    const num = Math.floor(100000 + Math.random() * 900000);
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let suffix = "";
    for (let i = 0; i < 4; i++) suffix += chars[Math.floor(Math.random() * chars.length)];
    return `CP-${num}-${suffix}`;
  }

  function formatTime(iso, lang) {
    try {
      return new Date(iso).toLocaleString(LOCALE_BY_LANG[lang] || "en-IN", {
        day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit"
      });
    } catch (e) { return iso; }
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
      registeredResidents: [],
      admins: [getMasterAdminRecord()],
      alerts: [
        {
          id: "alt_seed_1", areaId: "mandipete", category: "Water Supply", priority: "CRITICAL",
          title: "Water supply interruption near 2nd Cross",
          description: "Main pipeline pressure check underway. Water supply will be restored by 1:30 PM.",
          eta: "1:30 PM", status: "active", createdBy: "City Municipal Admin", createdAt: tMinus(45), resolvedAt: null
        },
        {
          id: "alt_seed_2", areaId: "batawadi", category: "Electricity", priority: "HIGH",
          title: "Scheduled power maintenance, 10 AM to 1 PM",
          description: "BESCOM transformer servicing on Main Road. Please plan lifts and home equipment accordingly.",
          eta: "1:00 PM", status: "active", createdBy: "City Municipal Admin", createdAt: tMinus(30), resolvedAt: null
        },
        {
          id: "alt_seed_3", areaId: "sit_main_road", category: "Transportation", priority: "MEDIUM",
          title: "City bus route 4B diverted via 11th Main",
          description: "Due to drainage pipeline repair near SIT Main Gate, temporary stops are marked at the ward office.",
          eta: "2:15 PM", status: "active", createdBy: "City Municipal Admin", createdAt: tMinus(20), resolvedAt: null
        }
      ],
      schemes: [
        {
          id: "sch_seed_1", areaId: "mandipete", postType: "scheme",
          title: "Rooftop Solar Subsidy Drive 2026", department: "Energy & Civic Welfare",
          details: "Residents can apply for up to 40% subsidy on 1kW to 3kW rooftop solar panels at the ward office.",
          deadline: "31 Dec 2026", createdAt: tMinus(180)
        },
        {
          id: "sch_seed_2", areaId: "sit_main_road", postType: "announcement",
          title: "LED Streetlight Upgrade Phase II", department: "",
          details: "Smart LED lights are being installed across all cross roads in SIT Extension this week.",
          deadline: "", createdAt: tMinus(120)
        }
      ],
      tickets: [],
      questions: [
        {
          id: "qa_seed_1", areaId: "mandipete", residentId: "faq_public", residentName: "Ward Public FAQ",
          question: "Which city bus goes from Mandipete to Tumakuru KSRTC Bus Stand after 7:30 AM?",
          neededBy: new Date(now.getTime() + 36 * 3600000).toISOString(), status: "Answered",
          answer: "Bus Route 4A and 4B depart every 15 minutes from Mandipete Main Road starting 6:45 AM.",
          isPublicFaq: true, createdAt: tMinus(140), answeredAt: tMinus(90)
        }
      ],
      smsLogs: []
    };
  }

  function toArray(val) {
    if (Array.isArray(val)) return val.filter(Boolean);
    if (val && typeof val === "object") return Object.values(val).filter(Boolean);
    return [];
  }

  function dedupeUsers(list) {
    const map = new Map();
    toArray(list).forEach((u) => {
      if (!u || typeof u !== "object" || !u.id) return;
      map.set(u.id, u);
    });
    return Array.from(map.values()).sort((a, b) =>
      String(b.createdAt || "").localeCompare(String(a.createdAt || ""))
    );
  }

  function usersToMap(list) {
    const obj = {};
    dedupeUsers(list).forEach((u) => { obj[u.id] = u; });
    return obj;
  }

  function loadUsersCache() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      if (!raw) return [];
      return dedupeUsers(JSON.parse(raw));
    } catch (e) { return []; }
  }

  function saveUsersCache(users) {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(dedupeUsers(users)));
    } catch (e) {}
  }

  function normalizeDB(data) {
    const seed = getSeedData();
    if (!data || typeof data !== "object") return seed;
    return {
      areas: cloneAreas(),
      residents: cloneResidents(),
      registeredResidents: dedupeUsers(data.registeredResidents),
      admins: [getMasterAdminRecord()],
      alerts: toArray(data.alerts),
      schemes: toArray(data.schemes),
      tickets: toArray(data.tickets),
      questions: toArray(data.questions),
      smsLogs: toArray(data.smsLogs)
    };
  }

  function writeLocalCache(clean) {
    memoryDB = clean;
    saveUsersCache(clean.registeredResidents);
    dbVersion++;
    const str = JSON.stringify(clean);
    lastCloudSig = str;
    try {
      localStorage.setItem(DB_KEY, str);
    } catch (e) {
      // Mobile localStorage quota exceeded (e.g. large ticket photos/videos); memoryDB & USERS_KEY stay intact.
    }
  }

  function loadDB() {
    if (memoryDB) return memoryDB;
    const cachedUsers = loadUsersCache();
    try {
      const raw = localStorage.getItem(DB_KEY);
      if (!raw) {
        const seed = getSeedData();
        if (cachedUsers.length) seed.registeredResidents = cachedUsers;
        memoryDB = seed;
        try { localStorage.setItem(DB_KEY, JSON.stringify(seed)); } catch (e) {}
        return memoryDB;
      }
      const parsed = normalizeDB(JSON.parse(raw));
      if (!parsed.registeredResidents.length && cachedUsers.length) {
        parsed.registeredResidents = cachedUsers;
      }
      memoryDB = parsed;
      return memoryDB;
    } catch (e) {
      const seed = getSeedData();
      if (cachedUsers.length) seed.registeredResidents = cachedUsers;
      memoryDB = seed;
      return memoryDB;
    }
  }

  function getVersion() { return dbVersion; }

  function pushToCloud(db, changedKeys) {
    pendingCloudWrites++;
    lastLocalSaveAt = Date.now();
    const isPartial = Array.isArray(changedKeys) && changedKeys.length > 0;
    const method = isPartial ? "PATCH" : "PUT";
    let payload = Object.assign({}, db, { registeredResidents: usersToMap(db.registeredResidents) });
    if (isPartial) {
      payload = {};
      changedKeys.forEach((key) => {
        if (key === "registeredResidents") return; // Users are always written atomically per-ID
        if (Object.prototype.hasOwnProperty.call(db, key)) payload[key] = db[key];
      });
      if (!Object.keys(payload).length) {
        pendingCloudWrites = Math.max(0, pendingCloudWrites - 1);
        return Promise.resolve();
      }
    }
    return fetch(FIREBASE_DB_URL, {
      method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
    })
      .catch((err) => console.warn("Cloud sync push failed:", err))
      .finally(() => { pendingCloudWrites = Math.max(0, pendingCloudWrites - 1); });
  }

  function saveDB(db, changedKeys) {
    const clean = normalizeDB(db);
    writeLocalCache(clean);
    return pushToCloud(clean, changedKeys);
  }

  async function syncResidentsFromCloud() {
    try {
      const res = await fetch(FIREBASE_USERS_URL + ".json", { cache: "no-store" });
      if (!res.ok) return { ok: false, users: loadDB().registeredResidents };
      const rawUsers = await res.json();
      const cloudUsers = dedupeUsers(rawUsers);
      const db = loadDB();
      const prevSig = JSON.stringify(db.registeredResidents);
      const nextSig = JSON.stringify(cloudUsers);
      db.registeredResidents = cloudUsers;
      saveUsersCache(cloudUsers);
      if (prevSig !== nextSig) {
        writeLocalCache(db);
        window.dispatchEvent(new CustomEvent("db:updated"));
      }
      return { ok: true, users: cloudUsers };
    } catch (e) {
      return { ok: false, users: loadDB().registeredResidents };
    }
  }

  async function syncFromCloud(force) {
    if (!force && (pendingCloudWrites > 0 || Date.now() - lastLocalSaveAt < 1800)) return;
    try {
      const res = await fetch(FIREBASE_DB_URL, { cache: "no-store" });
      if (!res.ok) return;
      const cloudData = await res.json();
      if (!cloudData) { pushToCloud(loadDB(), null); return; }
      const normalized = normalizeDB(cloudData);
      const nextStr = JSON.stringify(normalized);
      if (nextStr !== lastCloudSig || !memoryDB) {
        writeLocalCache(normalized);
        window.dispatchEvent(new CustomEvent("db:updated"));
      }
    } catch (e) {}
  }

  syncResidentsFromCloud();
  syncFromCloud();
  setInterval(() => syncFromCloud(false), 2000);
  window.addEventListener("storage", (e) => {
    if (e.key === DB_KEY || e.key === USERS_KEY) {
      memoryDB = null;
      dbVersion++;
      window.dispatchEvent(new CustomEvent("db:updated"));
    }
  });

  function isMasterAdmin(session) { return Boolean(session && session.role === "admin" && session.id === "adm_master"); }

  function resetDB() {
    const session = getSession();
    if (!isMasterAdmin(session)) throw new Error("Unauthorized");
    const existingUsers = loadDB().registeredResidents || [];
    const seed = getSeedData();
    seed.registeredResidents = dedupeUsers(existingUsers);
    saveDB(seed, null);
    return seed;
  }

  function getSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      return s && s.role && s.id ? s : null;
    } catch (e) { return null; }
  }

  function setSession(s) { sessionStorage.setItem(SESSION_KEY, JSON.stringify(s)); }
  function clearSession() { sessionStorage.removeItem(SESSION_KEY); }

  function getLockoutState() {
    try {
      const raw = localStorage.getItem(LOCKOUT_KEY);
      return raw ? JSON.parse(raw) : { attempts: 0, lockedUntil: 0 };
    } catch (e) { return { attempts: 0, lockedUntil: 0 }; }
  }
  function setLockoutState(state) { localStorage.setItem(LOCKOUT_KEY, JSON.stringify(state)); }

  function getAllResidents(db) {
    const data = db || loadDB();
    return [...(data.residents || []), ...(data.registeredResidents || [])];
  }

  function findAccount(identifier) {
    const clean = String(identifier || "").trim();
    const lowerEmail = normalizeEmail(clean);
    const cleanPhone = normalizePhone(clean);
    const db = loadDB();

    const registered = (db.registeredResidents || []).find(
      (r) => (lowerEmail && normalizeEmail(r.email) && normalizeEmail(r.email) === lowerEmail) || (cleanPhone.length === 10 && normalizePhone(r.phone) === cleanPhone)
    );
    return registered ? { account: registered, isRegistered: true } : null;
  }

  function loginResident(identifier, password) {
    const clean = String(identifier || "").trim();
    const pass = String(password || "");
    if (!clean || !pass) return { ok: false, code: "empty", error: "Enter your Gmail or 10-digit number, and your password." };

    const found = findAccount(clean);
    if (!found) return { ok: false, code: "invalid", error: "Invalid ID or password." };

    const user = found.account;
    if (user.passwordHash !== hashPassword(pass)) return { ok: false, code: "invalid", error: "Invalid ID or password." };

    const session = {
      id: user.id, name: user.name, email: user.email, phone: user.phone,
      areaId: user.areaId, role: "resident", loginAt: new Date().toISOString()
    };
    setSession(session);
    return { ok: true, session };
  }

  async function resetResidentPassword(identifier, newPassword) {
    const clean = String(identifier || "").trim();
    const pass = String(newPassword || "");
    if (!clean) return { ok: false, code: "empty", error: "Enter your registered Gmail or 10-digit mobile number." };
    if (pass.length < 6) return { ok: false, code: "password", error: "New password must be at least 6 characters." };

    await syncResidentsFromCloud();
    const found = findAccount(clean);
    if (!found) {
      return { ok: false, code: "not_found", error: "No account found with that Gmail or 10-digit mobile number." };
    }

    const updatedUser = Object.assign({}, found.account, {
      passwordHash: hashPassword(pass),
      updatedAt: new Date().toISOString()
    });

    pendingCloudWrites++;
    lastLocalSaveAt = Date.now();
    try {
      await putUserToCloud(updatedUser);
    } catch (err) {
      return {
        ok: false,
        code: "network",
        error: "Could not update password on the server. Please check your internet connection and try again."
      };
    } finally {
      pendingCloudWrites = Math.max(0, pendingCloudWrites - 1);
    }

    const db = loadDB();
    db.registeredResidents = dedupeUsers([
      updatedUser,
      ...(db.registeredResidents || []).filter((u) => u.id !== updatedUser.id)
    ]);
    writeLocalCache(db);
    window.dispatchEvent(new CustomEvent("db:updated"));
    return { ok: true, account: updatedUser };
  }

  function detectNearestWard(lat, lng) {
    const toRad = (d) => (d * Math.PI) / 180;
    let best = null;
    WARD_AREAS.forEach((area) => {
      const dLat = toRad(area.lat - lat);
      const dLng = toRad(area.lng - lng);
      const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat)) * Math.cos(toRad(area.lat)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
      const distKm = 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      if (!best || distKm < best.distanceKm) best = { area: Object.assign({}, area), distanceKm: Number(distKm.toFixed(2)) };
    });
    return best;
  }

  async function putUserToCloud(userObj) {
    const url = `${FIREBASE_USERS_URL}/${encodeURIComponent(userObj.id)}.json`;
    let lastErr = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetch(url, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userObj)
        });
        if (res.ok) return true;
        lastErr = new Error("HTTP " + res.status);
      } catch (err) {
        lastErr = err;
      }
      await new Promise((r) => setTimeout(r, 400));
    }
    throw lastErr || new Error("Cloud save failed");
  }

  async function registerResident({ name, email, phone, password, areaId, wardCode, address, gpsVerified }) {
    const cleanName = String(name || "").trim().slice(0, 60);
    const cleanEmail = normalizeEmail(email);
    const cleanPhone = normalizePhone(phone);
    const cleanPass = String(password || "");
    const cleanCode = String(wardCode || "").trim().toUpperCase();
    const cleanAddr = String(address || "").trim().slice(0, 140);

    if (cleanName.length < 2) return { ok: false, code: "name", error: "Please enter your full name." };
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return { ok: false, code: "email", error: "Please enter a valid Gmail address or leave it blank." };
    if (!/^\d{10}$/.test(cleanPhone)) return { ok: false, code: "phone", error: "Please enter a valid 10-digit mobile number." };
    if (cleanPass.length < 6) return { ok: false, code: "password", error: "Password must be at least 6 characters." };

    const area = WARD_AREAS.find((a) => a.id === areaId);
    if (!area) return { ok: false, code: "ward", error: "Please select your ward." };
    if (cleanCode !== area.wardCode.toUpperCase()) {
      return {
        ok: false, code: "ward_code",
        error: `Invalid Ward Verification Code for ${area.ward} (${area.name}). Get the official code from your Ward Office or Admin.`
      };
    }

    await syncResidentsFromCloud();
    const db = loadDB();
    const existingAccounts = [...RESIDENT_DIRECTORY, ...WARD_LOGINS, ...(db.registeredResidents || [])];

    if (cleanEmail && existingAccounts.some((u) => normalizeEmail(u.email) === cleanEmail)) {
      return { ok: false, code: "duplicate_email", error: "An account with this email already exists. Please Sign In instead." };
    }
    if (existingAccounts.some((u) => normalizePhone(u.phone) === cleanPhone)) {
      return { ok: false, code: "duplicate_phone", error: "An account with this 10-digit mobile number already exists. Please Sign In instead." };
    }

    const newResident = {
      id: generateId("res"),
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      passwordHash: hashPassword(cleanPass),
      areaId: area.id,
      address: cleanAddr,
      verifiedBy: gpsVerified ? "Ward Code + Live GPS" : "Ward Verification Code",
      role: "resident",
      createdAt: new Date().toISOString()
    };

    pendingCloudWrites++;
    lastLocalSaveAt = Date.now();
    try {
      await putUserToCloud(newResident);
    } catch (err) {
      return {
        ok: false,
        code: "network",
        error: "Could not save your account to the server. Please check your internet connection and try again."
      };
    } finally {
      pendingCloudWrites = Math.max(0, pendingCloudWrites - 1);
    }

    db.registeredResidents = dedupeUsers([newResident, ...(db.registeredResidents || [])]);
    db.smsLogs.unshift({
      id: generateId("sms"),
      areaId: area.id,
      recipientId: newResident.id,
      recipientName: newResident.name,
      recipientPhone: "+91 " + newResident.phone,
      message: `[CityPlus - ${area.name}] Welcome ${newResident.name}! Your account is verified and locked to ${area.ward} (${area.name}).`,
      sentAt: new Date().toISOString(),
      read: false
    });
    saveDB(db, ["smsLogs"]);

    const session = {
      id: newResident.id, name: newResident.name, email: newResident.email, phone: newResident.phone,
      areaId: newResident.areaId, role: "resident", loginAt: new Date().toISOString()
    };
    setSession(session);
    return { ok: true, session };
  }

  async function deleteRegisteredResident(residentId) {
    const session = getSession();
    if (!isMasterAdmin(session)) throw new Error("Unauthorized");
    await syncResidentsFromCloud();
    const db = loadDB();
    const exists = (db.registeredResidents || []).some((u) => u.id === residentId);
    if (!exists) throw new Error("Registered user not found.");

    const remaining = (db.registeredResidents || []).filter((u) => u.id !== residentId);
    pendingCloudWrites++;
    lastLocalSaveAt = Date.now();
    try {
      if (remaining.length === 0) {
        const res = await fetch(FIREBASE_USERS_URL + ".json", { method: "DELETE" });
        if (!res.ok) throw new Error("Failed to delete resident from server.");
      } else {
        const res = await fetch(FIREBASE_USERS_URL + ".json", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(usersToMap(remaining))
        });
        if (!res.ok) throw new Error("Failed to update residents on server.");
      }
    } finally {
      pendingCloudWrites = Math.max(0, pendingCloudWrites - 1);
    }

    db.registeredResidents = remaining;
    writeLocalCache(db);
    window.dispatchEvent(new CustomEvent("db:updated"));
    return true;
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
    const session = { id: master.id, username: master.username, name: master.name, areaId: "ALL", role: "admin", loginAt: new Date().toISOString() };
    setSession(session);
    return { ok: true, session };
  }

  function getAreaName(areaId) {
    if (areaId === "ALL") return "All Areas";
    const found = loadDB().areas.find((a) => a.id === areaId);
    return found ? found.name : areaId;
  }

  function getArea(areaId) { return loadDB().areas.find((a) => a.id === areaId) || null; }

  function isSameLocalDate(isoA, refDate) {
    if (!isoA) return false;
    const d1 = new Date(isoA);
    const d2 = refDate instanceof Date ? refDate : new Date();
    if (Number.isNaN(d1.getTime()) || Number.isNaN(d2.getTime())) return false;
    return (
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate()
    );
  }

  function getSameDayCategoryTickets(areaId, category, dbArg) {
    const db = dbArg || loadDB();
    const catKey = String(category || "").trim().toLowerCase();
    const today = new Date();
    return (db.tickets || []).filter(
      (t) =>
        t &&
        t.areaId === areaId &&
        t.status !== "Resolved" &&
        String(t.category || "").trim().toLowerCase() === catKey &&
        isSameLocalDate(t.createdAt, today)
    );
  }

  function toggleTicketAffected(ticketId) {
    const session = getSession();
    if (!session || session.role !== "resident") throw new Error("Unauthorized");
    const db = loadDB();
    const ticket = (db.tickets || []).find((t) => t.id === ticketId);
    if (!ticket) throw new Error("Complaint not found.");
    if (ticket.areaId !== session.areaId) throw new Error("Unauthorized");
    if (ticket.status === "Resolved") throw new Error("This complaint is already resolved.");
    if (ticket.residentId === session.id) throw new Error("You are the primary reporter of this complaint.");

    if (!Array.isArray(ticket.affectedBy)) ticket.affectedBy = [];
    if (!ticket.affectedNames || typeof ticket.affectedNames !== "object") ticket.affectedNames = {};

    const idx = ticket.affectedBy.indexOf(session.id);
    let marked = false;
    if (idx === -1) {
      ticket.affectedBy.push(session.id);
      ticket.affectedNames[session.id] = session.name || "Resident";
      marked = true;
    } else {
      ticket.affectedBy.splice(idx, 1);
      delete ticket.affectedNames[session.id];
      marked = false;
    }
    saveDB(db, ["tickets"]);
    return { marked, count: ticket.affectedBy.length, totalAffected: 1 + ticket.affectedBy.length };
  }

  function submitTicket({ title, category, description, exactLocation, photoDataUrl, videoDataUrl, lat, lng, capturedAt }) {
    const session = getSession();
    if (!session || session.role !== "resident") throw new Error("Unauthorized");
    const validImageRegex = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;
    if (!photoDataUrl || !validImageRegex.test(photoDataUrl)) throw new Error("Live camera capture is required.");
    if (photoDataUrl.length > 1600000) throw new Error("Captured image is too large.");
    if (typeof lat !== "number" || typeof lng !== "number" || Number.isNaN(lat) || Number.isNaN(lng)) throw new Error("Live GPS coordinates are required.");
    const cleanVideo = videoDataUrl ? sanitizeVideoUrl(videoDataUrl) : "";
    if (videoDataUrl && !cleanVideo) throw new Error("Live video is invalid or too large. Please record it again.");

    const db = loadDB();
    const sameDayExisting = getSameDayCategoryTickets(session.areaId, category, db);
    if (sameDayExisting.length > 0) {
      throw new Error("A complaint in this category was already logged today in your ward. Please raise your hand on that complaint instead.");
    }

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
      videoDataUrl: cleanVideo,
      resolvedPhotoDataUrl: null,
      resolvedAt: null,
      resolutionDurationValue: null,
      resolutionDurationUnit: null,
      resolutionDurationMs: null,
      resolutionPeriodLabel: "",
      resolutionDeadlineAt: null,
      resolutionMessage: "",
      resolutionUpdatedAt: null,
      lat: Number(lat.toFixed(6)),
      lng: Number(lng.toFixed(6)),
      capturedAt: capturedAt || new Date().toISOString(),
      affectedBy: [],
      affectedNames: {},
      status: "Submitted",
      createdAt: new Date().toISOString()
    };
    db.tickets.unshift(ticket);
    saveDB(db, ["tickets"]);
    return ticket;
  }

  function setTicketResolutionEta(ticketId, { durationValue, durationUnit, message }) {
    const session = getSession();
    if (!isMasterAdmin(session)) throw new Error("Unauthorized");

    const val = Number(durationValue);
    if (!Number.isFinite(val) || val <= 0 || val > 365) throw new Error("Enter a valid duration between 1 and 365.");

    const unit = durationUnit === "minutes" || durationUnit === "hours" || durationUnit === "days" ? durationUnit : "days";
    const unitMs = unit === "minutes" ? 60000 : unit === "hours" ? 3600000 : 86400000;
    const durationMs = Math.round(val * unitMs);
    const labelUnit = unit === "minutes" ? (val === 1 ? "minute" : "minutes") : unit === "hours" ? (val === 1 ? "hour" : "hours") : val === 1 ? "day" : "days";
    const periodLabel = `${val} ${labelUnit}`;

    const db = loadDB();
    const ticket = db.tickets.find((t) => t.id === ticketId);
    if (!ticket) throw new Error("Complaint not found.");
    if (ticket.status === "Resolved") throw new Error("Complaint is already resolved.");

    const cleanMsg = String(message || "").trim().slice(0, 300) || `Your complaint will be resolved within ${periodLabel}.`;
    const nowMs = Date.now();
    ticket.resolutionDurationValue = val;
    ticket.resolutionDurationUnit = unit;
    ticket.resolutionDurationMs = durationMs;
    ticket.resolutionPeriodLabel = periodLabel;
    ticket.resolutionDeadlineAt = new Date(nowMs + durationMs).toISOString();
    ticket.resolutionMessage = cleanMsg;
    ticket.resolutionUpdatedAt = new Date(nowMs).toISOString();
    if (ticket.status === "Submitted") ticket.status = "In Progress";

    const areaName = getAreaName(ticket.areaId);
    db.smsLogs.unshift({
      id: generateId("sms"),
      areaId: ticket.areaId,
      recipientId: ticket.residentId,
      recipientName: ticket.residentName,
      recipientPhone: "+91 " + (ticket.residentPhone || ""),
      message: `[CityPlus - ${areaName}] Resolution update for ${ticket.trackingCode || ticket.id}: ${cleanMsg} (Target: ${periodLabel}).`,
      sentAt: new Date(nowMs).toISOString(),
      read: false
    });

    saveDB(db, ["tickets", "smsLogs"]);
    return ticket;
  }

  function getTicketDeadlineInfo(ticket) {
    if (!ticket || !ticket.resolutionDeadlineAt || ticket.status === "Resolved") return null;
    const deadlineMs = new Date(ticket.resolutionDeadlineAt).getTime();
    if (!Number.isFinite(deadlineMs)) return null;

    const remainingMs = deadlineMs - Date.now();
    const isOverdue = remainingMs <= 0;
    const absMs = Math.abs(remainingMs);
    const totalMinutes = Math.max(1, Math.ceil(absMs / 60000));
    const days = Math.floor(absMs / 86400000);
    const hours = Math.floor((absMs % 86400000) / 3600000);
    const minutes = Math.ceil((absMs % 3600000) / 60000);

    const unit = ticket.resolutionDurationUnit || "days";
    const totalDur = Number(ticket.resolutionDurationMs) || 0;
    let isNearDeadline = isOverdue;
    if (!isNearDeadline) {
      if (unit === "days") isNearDeadline = remainingMs <= 24 * 3600000;
      else if (unit === "hours") isNearDeadline = remainingMs <= Math.max(2 * 3600000, totalDur * 0.25);
      else isNearDeadline = remainingMs <= Math.max(5 * 60000, totalDur * 0.5);
    }

    return {
      deadlineAt: ticket.resolutionDeadlineAt,
      periodLabel: ticket.resolutionPeriodLabel || "",
      remainingMs, isOverdue, isNearDeadline, days, hours, minutes, totalMinutes
    };
  }

  function deleteTicketAsResident(ticketId) {
    const session = getSession();
    if (!session || session.role !== "resident") throw new Error("Unauthorized");
    const db = loadDB();
    const idx = db.tickets.findIndex((t) => t.id === ticketId && t.residentId === session.id);
    if (idx === -1) throw new Error("Complaint not found.");
    db.tickets.splice(idx, 1);
    saveDB(db, ["tickets"]);
    return true;
  }

  function markSmsAsRead(areaId, residentId) {
    const db = loadDB();
    let changed = false;
    db.smsLogs.forEach((sms) => {
      if (sms.areaId === areaId && (!sms.recipientId || sms.recipientId === residentId) && !sms.deletedByResident && !sms.read) {
        sms.read = true;
        changed = true;
      }
    });
    if (changed) saveDB(db, ["smsLogs"]);
  }

  function deleteSmsAsResident(smsId) {
    const session = getSession();
    if (!session || session.role !== "resident") throw new Error("Unauthorized");
    const db = loadDB();
    const idx = db.smsLogs.findIndex((m) => m.id === smsId && m.areaId === session.areaId && (!m.recipientId || m.recipientId === session.id));
    if (idx === -1) throw new Error("SMS not found.");
    if (db.smsLogs[idx].deletedByAdmin) db.smsLogs.splice(idx, 1);
    else { db.smsLogs[idx].deletedByResident = true; db.smsLogs[idx].read = true; }
    saveDB(db, ["smsLogs"]);
    return true;
  }

  function deleteSmsAsAdmin(smsId) {
    const session = getSession();
    if (!isMasterAdmin(session)) throw new Error("Unauthorized");
    const db = loadDB();
    const idx = db.smsLogs.findIndex((m) => m.id === smsId);
    if (idx === -1) throw new Error("SMS not found.");
    if (db.smsLogs[idx].deletedByResident) db.smsLogs.splice(idx, 1);
    else db.smsLogs[idx].deletedByAdmin = true;
    saveDB(db, ["smsLogs"]);
    return true;
  }

  function pushAlert({ areaId, category, priority, title, description, eta }) {
    const session = getSession();
    if (!isMasterAdmin(session)) throw new Error("Unauthorized");
    const db = loadDB();
    if (!db.areas.some((a) => a.id === areaId)) throw new Error("Select a valid target area.");
    const alert = {
      id: generateId("alt"), areaId,
      category: String(category || "General Announcement").slice(0, 50),
      priority: String(priority || "HIGH").toUpperCase(),
      title: String(title || "").trim().slice(0, 120),
      description: String(description || "").trim().slice(0, 600),
      eta: String(eta || "").trim().slice(0, 60),
      status: "active", createdBy: session.name, createdAt: new Date().toISOString(), resolvedAt: null
    };
    db.alerts.unshift(alert);
    saveDB(db, ["alerts"]);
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
    const areaResidents = getAllResidents(db).filter((r) => r.areaId === alert.areaId);
    let sentCount = 0;

    areaResidents.forEach((res) => {
      db.smsLogs.unshift({
        id: generateId("sms"), areaId: alert.areaId, recipientId: res.id,
        recipientName: res.name, recipientPhone: "+91 " + res.phone,
        message: `[CityPlus - ${areaName}] RESOLVED: "${alert.title}" (${alert.category}) is now completed. Normal service restored.`,
        sentAt: new Date().toISOString(), read: false
      });
      sentCount++;
    });

    saveDB(db, ["alerts", "smsLogs"]);
    return { alert, sentCount };
  }

  function deleteAlertAsAdmin(alertId) {
    const session = getSession();
    if (!isMasterAdmin(session)) throw new Error("Unauthorized");
    const db = loadDB();
    const idx = db.alerts.findIndex((a) => a.id === alertId);
    if (idx === -1) throw new Error("Alert not found.");
    db.alerts.splice(idx, 1);
    saveDB(db, ["alerts"]);
    return true;
  }

  function pushScheme({ areaId, postType, title, department, details, deadline }) {
    const session = getSession();
    if (!isMasterAdmin(session)) throw new Error("Unauthorized");
    const db = loadDB();
    if (!db.areas.some((a) => a.id === areaId)) throw new Error("Select a valid target area.");
    const type = postType === "announcement" ? "announcement" : "scheme";
    const scheme = {
      id: generateId("sch"), areaId, postType: type,
      title: String(title || "").trim().slice(0, 120),
      department: type === "scheme" ? String(department || "").trim().slice(0, 80) : "",
      details: String(details || "").trim().slice(0, 600),
      deadline: type === "scheme" ? String(deadline || "").trim().slice(0, 50) : "",
      createdAt: new Date().toISOString()
    };
    db.schemes.unshift(scheme);
    saveDB(db, ["schemes"]);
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
    const changedKeys = ["tickets"];

    if (newStatus === "Resolved") {
      const validImageRegex = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
      if (!resolvedPhotoDataUrl || !validImageRegex.test(resolvedPhotoDataUrl)) {
        throw new Error("A resolved proof photo is compulsory before marking a complaint as Resolved.");
      }
      if (resolvedPhotoDataUrl.length > 1600000) throw new Error("Resolved photo is too large.");
      ticket.resolvedPhotoDataUrl = resolvedPhotoDataUrl;
      ticket.resolvedAt = new Date().toISOString();

      const areaName = getAreaName(ticket.areaId);
      const sentAtIso = new Date().toISOString();
      db.smsLogs.unshift({
        id: generateId("sms"), areaId: ticket.areaId, recipientId: ticket.residentId,
        recipientName: ticket.residentName, recipientPhone: "+91 " + ticket.residentPhone,
        message: `[CityPlus - ${areaName}] Your complaint ${ticket.trackingCode || ""} (${ticket.category}) has been RESOLVED with before/after proof photo.`,
        sentAt: sentAtIso, read: false
      });
      const raisedIds = Array.isArray(ticket.affectedBy) ? ticket.affectedBy : [];
      if (raisedIds.length > 0) {
        const allRes = getAllResidents(db);
        raisedIds.forEach((uid) => {
          if (!uid || uid === ticket.residentId) return;
          const supporter = allRes.find((r) => r.id === uid);
          if (!supporter) return;
          db.smsLogs.unshift({
            id: generateId("sms"), areaId: ticket.areaId, recipientId: supporter.id,
            recipientName: supporter.name, recipientPhone: "+91 " + (supporter.phone || ""),
            message: `[CityPlus - ${areaName}] Issue resolved! Complaint ${ticket.trackingCode || ""} (${ticket.category}) that you raised your hand on is now RESOLVED.`,
            sentAt: sentAtIso, read: false
          });
        });
      }
      changedKeys.push("smsLogs");
    }

    ticket.status = newStatus;
    saveDB(db, changedKeys);
    return ticket;
  }

  function deleteTicketAsAdmin(ticketId) {
    const session = getSession();
    if (!isMasterAdmin(session)) throw new Error("Unauthorized");
    const db = loadDB();
    const idx = db.tickets.findIndex((t) => t.id === ticketId);
    if (idx === -1) throw new Error("Complaint not found.");
    if (db.tickets[idx].status !== "Resolved") throw new Error("Only resolved complaints can be deleted by admin.");
    db.tickets.splice(idx, 1);
    saveDB(db, ["tickets"]);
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
    if (idx === -1) { alert.affectedBy.push(session.id); marked = true; }
    else { alert.affectedBy.splice(idx, 1); marked = false; }
    saveDB(db, ["alerts"]);
    return { marked, count: alert.affectedBy.length };
  }

  function submitQuestion({ question }) {
    const session = getSession();
    if (!session || session.role !== "resident") throw new Error("Unauthorized");
    const cleanQ = String(question || "").trim();
    if (!cleanQ) throw new Error("Please enter your query.");
    const db = loadDB();
    const item = {
      id: generateId("qa"), areaId: session.areaId, residentId: session.id,
      residentName: session.name, residentPhone: session.phone,
      question: cleanQ.slice(0, 400), neededBy: null, status: "Pending",
      answer: "", isPublicFaq: false, createdAt: new Date().toISOString(), answeredAt: null
    };
    db.questions.unshift(item);
    saveDB(db, ["questions"]);
    return item;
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
      id: generateId("sms"), areaId: q.areaId, recipientId: q.residentId,
      recipientName: q.residentName, recipientPhone: "+91 " + (q.residentPhone || ""),
      message: `[CityPlus - ${areaName}] Ward Desk answered your question: "${q.question.slice(0, 50)}..."`,
      sentAt: new Date().toISOString(), read: false
    });

    saveDB(db, ["questions", "smsLogs"]);
    return q;
  }

  function deleteQuestion(questionId) {
    const session = getSession();
    if (!session) throw new Error("Unauthorized");
    const db = loadDB();
    const idx = db.questions.findIndex((q) => session.role === "admin" ? q.id === questionId : q.id === questionId && q.residentId === session.id);
    if (idx === -1) throw new Error("Question not found.");
    db.questions.splice(idx, 1);
    saveDB(db, ["questions"]);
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
    DB_KEY, USERS_KEY, getVersion, escapeHTML, sanitizeImageUrl, sanitizeVideoUrl, safeCoord, formatTime,
    loadDB, syncFromCloud, syncResidentsFromCloud, resetDB, getSession, clearSession,
    loginResident, resetResidentPassword, registerResident, deleteRegisteredResident, detectNearestWard, getAllResidents, loginAdmin,
    getAreaName, getArea, isSameLocalDate, getSameDayCategoryTickets, toggleTicketAffected, submitTicket, setTicketResolutionEta, getTicketDeadlineInfo,
    deleteTicketAsResident, markSmsAsRead, deleteSmsAsResident, deleteSmsAsAdmin,
    pushAlert, resolveAlertAndSendSMS, deleteAlertAsAdmin, pushScheme, updateTicketStatus, deleteTicketAsAdmin,
    toggleAlertAffected, submitQuestion, answerQuestion, deleteQuestion, showToast
  };
})(window);
