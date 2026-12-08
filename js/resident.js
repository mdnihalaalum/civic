/* Namma Alert - Resident Portal Controller */
(function () {
  "use strict";

  const ICONS = {
    ALL: '<svg class="icon icon-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    "Water Supply": '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
    Electricity: '<svg class="icon icon-sm" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    Transportation: '<svg class="icon icon-sm" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 10h18"/><circle cx="7.5" cy="14.5" r="1"/><circle cx="16.5" cy="14.5" r="1"/><path d="M5 18v2"/><path d="M19 18v2"/></svg>',
    "Road Closure": '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    "Garbage Collection": '<svg class="icon icon-sm" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',
    Weather: '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
    Emergency: '<svg class="icon icon-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    DEFAULT: '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    CHECK: '<svg class="icon icon-sm" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
    PIN: '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    TRASH: '<svg class="icon icon-sm" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>'
  };

  const CATEGORIES = [
    { key: "ALL", label: "All categories" },
    { key: "Water Supply", label: "Water supply" },
    { key: "Electricity", label: "Electricity" },
    { key: "Transportation", label: "Transportation" },
    { key: "Road Closure", label: "Road closure" },
    { key: "Garbage Collection", label: "Garbage" },
    { key: "Weather", label: "Weather" },
    { key: "Emergency", label: "Emergency" }
  ];

  const authScreen = document.getElementById("residentAuthScreen");
  const appEl = document.getElementById("residentApp");
  const loginForm = document.getElementById("residentLoginForm");
  const loginError = document.getElementById("residentLoginError");

  let session = DB.getSession();
  if (session && session.role !== "resident") {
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
    return ICONS[cat] || ICONS.DEFAULT;
  }

  function priorityPill(priority, status) {
    if (status === "resolved") {
      return `<span class="pill pill-resolved">${ICONS.CHECK} Resolved</span>`;
    }
    const p = String(priority || "HIGH").toUpperCase();
    const cls = p === "CRITICAL" ? "pill-critical" : p === "MEDIUM" ? "pill-medium" : "pill-high";
    return `<span class="pill ${cls}"><span class="pill-dot"></span>${DB.escapeHTML(p)}</span>`;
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
    document.getElementById("residentHeaderSub").textContent = `${session.name} - ${DB.getAreaName(session.areaId)}`;
  }

  function renderCategories() {
    document.getElementById("categoryGrid").innerHTML = CATEGORIES.map(
      (c) => `
      <button type="button" class="cat-chip ${selectedCategory === c.key ? "active" : ""}" data-cat="${DB.escapeHTML(c.key)}">
        ${catIcon(c.key)}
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
        locationStatus.textContent = "GPS off - Choose your ward manually.";
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  function renderAll() {
    if (!session) return;
    const db = DB.loadDB();
    const areaName = DB.getAreaName(session.areaId);

    const areaAlerts = db.alerts.filter((a) => a.areaId === session.areaId);
    const activeAlerts = areaAlerts.filter((a) => a.status === "active");
    const filteredAlerts =
      selectedCategory === "ALL"
        ? areaAlerts
        : areaAlerts.filter((a) => a.category.toLowerCase() === selectedCategory.toLowerCase());

    document.getElementById("alertCountPill").textContent = `${activeAlerts.length} Live / ${areaAlerts.length} Total`;

    const featuredBox = document.getElementById("featuredAlertBox");
    if (activeAlerts.length > 0) {
      const top = activeAlerts[0];
      const etaText = top.eta ? ` | ETA ${DB.escapeHTML(top.eta)}` : "";
      featuredBox.innerHTML = `
        <div class="live-hero-card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px;">
            <div class="live-pill"><span class="live-dot"></span>LIVE NOW</div>
            ${priorityPill(top.priority, top.status)}
          </div>
          <div class="feed-cat-label">${DB.escapeHTML(top.category)}</div>
          <div style="font-size:18px; font-weight:800; margin:4px 0;">${DB.escapeHTML(top.title)}</div>
          <p class="feed-desc">${DB.escapeHTML(top.description)}</p>
          <div class="feed-footer">
            <span style="display:inline-flex; align-items:center; gap:4px;">${ICONS.PIN} ${DB.escapeHTML(areaName)}${etaText}</span>
            <span class="verified-tag">${ICONS.CHECK} Verified</span>
          </div>
        </div>
      `;
    } else {
      featuredBox.innerHTML = "";
    }

    document.getElementById("alertsList").innerHTML = filteredAlerts.length
      ? filteredAlerts
          .map((a) => {
            const etaBit = a.eta ? ` | ETA ${DB.escapeHTML(a.eta)}` : "";
            return `
            <article class="feed-card">
              <div class="feed-card-top">
                <div class="cat-icon-box">${catIcon(a.category)}</div>
                ${priorityPill(a.priority, a.status)}
              </div>
              <div class="feed-cat-label">${DB.escapeHTML(a.category)}</div>
              <div class="feed-title">${DB.escapeHTML(a.title)}</div>
              <p class="feed-desc">${DB.escapeHTML(a.description)}</p>
              <div class="feed-footer">
                <span>${DB.escapeHTML(areaName)}${etaBit} | ${DB.escapeHTML(DB.formatTime(a.createdAt))}</span>
                <span class="verified-tag">${ICONS.CHECK} Verified</span>
              </div>
            </article>
          `;
          })
          .join("")
      : `<div class="card empty-state">No alerts matching this filter in ${DB.escapeHTML(areaName)}.</div>`;

    const areaSchemes = db.schemes.filter((s) => s.areaId === session.areaId);
    document.getElementById("schemesList").innerHTML = areaSchemes.length
      ? areaSchemes
          .map((s) => {
            const isScheme = s.postType !== "announcement";
            const badgeText = isScheme && s.department ? s.department : "Development / Update";
            const badgeClass = isScheme ? "pill-medium" : "pill-neutral";
            const leftFooter =
              isScheme && s.deadline
                ? `<span>Valid until: <strong>${DB.escapeHTML(s.deadline)}</strong></span>`
                : `<span>Posted: ${DB.escapeHTML(DB.formatTime(s.createdAt))}</span>`;
            return `
            <article class="feed-card">
              <div class="feed-card-top">
                <div class="cat-icon-box">${ICONS.DEFAULT}</div>
                <span class="pill ${badgeClass}">${DB.escapeHTML(badgeText)}</span>
              </div>
              <div class="feed-title">${DB.escapeHTML(s.title)}</div>
              <p class="feed-desc">${DB.escapeHTML(s.details)}</p>
              <div class="feed-footer">
                ${leftFooter}
                <span class="verified-tag">${ICONS.CHECK} Official</span>
              </div>
            </article>
          `;
          })
          .join("")
      : `<div class="card empty-state">No area schemes or updates published yet.</div>`;

    const mine = db.tickets.filter((t) => t.residentId === session.id);
    document.getElementById("myTicketsList").innerHTML = mine.length
      ? mine
          .map((t) => {
            const cls = t.status === "Resolved" ? "pill-resolved" : t.status === "In Progress" ? "pill-high" : "pill-medium";
            return `
              <article class="feed-card">
                <div class="feed-card-top">
                  <span style="font-size:12px; font-weight:700; color:var(--muted);">${DB.escapeHTML(t.trackingCode || t.id)}</span>
                  <span class="pill ${cls}">${DB.escapeHTML(t.status)}</span>
                </div>
                <div class="feed-title">${DB.escapeHTML(t.title || t.category)}</div>
                <p class="feed-desc">${DB.escapeHTML(t.description)}</p>
                <div class="photo-stack">
                  <div class="photo-block">
                    <div class="photo-label">Reported Issue Photo</div>
                    <img src="${t.photoDataUrl}" alt="Reported issue photo" class="ticket-photo" />
                  </div>
                  ${
                    t.resolvedPhotoDataUrl
                      ? `
                  <div class="photo-block resolved-proof">
                    <div class="photo-label">Resolved Proof Photo (From Ward Officer)</div>
                    <img src="${t.resolvedPhotoDataUrl}" alt="Resolved proof photo" class="ticket-photo" />
                  </div>`
                      : ""
                  }
                </div>
                <div class="feed-footer">
                  <span style="display:inline-flex; align-items:center; gap:4px;">${ICONS.PIN} ${t.lat}, ${t.lng} | ${DB.escapeHTML(DB.formatTime(t.createdAt))}</span>
                  <button type="button" class="btn btn-danger-outline btn-sm delete-my-ticket-btn" data-id="${DB.escapeHTML(t.id)}">${ICONS.TRASH} Delete</button>
                </div>
              </article>
            `;
          })
          .join("")
      : `<div class="card empty-state">No complaints yet. Open Report to file a problem with a live photo.</div>`;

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
      DB.showToast("New SMS alert received from your Ward Officer.", "success");
    }
    lastSmsCount = mySms.length;

    document.getElementById("smsList").innerHTML = mySms.length
      ? mySms
          .map(
            (m) => `
            <article class="feed-card ${m.read ? "" : "unread-card"}">
              <div class="feed-card-top">
                <span style="font-size:12px; font-weight:700;">SMS - ${DB.escapeHTML(m.recipientPhone)}</span>
                <span class="pill ${m.read ? "pill-resolved" : "pill-high"}">${m.read ? "Read" : "New"}</span>
              </div>
              <p class="feed-desc" style="color:var(--ink);">${DB.escapeHTML(m.message)}</p>
              <div class="feed-footer">
                <span>${DB.escapeHTML(DB.formatTime(m.sentAt))}</span>
                <span class="verified-tag">${ICONS.CHECK} Delivered</span>
              </div>
            </article>
          `
          )
          .join("")
      : `<div class="card empty-state">No SMS notifications yet.</div>`;
  }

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

  document.getElementById("categoryGrid").addEventListener("click", (e) => {
    const chip = e.target.closest(".cat-chip");
    if (!chip) return;
    selectedCategory = chip.dataset.cat;
    renderCategories();
    renderAll();
  });

  // Resident Delete Own Complaint
  document.getElementById("myTicketsList").addEventListener("click", (e) => {
    const btn = e.target.closest(".delete-my-ticket-btn");
    if (!btn || !session) return;
    if (!confirm("Delete this complaint permanently?")) return;
    try {
      DB.deleteTicketAsResident(btn.dataset.id);
      DB.showToast("Complaint deleted.", "info");
      renderAll();
    } catch (err) {
      DB.showToast(err.message, "error");
    }
  });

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

  document.getElementById("trackBtn").addEventListener("click", () => {
    const code = document.getElementById("trackInput").value.trim().toUpperCase();
    const out = document.getElementById("trackResult");
    if (!code) return;
    const db = DB.loadDB();
    const found = db.tickets.find((t) => String(t.trackingCode || "").toUpperCase() === code);
    if (!found) {
      out.innerHTML = `<div class="msg-box msg-error show" style="margin:0;">No complaint found with ID ${DB.escapeHTML(code)}.</div>`;
    } else {
      out.innerHTML = `<div class="msg-box msg-success show" style="margin:0;"><strong>${DB.escapeHTML(found.trackingCode)}</strong> - ${DB.escapeHTML(found.title)} | Status: <strong>${DB.escapeHTML(found.status)}</strong></div>`;
    }
  });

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
      ctx.fillStyle = "rgba(24, 24, 27, 0.82)";
      ctx.fillRect(0, h - barH, w, barH);
      ctx.fillStyle = "#ffffff";
      ctx.font = `bold ${Math.max(13, Math.floor(w * 0.025))}px sans-serif`;
      ctx.fillText(`Namma Alert Live Proof | GPS: ${lat.toFixed(5)}, ${lng.toFixed(5)}`, 12, h - barH + 20);
      ctx.font = `${Math.max(12, Math.floor(w * 0.022))}px sans-serif`;
      ctx.fillText(`${new Date().toLocaleString("en-IN")} | ${DB.getAreaName(session.areaId)}`, 12, h - 10);

      capturedPhotoData = photoCanvas.toDataURL("image/jpeg", 0.78);
      capturedCoords = { lat, lng, capturedAt: new Date().toISOString() };
      capturedPhotoImg.src = capturedPhotoData;
      capturedPhotoImg.classList.remove("hidden");
      capturedGpsInfo.textContent = `Live Photo Verified - GPS ${lat.toFixed(5)}, ${lng.toFixed(5)}`;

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
      ticketMsg.textContent = `Complaint submitted. Tracking ID: ${ticket.trackingCode}`;
      DB.showToast(`Submitted. Tracking ID: ${ticket.trackingCode}`, "success");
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
