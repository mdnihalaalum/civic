/* Namma Alert — Resident Portal Controller */
(function () {
  "use strict";

  const CATEGORIES = [
    { key: "ALL", label: "All categories", icon: "🌐" },
    { key: "Water Supply", label: "Water supply", icon: "💧" },
    { key: "Electricity", label: "Electricity", icon: "⚡" },
    { key: "Transportation", label: "Transportation", icon: "🚌" },
    { key: "Road Closure", label: "Road closure", icon: "🚧" },
    { key: "Garbage Collection", label: "Garbage", icon: "🗑️" },
    { key: "Weather", label: "Weather", icon: "🌧️" },
    { key: "Emergency", label: "Emergency", icon: "🚨" }
  ];

  const authScreen = document.getElementById("residentAuthScreen");
  const appEl = document.getElementById("residentApp");
  const loginForm = document.getElementById("residentLoginForm");
  const loginError = document.getElementById("residentLoginError");

  let session = DB.getSession();
  if (session && session.role !== "resident") {
    // Keep admin session separate if someone opens resident portal in a new tab
    session = null;
  }

  let selectedCategory = "ALL";
  let mediaStream = null;
  let capturedPhotoData = null;
  let capturedCoords = null;
  let lastSmsCount = 0;

  const areaSelect = document.getElementById("areaSelect");
  const locationStatus = document.getElementById("locationStatus");
  const cameraPreview = document.getElementById("cameraPreview");
  const photoCanvas = document.getElementById("photoCanvas");
  const capturedPhotoImg = document.getElementById("capturedPhotoImg");
  const startCameraBtn = document.getElementById("startCameraBtn");
  const capturePhotoBtn = document.getElementById("capturePhotoBtn");
  const retakePhotoBtn = document.getElementById("retakePhotoBtn");
  const capturedGpsInfo = document.getElementById("capturedGpsInfo");
  const ticketMsg = document.getElementById("ticketMsg");

  function stopCamera() {
    if (mediaStream) {
      mediaStream.getTracks().forEach((t) => t.stop());
      mediaStream = null;
    }
    cameraPreview.srcObject = null;
    cameraPreview.classList.add("hidden");
  }

  function catIcon(cat) {
    const found = CATEGORIES.find((c) => c.key.toLowerCase() === String(cat || "").toLowerCase());
    return found ? found.icon : "📢";
  }

  function priorityPill(priority, status) {
    if (status === "resolved") return `<span class="pill pill-resolved">✓ Resolved</span>`;
    const p = String(priority || "HIGH").toUpperCase();
    const cls = p === "CRITICAL" ? "pill-critical" : p === "MEDIUM" ? "pill-medium" : "pill-high";
    return `<span class="pill ${cls}">• ${DB.escapeHTML(p)}</span>`;
  }

  function showAuth() {
    authScreen.classList.remove("hidden");
    appEl.classList.add("hidden");
  }

  function showApp() {
    authScreen.classList.add("hidden");
    appEl.classList.remove("hidden");

    const params = new URLSearchParams(window.location.search);
    if (params.get("blocked") === "1") {
      DB.showToast("Access Denied: Residents cannot access the Admin Console.", "error");
      window.history.replaceState({}, "", "index.html");
    }

    populateAreas();
    updateHeader();
    renderCategories();
    renderAll();
    requestLiveLocation(true);
  }

  function populateAreas() {
    const db = DB.loadDB();
    areaSelect.innerHTML = db.areas
      .map((a) => `<option value="${DB.escapeHTML(a.id)}">${DB.escapeHTML(a.name)}</option>`)
      .join("");
    areaSelect.value = session.areaId;
  }

  function updateHeader() {
    document.getElementById("residentHeaderSub").textContent = `${session.name} · ${DB.getAreaName(session.areaId)}`;
  }

  function renderCategories() {
    document.getElementById("categoryGrid").innerHTML = CATEGORIES.map(
      (c) => `
      <button type="button" class="cat-chip ${selectedCategory === c.key ? "active" : ""}" data-cat="${DB.escapeHTML(c.key)}">
        <span>${c.icon}</span>
        <span>${DB.escapeHTML(c.label)}</span>
      </button>
    `
    ).join("");
  }

  function requestLiveLocation(silent) {
    if (!navigator.geolocation) {
      locationStatus.textContent = "Select your ward manually.";
      return;
    }
    locationStatus.textContent = "Checking live GPS...";
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const nearest = DB.findNearestArea(latitude, longitude);
        locationStatus.textContent = `GPS: ${latitude.toFixed(4)}, ${longitude.toFixed(4)} (${nearest.area.name})`;
        if (!silent) {
          session = DB.updateResidentArea(nearest.area.id);
          areaSelect.value = session.areaId;
          updateHeader();
          renderAll();
          DB.showToast(`Ward set to ${nearest.area.name} via GPS`, "success");
        }
      },
      () => {
        locationStatus.textContent = "GPS off · Choose your ward manually.";
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  function renderAll() {
    if (!session) return;
    const db = DB.loadDB();
    const areaName = DB.getAreaName(session.areaId);

    // Alerts
    const areaAlerts = db.alerts.filter((a) => a.areaId === session.areaId);
    const activeAlerts = areaAlerts.filter((a) => a.status === "active");
    const filteredAlerts =
      selectedCategory === "ALL"
        ? areaAlerts
        : areaAlerts.filter((a) => a.category.toLowerCase() === selectedCategory.toLowerCase());

    document.getElementById("alertCountPill").textContent = `${activeAlerts.length} Live / ${areaAlerts.length} Total`;

    // Featured Live Alert Hero Card
    const featuredBox = document.getElementById("featuredAlertBox");
    if (activeAlerts.length > 0) {
      const top = activeAlerts[0];
      featuredBox.innerHTML = `
        <div class="live-hero-card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px;">
            <div class="live-pill" style="margin:0;"><span class="live-dot"></span>LIVE NOW</div>
            ${priorityPill(top.priority, top.status)}
          </div>
          <div class="alert-cat-label">${DB.escapeHTML(top.category)}</div>
          <div style="font-size:18px; font-weight:800; margin:4px 0;">${DB.escapeHTML(top.title)}</div>
          <p class="alert-desc">${DB.escapeHTML(top.description)}</p>
          <div class="alert-footer">
            <span>📍 ${DB.escapeHTML(areaName)} · ETA ${DB.escapeHTML(top.eta)}</span>
            <span class="verified-tag">✓ Verified</span>
          </div>
        </div>
      `;
    } else {
      featuredBox.innerHTML = "";
    }

    document.getElementById("alertsList").innerHTML = filteredAlerts.length
      ? filteredAlerts
          .map(
            (a) => `
            <article class="alert-card">
              <div class="alert-card-top">
                <div class="cat-icon-box">${catIcon(a.category)}</div>
                ${priorityPill(a.priority, a.status)}
              </div>
              <div class="alert-cat-label">${DB.escapeHTML(a.category)}</div>
              <div class="alert-title">${DB.escapeHTML(a.title)}</div>
              <p class="alert-desc">${DB.escapeHTML(a.description)}</p>
              <div class="alert-footer">
                <span>📍 ${DB.escapeHTML(areaName)} · ${DB.escapeHTML(DB.formatTime(a.createdAt))}</span>
                <span class="verified-tag">✓ Verified</span>
              </div>
            </article>
          `
          )
          .join("")
      : `<div class="card empty-state">No alerts matching this filter in ${DB.escapeHTML(areaName)}.</div>`;

    // Schemes
    const areaSchemes = db.schemes.filter((s) => s.areaId === session.areaId);
    document.getElementById("schemesList").innerHTML = areaSchemes.length
      ? areaSchemes
          .map(
            (s) => `
            <article class="alert-card">
              <div class="alert-card-top">
                <div class="cat-icon-box">📢</div>
                <span class="pill pill-medium">${DB.escapeHTML(s.department)}</span>
              </div>
              <div class="alert-title">${DB.escapeHTML(s.title)}</div>
              <p class="alert-desc">${DB.escapeHTML(s.details)}</p>
              <div class="alert-footer">
                <span>Valid until: <strong>${DB.escapeHTML(s.deadline)}</strong></span>
                <span class="verified-tag">✓ Official</span>
              </div>
            </article>
          `
          )
          .join("")
      : `<div class="card empty-state">No area schemes published yet.</div>`;

    // My Tickets
    const mine = db.tickets.filter((t) => t.residentId === session.id);
    document.getElementById("myTicketsList").innerHTML = mine.length
      ? mine
          .map((t) => {
            const cls = t.status === "Resolved" ? "pill-resolved" : t.status === "In Progress" ? "pill-high" : "pill-medium";
            return `
              <article class="alert-card">
                <div class="alert-card-top">
                  <span style="font-size:12px; font-weight:800; color:var(--muted);">${DB.escapeHTML(t.trackingCode || t.id)}</span>
                  <span class="pill ${cls}">${DB.escapeHTML(t.status)}</span>
                </div>
                <div class="alert-title">${DB.escapeHTML(t.title || t.category)}</div>
                <p class="alert-desc">${DB.escapeHTML(t.description)}</p>
                <img src="${t.photoDataUrl}" alt="Verified complaint proof" class="ticket-photo" />
                <div class="alert-footer">
                  <span>📍 ${t.lat}, ${t.lng}</span>
                  <span>${DB.escapeHTML(DB.formatTime(t.createdAt))}</span>
                </div>
              </article>
            `;
          })
          .join("")
      : `<div class="card empty-state">No complaints yet. Tap <strong>Report</strong> to file a problem with a live photo.</div>`;

    // SMS Inbox
    const mySms = db.smsLogs.filter(
      (m) => m.areaId === session.areaId && (!m.recipientId || m.recipientId === session.id)
    );
    const unread = mySms.filter((m) => !m.read).length;

    ["deskSmsBadge", "mobSmsBadge"].forEach((id) => {
      const el = document.getElementById(id);
      if (unread > 0) {
        el.textContent = String(unread);
        el.classList.remove("hidden");
      } else {
        el.classList.add("hidden");
      }
    });

    if (lastSmsCount > 0 && mySms.length > lastSmsCount) {
      DB.showToast("New SMS alert received from your Ward Officer!", "success");
    }
    lastSmsCount = mySms.length;

    document.getElementById("smsList").innerHTML = mySms.length
      ? mySms
          .map(
            (m) => `
            <article class="alert-card ${m.read ? "" : "unread-card"}">
              <div class="alert-card-top">
                <span style="font-size:12px; font-weight:700;">SMS · ${DB.escapeHTML(m.recipientPhone)}</span>
                <span class="pill ${m.read ? "pill-resolved" : "pill-high"}">${m.read ? "Read" : "New"}</span>
              </div>
              <p class="alert-desc" style="color:var(--ink);">${DB.escapeHTML(m.message)}</p>
              <div class="alert-footer">
                <span>${DB.escapeHTML(DB.formatTime(m.sentAt))}</span>
                <span class="verified-tag">✓ Delivered</span>
              </div>
            </article>
          `
          )
          .join("")
      : `<div class="card empty-state">No SMS notifications yet.</div>`;
  }

  // Login Submit
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const res = DB.loginResident(document.getElementById("residentIdentifier").value);
    if (!res.ok) {
      loginError.textContent = res.error;
      loginError.classList.add("show");
      return;
    }
    loginError.classList.remove("show");
    session = res.session;
    loginForm.reset();
    showApp();
  });

  // View Switching
  function switchView(viewId) {
    document.querySelectorAll(".view-panel").forEach((p) => p.classList.remove("active"));
    document.querySelectorAll(".dnav-btn, .mnav-btn").forEach((b) => b.classList.remove("active"));
    const target = document.getElementById(viewId);
    if (target) target.classList.add("active");
    document.querySelectorAll(`[data-view="${viewId}"]`).forEach((b) => b.classList.add("active"));

    if (viewId === "smsView" && session) {
      DB.markSmsAsRead(session.areaId, session.id);
      renderAll();
    }
    if (viewId !== "reportView") stopCamera();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll(".dnav-btn, .mnav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  // Category Filter
  document.getElementById("categoryGrid").addEventListener("click", (e) => {
    const chip = e.target.closest(".cat-chip");
    if (!chip) return;
    selectedCategory = chip.dataset.cat;
    renderCategories();
    renderAll();
  });

  // Area Change & GPS
  areaSelect.addEventListener("change", () => {
    session = DB.updateResidentArea(areaSelect.value);
    updateHeader();
    renderAll();
    DB.showToast(`Switched ward to ${DB.getAreaName(session.areaId)}`, "info");
  });

  document.getElementById("detectLocationBtn").addEventListener("click", () => requestLiveLocation(false));

  document.getElementById("residentLogoutBtn").addEventListener("click", () => {
    stopCamera();
    DB.clearSession();
    session = null;
    showAuth();
  });

  // Track Complaint by ID
  document.getElementById("trackBtn").addEventListener("click", () => {
    const code = document.getElementById("trackInput").value.trim().toUpperCase();
    const out = document.getElementById("trackResult");
    if (!code) return;
    const db = DB.loadDB();
    const found = db.tickets.find((t) => String(t.trackingCode || "").toUpperCase() === code);
    if (!found) {
      out.innerHTML = `<div class="msg-box msg-error show" style="margin:0;">No complaint found with ID ${DB.escapeHTML(code)}.</div>`;
    } else {
      out.innerHTML = `<div class="msg-box msg-success show" style="margin:0;"><strong>${DB.escapeHTML(found.trackingCode)}</strong> — ${DB.escapeHTML(found.title)} · Status: <strong>${DB.escapeHTML(found.status)}</strong></div>`;
    }
  });

  // Live Camera Capture (Strictly NO local file import)
  startCameraBtn.addEventListener("click", async () => {
    ticketMsg.classList.remove("show");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      ticketMsg.className = "msg-box msg-error show";
      ticketMsg.textContent = "Live camera requires HTTPS (Vercel) or localhost.";
      return;
    }
    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false
      });
      cameraPreview.srcObject = mediaStream;
      cameraPreview.classList.remove("hidden");
      capturedPhotoImg.classList.add("hidden");
      startCameraBtn.classList.add("hidden");
      capturePhotoBtn.classList.remove("hidden");
      retakePhotoBtn.classList.add("hidden");
    } catch (err) {
      ticketMsg.className = "msg-box msg-error show";
      ticketMsg.textContent = "Camera permission denied. Please allow camera access.";
    }
  });

  capturePhotoBtn.addEventListener("click", () => {
    if (!mediaStream) return;
    capturePhotoBtn.disabled = true;
    capturePhotoBtn.textContent = "Getting Live GPS...";

    const finish = (lat, lng) => {
      const w = cameraPreview.videoWidth || 640;
      const h = cameraPreview.videoHeight || 480;
      photoCanvas.width = w;
      photoCanvas.height = h;
      const ctx = photoCanvas.getContext("2d");
      ctx.drawImage(cameraPreview, 0, 0, w, h);

      const barH = Math.max(46, Math.floor(h * 0.12));
      ctx.fillStyle = "rgba(24, 24, 27, 0.8)";
      ctx.fillRect(0, h - barH, w, barH);
      ctx.fillStyle = "#fff";
      ctx.font = `bold ${Math.max(13, Math.floor(w * 0.025))}px sans-serif`;
      ctx.fillText(`Namma Alert Live Proof | GPS: ${lat.toFixed(5)}, ${lng.toFixed(5)}`, 12, h - barH + 20);
      ctx.font = `${Math.max(12, Math.floor(w * 0.022))}px sans-serif`;
      ctx.fillText(`${new Date().toLocaleString("en-IN")} | ${DB.getAreaName(session.areaId)}`, 12, h - 10);

      capturedPhotoData = photoCanvas.toDataURL("image/jpeg", 0.78);
      capturedCoords = { lat, lng, capturedAt: new Date().toISOString() };
      capturedPhotoImg.src = capturedPhotoData;
      capturedPhotoImg.classList.remove("hidden");
      capturedGpsInfo.textContent = `✓ Live Photo Verified · GPS ${lat.toFixed(5)}, ${lng.toFixed(5)}`;

      stopCamera();
      capturePhotoBtn.disabled = false;
      capturePhotoBtn.textContent = "Capture with Live GPS";
      capturePhotoBtn.classList.add("hidden");
      retakePhotoBtn.classList.remove("hidden");
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => finish(pos.coords.latitude, pos.coords.longitude),
        () => {
          capturePhotoBtn.disabled = false;
          capturePhotoBtn.textContent = "Capture with Live GPS";
          ticketMsg.className = "msg-box msg-error show";
          ticketMsg.textContent = "Live GPS location is required to submit a complaint photo.";
        },
        { enableHighAccuracy: true, timeout: 8000 }
      );
    } else {
      capturePhotoBtn.disabled = false;
      capturePhotoBtn.textContent = "Capture with Live GPS";
      ticketMsg.className = "msg-box msg-error show";
      ticketMsg.textContent = "Geolocation is not supported in this browser.";
    }
  });

  retakePhotoBtn.addEventListener("click", () => {
    capturedPhotoData = null;
    capturedCoords = null;
    capturedPhotoImg.classList.add("hidden");
    capturedGpsInfo.textContent = "";
    retakePhotoBtn.classList.add("hidden");
    startCameraBtn.classList.remove("hidden");
  });

  document.getElementById("ticketForm").addEventListener("submit", (e) => {
    e.preventDefault();
    ticketMsg.classList.remove("show");
    if (!capturedPhotoData || !capturedCoords) {
      ticketMsg.className = "msg-box msg-error show";
      ticketMsg.textContent = "Please capture a live camera photo with GPS first.";
      return;
    }

    try {
      const ticket = DB.submitTicket({
        title: document.getElementById("ticketTitle").value,
        category: document.getElementById("ticketCategory").value,
        description: document.getElementById("ticketDescription").value,
        exactLocation: document.getElementById("ticketLocation").value,
        photoDataUrl: capturedPhotoData,
        lat: capturedCoords.lat,
        lng: capturedCoords.lng,
        capturedAt: capturedCoords.capturedAt
      });

      e.target.reset();
      capturedPhotoData = null;
      capturedCoords = null;
      capturedPhotoImg.classList.add("hidden");
      capturedGpsInfo.textContent = "";
      retakePhotoBtn.classList.add("hidden");
      startCameraBtn.classList.remove("hidden");

      ticketMsg.className = "msg-box msg-success show";
      ticketMsg.textContent = `Complaint submitted! Tracking ID: ${ticket.trackingCode}`;
      DB.showToast(`Submitted! Tracking ID: ${ticket.trackingCode}`, "success");
      renderAll();
    } catch (err) {
      ticketMsg.className = "msg-box msg-error show";
      ticketMsg.textContent = err.message;
    }
  });

  window.addEventListener("storage", (e) => {
    if (e.key === DB.DB_KEY) renderAll();
  });
  window.addEventListener("db:updated", renderAll);
  setInterval(renderAll, 2500);

  if (session) showApp();
  else showAuth();
})();
