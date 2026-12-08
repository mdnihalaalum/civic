/* CivicPulse Resident Portal Controller */
(function () {
  "use strict";

  // Page 1: Resident Login (index.html)
  const loginForm = document.getElementById("residentLoginForm");
  if (loginForm) {
    // If already logged in as resident, go straight to dashboard
    const existing = DB.getSession();
    if (existing && existing.role === "resident") {
      window.location.replace("resident.html");
      return;
    }

    const errBox = document.getElementById("loginError");
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const idVal = document.getElementById("residentIdentifier").value;
      const result = DB.loginResident(idVal);
      if (!result.ok) {
        errBox.textContent = result.error;
        errBox.classList.add("show");
        return;
      }
      errBox.classList.remove("show");
      window.location.replace("resident.html");
    });
    return;
  }

  // Page 2: Resident Dashboard (resident.html)
  let session = DB.requireResident();
  if (!session) return;
  document.body.style.visibility = "visible";

  // Show notice if resident attempted to directly open admin.html
  const params = new URLSearchParams(window.location.search);
  if (params.get("blocked") === "1") {
    DB.showToast("Access Denied: Residents cannot access the Admin Portal.", "error");
    window.history.replaceState({}, "", "resident.html");
  }

  // State
  let mediaStream = null;
  let capturedPhotoData = null;
  let capturedCoords = null;
  let lastSmsCount = 0;

  // DOM Elements
  const headerSub = document.getElementById("residentHeaderSub");
  const areaSelect = document.getElementById("areaSelect");
  const detectLocationBtn = document.getElementById("detectLocationBtn");
  const locationStatus = document.getElementById("locationStatus");
  const logoutBtn = document.getElementById("logoutBtn");

  const alertsList = document.getElementById("alertsList");
  const alertCountLabel = document.getElementById("alertCountLabel");
  const schemesList = document.getElementById("schemesList");
  const smsList = document.getElementById("smsList");
  const smsUnreadBadge = document.getElementById("smsUnreadBadge");
  const myTicketsList = document.getElementById("myTicketsList");

  // Camera & Ticket Elements
  const ticketForm = document.getElementById("ticketForm");
  const ticketMsg = document.getElementById("ticketMsg");
  const cameraPreview = document.getElementById("cameraPreview");
  const photoCanvas = document.getElementById("photoCanvas");
  const capturedPhotoImg = document.getElementById("capturedPhotoImg");
  const startCameraBtn = document.getElementById("startCameraBtn");
  const capturePhotoBtn = document.getElementById("capturePhotoBtn");
  const retakePhotoBtn = document.getElementById("retakePhotoBtn");
  const capturedGpsInfo = document.getElementById("capturedGpsInfo");
  const cameraHint = document.getElementById("cameraHint");

  function stopCamera() {
    if (mediaStream) {
      mediaStream.getTracks().forEach((t) => t.stop());
      mediaStream = null;
    }
    cameraPreview.srcObject = null;
    cameraPreview.classList.add("hidden");
  }

  function populateAreas() {
    const db = DB.loadDB();
    areaSelect.innerHTML = db.areas
      .map((a) => `<option value="${DB.escapeHTML(a.id)}">${DB.escapeHTML(a.name)}</option>`)
      .join("");
    areaSelect.value = session.areaId;
  }

  function updateHeader() {
    const areaName = DB.getAreaName(session.areaId);
    headerSub.textContent = `${session.name} • ${areaName}`;
  }

  function requestLiveLocation(silent) {
    if (!navigator.geolocation) {
      locationStatus.textContent = "Geolocation not supported by browser. Select area manually.";
      return;
    }
    locationStatus.textContent = "Requesting live GPS location...";
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const nearest = DB.findNearestArea(latitude, longitude);
        locationStatus.textContent = `GPS Verified (${latitude.toFixed(4)}, ${longitude.toFixed(4)}) • Nearest: ${nearest.area.name}`;
        if (!silent) {
          session = DB.updateResidentArea(nearest.area.id);
          areaSelect.value = session.areaId;
          updateHeader();
          renderAll();
          DB.showToast(`Area set to ${nearest.area.name} via live GPS`, "success");
        }
      },
      () => {
        locationStatus.textContent = "Location access declined. You can choose your area manually.";
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  function renderAlerts(db) {
    const areaAlerts = db.alerts.filter((a) => a.areaId === session.areaId);
    const activeCount = areaAlerts.filter((a) => a.status === "active").length;
    alertCountLabel.textContent = `${activeCount} Active / ${areaAlerts.length} Total`;

    if (areaAlerts.length === 0) {
      alertsList.innerHTML = `<div class="empty-state">No alerts reported in ${DB.escapeHTML(DB.getAreaName(session.areaId))} right now.</div>`;
      return;
    }

    alertsList.innerHTML = areaAlerts
      .map((a) => {
        const badgeClass = a.status === "active" ? "badge-active" : "badge-resolved";
        const statusText = a.status === "active" ? "Active" : "Resolved";
        return `
          <article class="feed-item">
            <div class="feed-top">
              <div class="feed-title">${DB.escapeHTML(a.title)}</div>
              <div style="display:flex; gap:6px; align-items:center;">
                <span class="badge badge-info">${DB.escapeHTML(a.category)}</span>
                <span class="badge ${badgeClass}">${statusText}</span>
              </div>
            </div>
            <p class="feed-body">${DB.escapeHTML(a.description)}</p>
            <div class="feed-meta">
              <span>ETA: <strong>${DB.escapeHTML(a.eta)}</strong></span>
              <span>Posted: ${DB.escapeHTML(DB.formatTime(a.createdAt))}</span>
              ${a.resolvedAt ? `<span>Resolved: ${DB.escapeHTML(DB.formatTime(a.resolvedAt))}</span>` : ""}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderSchemes(db) {
    const areaSchemes = db.schemes.filter((s) => s.areaId === session.areaId);
    if (areaSchemes.length === 0) {
      schemesList.innerHTML = `<div class="empty-state">No new schemes published for this area yet.</div>`;
      return;
    }

    schemesList.innerHTML = areaSchemes
      .map(
        (s) => `
        <article class="feed-item">
          <div class="feed-top">
            <div class="feed-title">${DB.escapeHTML(s.title)}</div>
            <span class="badge badge-info">${DB.escapeHTML(s.department)}</span>
          </div>
          <p class="feed-body">${DB.escapeHTML(s.details)}</p>
          <div class="feed-meta">
            <span>Valid Until: <strong>${DB.escapeHTML(s.deadline)}</strong></span>
            <span>Published: ${DB.escapeHTML(DB.formatTime(s.createdAt))}</span>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderSms(db) {
    const mySms = db.smsLogs.filter(
      (m) => m.areaId === session.areaId && (!m.recipientId || m.recipientId === session.id)
    );
    const unreadCount = mySms.filter((m) => !m.read).length;

    if (unreadCount > 0) {
      smsUnreadBadge.textContent = String(unreadCount);
      smsUnreadBadge.classList.remove("hidden");
    } else {
      smsUnreadBadge.classList.add("hidden");
    }

    if (lastSmsCount > 0 && mySms.length > lastSmsCount) {
      DB.showToast("New SMS Notification received from Area Admin!", "success");
    }
    lastSmsCount = mySms.length;

    if (mySms.length === 0) {
      smsList.innerHTML = `<div class="empty-state">No SMS alerts received yet.</div>`;
      return;
    }

    smsList.innerHTML = mySms
      .map(
        (m) => `
        <article class="feed-item ${m.read ? "" : "unread"}">
          <div class="feed-top">
            <div class="feed-title">SMS Alert • ${DB.escapeHTML(m.recipientPhone)}</div>
            <span class="badge ${m.read ? "badge-resolved" : "badge-warn"}">${m.read ? "Read" : "New"}</span>
          </div>
          <p class="feed-body">${DB.escapeHTML(m.message)}</p>
          <div class="feed-meta">
            <span>Received: ${DB.escapeHTML(DB.formatTime(m.sentAt))}</span>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderMyTickets(db) {
    const mine = db.tickets.filter((t) => t.residentId === session.id);
    if (mine.length === 0) {
      myTicketsList.innerHTML = `<div class="empty-state">You have not raised any complaint tickets yet.</div>`;
      return;
    }

    myTicketsList.innerHTML = mine
      .map((t) => {
        const statusClass =
          t.status === "Resolved" ? "badge-resolved" : t.status === "In Progress" ? "badge-warn" : "badge-active";
        return `
          <article class="feed-item">
            <div class="feed-top">
              <div class="feed-title">${DB.escapeHTML(t.category)} • ${DB.escapeHTML(DB.getAreaName(t.areaId))}</div>
              <span class="badge ${statusClass}">${DB.escapeHTML(t.status)}</span>
            </div>
            <p class="feed-body">${DB.escapeHTML(t.description)}</p>
            <img src="${t.photoDataUrl}" alt="Verified ticket photo" class="ticket-photo" />
            <div class="feed-meta">
              <span>GPS: ${t.lat}, ${t.lng}</span>
              <span>Submitted: ${DB.escapeHTML(DB.formatTime(t.createdAt))}</span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderAll() {
    const db = DB.loadDB();
    renderAlerts(db);
    renderSchemes(db);
    renderSms(db);
    renderMyTickets(db);
  }

  // Tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      const target = document.getElementById(btn.dataset.tab);
      if (target) target.classList.add("active");

      if (btn.dataset.tab === "smsTab") {
        DB.markSmsAsRead(session.areaId, session.id);
        renderAll();
      }
      if (btn.dataset.tab !== "ticketTab") {
        stopCamera();
      }
    });
  });

  // Area Change & Location Detection
  areaSelect.addEventListener("change", () => {
    session = DB.updateResidentArea(areaSelect.value);
    updateHeader();
    renderAll();
    DB.showToast(`Switched area to ${DB.getAreaName(session.areaId)}`, "info");
  });

  detectLocationBtn.addEventListener("click", () => requestLiveLocation(false));

  logoutBtn.addEventListener("click", () => {
    stopCamera();
    DB.clearSession();
    window.location.replace("index.html");
  });

  // Live Camera Capture Logic (Strictly NO file upload / gallery import)
  startCameraBtn.addEventListener("click", async () => {
    ticketMsg.classList.remove("show");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      ticketMsg.className = "msg-box msg-error show";
      ticketMsg.textContent = "Live camera API requires localhost or HTTPS in your browser.";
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
      cameraHint.textContent = "Point camera at the civic issue and click Capture with Live GPS.";
    } catch (err) {
      ticketMsg.className = "msg-box msg-error show";
      ticketMsg.textContent = "Camera permission denied or unavailable. Please allow camera access.";
    }
  });

  capturePhotoBtn.addEventListener("click", () => {
    if (!mediaStream) return;
    capturePhotoBtn.disabled = true;
    capturePhotoBtn.textContent = "Fetching Live GPS...";

    const finalizeCapture = (lat, lng, gpsLabel) => {
      const width = cameraPreview.videoWidth || 640;
      const height = cameraPreview.videoHeight || 480;
      photoCanvas.width = width;
      photoCanvas.height = height;

      const ctx = photoCanvas.getContext("2d");
      ctx.drawImage(cameraPreview, 0, 0, width, height);

      // Burn-in live GPS & Timestamp Watermark
      const stampTime = new Date().toLocaleString("en-IN");
      const barHeight = Math.max(46, Math.floor(height * 0.12));
      ctx.fillStyle = "rgba(15, 23, 42, 0.78)";
      ctx.fillRect(0, height - barHeight, width, barHeight);
      ctx.fillStyle = "#ffffff";
      ctx.font = `bold ${Math.max(13, Math.floor(width * 0.025))}px sans-serif`;
      ctx.fillText(`CivicPulse Live Proof | ${gpsLabel}`, 12, height - barHeight + 20);
      ctx.font = `${Math.max(12, Math.floor(width * 0.022))}px sans-serif`;
      ctx.fillText(`Time: ${stampTime} | Area: ${DB.getAreaName(session.areaId)}`, 12, height - 10);

      capturedPhotoData = photoCanvas.toDataURL("image/jpeg", 0.78);
      capturedCoords = { lat, lng, capturedAt: new Date().toISOString() };

      capturedPhotoImg.src = capturedPhotoData;
      capturedPhotoImg.classList.remove("hidden");
      capturedGpsInfo.textContent = `Verified Live Photo • ${gpsLabel}`;

      stopCamera();
      capturePhotoBtn.disabled = false;
      capturePhotoBtn.textContent = "Capture with Live GPS";
      capturePhotoBtn.classList.add("hidden");
      retakePhotoBtn.classList.remove("hidden");
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          finalizeCapture(latitude, longitude, `GPS: ${latitude.toFixed(5)}, ${longitude.toFixed(5)}`);
        },
        () => {
          // If GPS blocked on local desktop without sensor, notify clearly
          capturePhotoBtn.disabled = false;
          capturePhotoBtn.textContent = "Capture with Live GPS";
          ticketMsg.className = "msg-box msg-error show";
          ticketMsg.textContent = "Live GPS access is required to stamp and submit a complaint photo.";
        },
        { enableHighAccuracy: true, timeout: 8000 }
      );
    } else {
      capturePhotoBtn.disabled = false;
      capturePhotoBtn.textContent = "Capture with Live GPS";
      ticketMsg.className = "msg-box msg-error show";
      ticketMsg.textContent = "Your browser does not support live GPS geolocation.";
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

  ticketForm.addEventListener("submit", (e) => {
    e.preventDefault();
    ticketMsg.classList.remove("show");

    if (!capturedPhotoData || !capturedCoords) {
      ticketMsg.className = "msg-box msg-error show";
      ticketMsg.textContent = "You must capture a live camera photo with GPS before submitting.";
      return;
    }

    try {
      DB.submitTicket({
        category: document.getElementById("ticketCategory").value,
        description: document.getElementById("ticketDescription").value,
        photoDataUrl: capturedPhotoData,
        lat: capturedCoords.lat,
        lng: capturedCoords.lng,
        capturedAt: capturedCoords.capturedAt
      });

      ticketForm.reset();
      capturedPhotoData = null;
      capturedCoords = null;
      capturedPhotoImg.classList.add("hidden");
      capturedGpsInfo.textContent = "";
      retakePhotoBtn.classList.add("hidden");
      startCameraBtn.classList.remove("hidden");

      DB.showToast("Complaint ticket submitted with verified live GPS & photo!", "success");
      renderAll();
    } catch (err) {
      ticketMsg.className = "msg-box msg-error show";
      ticketMsg.textContent = err.message;
    }
  });

  // Real-time Cross-Tab Sync (storage event + lightweight 2s fallback for file://)
  window.addEventListener("storage", (e) => {
    if (e.key === DB.DB_KEY) renderAll();
  });
  setInterval(renderAll, 2000);

  // Init
  populateAreas();
  updateHeader();
  renderAll();
  requestLiveLocation(true);
})();
