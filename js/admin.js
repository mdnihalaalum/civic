/* Namma Alert - Admin Console Controller */
(function () {
  "use strict";

  const ICONS = {
    CHECK: '<svg class="icon icon-sm" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
    PIN: '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    TRASH: '<svg class="icon icon-sm" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>'
  };

  const authScreen = document.getElementById("adminAuthScreen");
  const appShell = document.getElementById("adminAppShell");
  const loginForm = document.getElementById("adminLoginForm");
  const loginError = document.getElementById("adminLoginError");

  // Strict Resident Block
  const existing = DB.getSession();
  if (existing && existing.role === "resident") {
    window.location.replace("index.html?blocked=1");
    return;
  }

  let session = existing && existing.role === "admin" ? existing : null;

  // Post Type Toggle (Scheme vs Development / Announcement)
  const postTypeSelect = document.getElementById("postType");
  const schemeDeptGroup = document.getElementById("schemeDeptGroup");
  const schemeDeptInput = document.getElementById("schemeDept");
  const schemeDeadlineGroup = document.getElementById("schemeDeadlineGroup");
  const schemeDeadlineInput = document.getElementById("schemeDeadline");
  const schemeDetailsLabel = document.getElementById("schemeDetailsLabel");
  const schemeDetailsInput = document.getElementById("schemeDetails");
  const schemeSubmitBtn = document.getElementById("schemeSubmitBtn");

  function syncPostTypeFields() {
    const isScheme = postTypeSelect.value === "scheme";
    schemeDeptGroup.classList.toggle("hidden", !isScheme);
    schemeDeadlineGroup.classList.toggle("hidden", !isScheme);
    schemeDeptInput.required = isScheme;
    schemeDeadlineInput.required = isScheme;
    if (isScheme) {
      schemeDetailsLabel.textContent = "Details and Eligibility";
      schemeDetailsInput.placeholder = "Who can apply, venue, documents...";
      schemeSubmitBtn.textContent = "Publish Scheme";
    } else {
      schemeDetailsLabel.textContent = "Description";
      schemeDetailsInput.placeholder = "Details of the new road, development, or ward announcement...";
      schemeSubmitBtn.textContent = "Publish Announcement";
    }
  }
  postTypeSelect.addEventListener("change", syncPostTypeFields);
  syncPostTypeFields();

  // Resolve Photo Modal Elements & State
  const resolveModal = document.getElementById("resolveModal");
  const resolveModalSub = document.getElementById("resolveModalSub");
  const resolveModalError = document.getElementById("resolveModalError");
  const adminCamPreview = document.getElementById("adminCamPreview");
  const adminPhotoCanvas = document.getElementById("adminPhotoCanvas");
  const adminResolvedPreview = document.getElementById("adminResolvedPreview");
  const adminResolvedFile = document.getElementById("adminResolvedFile");
  const adminStartCamBtn = document.getElementById("adminStartCamBtn");
  const adminCaptureBtn = document.getElementById("adminCaptureBtn");
  const adminUploadFileBtn = document.getElementById("adminUploadFileBtn");
  const adminClearPhotoBtn = document.getElementById("adminClearPhotoBtn");
  const confirmResolveBtn = document.getElementById("confirmResolveBtn");

  let resolvingTicketId = null;
  let resolvedPhotoData = null;
  let adminStream = null;

  function stopAdminCamera() {
    if (adminStream) {
      adminStream.getTracks().forEach((t) => t.stop());
      adminStream = null;
    }
    adminCamPreview.srcObject = null;
    adminCamPreview.classList.add("hidden");
  }

  function resetResolveModal() {
    stopAdminCamera();
    resolvedPhotoData = null;
    adminResolvedPreview.src = "";
    adminResolvedPreview.classList.add("hidden");
    adminResolvedFile.value = "";
    resolveModalError.classList.remove("show");
    adminStartCamBtn.classList.remove("hidden");
    adminUploadFileBtn.classList.remove("hidden");
    adminCaptureBtn.classList.add("hidden");
    adminClearPhotoBtn.classList.add("hidden");
    confirmResolveBtn.disabled = true;
  }

  function openResolveModal(ticketId, label) {
    resolvingTicketId = ticketId;
    resetResolveModal();
    resolveModalSub.textContent = `Compulsory proof photo for: ${label}`;
    resolveModal.classList.remove("hidden");
  }

  function closeResolveModal() {
    resolvingTicketId = null;
    resetResolveModal();
    resolveModal.classList.add("hidden");
  }

  function setResolvedPhoto(dataUrl) {
    resolvedPhotoData = dataUrl;
    adminResolvedPreview.src = dataUrl;
    adminResolvedPreview.classList.remove("hidden");
    stopAdminCamera();
    adminStartCamBtn.classList.add("hidden");
    adminUploadFileBtn.classList.add("hidden");
    adminCaptureBtn.classList.add("hidden");
    adminClearPhotoBtn.classList.remove("hidden");
    confirmResolveBtn.disabled = false;
    resolveModalError.classList.remove("show");
  }

  document.getElementById("closeResolveModalBtn").addEventListener("click", closeResolveModal);
  adminClearPhotoBtn.addEventListener("click", resetResolveModal);

  adminStartCamBtn.addEventListener("click", async () => {
    resolveModalError.classList.remove("show");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      resolveModalError.textContent = "Camera requires HTTPS or localhost. Use Choose Photo instead.";
      resolveModalError.classList.add("show");
      return;
    }
    try {
      adminStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false
      });
      adminCamPreview.srcObject = adminStream;
      adminCamPreview.classList.remove("hidden");
      adminStartCamBtn.classList.add("hidden");
      adminCaptureBtn.classList.remove("hidden");
    } catch (err) {
      resolveModalError.textContent = "Camera access denied. Allow camera or use Choose Photo.";
      resolveModalError.classList.add("show");
    }
  });

  adminCaptureBtn.addEventListener("click", () => {
    if (!adminStream) return;
    const w = Math.min(adminCamPreview.videoWidth || 640, 800);
    const scale = w / (adminCamPreview.videoWidth || 640);
    const h = Math.round((adminCamPreview.videoHeight || 480) * scale);
    adminPhotoCanvas.width = w;
    adminPhotoCanvas.height = h;
    const ctx = adminPhotoCanvas.getContext("2d");
    ctx.drawImage(adminCamPreview, 0, 0, w, h);

    const barH = Math.max(36, Math.floor(h * 0.1));
    ctx.fillStyle = "rgba(24, 24, 27, 0.8)";
    ctx.fillRect(0, h - barH, w, barH);
    ctx.fillStyle = "#ffffff";
    ctx.font = `bold ${Math.max(12, Math.floor(w * 0.024))}px sans-serif`;
    ctx.fillText(`Namma Alert Resolved Proof | ${new Date().toLocaleString("en-IN")}`, 10, h - 12);

    setResolvedPhoto(adminPhotoCanvas.toDataURL("image/jpeg", 0.78));
  });

  adminUploadFileBtn.addEventListener("click", () => adminResolvedFile.click());

  adminResolvedFile.addEventListener("change", () => {
    const file = adminResolvedFile.files && adminResolvedFile.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxW = 800;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        adminPhotoCanvas.width = w;
        adminPhotoCanvas.height = h;
        const ctx = adminPhotoCanvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        setResolvedPhoto(adminPhotoCanvas.toDataURL("image/jpeg", 0.78));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });

  confirmResolveBtn.addEventListener("click", () => {
    if (!resolvingTicketId || !resolvedPhotoData) {
      resolveModalError.textContent = "Please attach a resolved proof photo first.";
      resolveModalError.classList.add("show");
      return;
    }
    try {
      DB.updateTicketStatus(resolvingTicketId, "Resolved", resolvedPhotoData);
      closeResolveModal();
      DB.showToast("Complaint marked Resolved with proof photo and SMS sent.", "success");
      renderDashboard();
    } catch (err) {
      resolveModalError.textContent = err.message;
      resolveModalError.classList.add("show");
    }
  });

  const VIEW_TITLES = {
    dashboardView: "Ward Overview",
    alertsView: "Local Alerts",
    ticketsView: "Resident Complaints",
    schemesView: "Updates & Schemes",
    smsView: "SMS Dispatch Log"
  };

  function showAuth() {
    authScreen.classList.remove("hidden");
    appShell.classList.add("hidden");
  }

  function showApp() {
    authScreen.classList.add("hidden");
    appShell.classList.remove("hidden");
    const areaName = DB.getAreaName(session.areaId);
    document.getElementById("adminHeaderSub").textContent = `${session.name} - ${areaName}`;
    document.getElementById("statAreaName").textContent = areaName;
    renderDashboard();
  }

  function switchView(viewId) {
    document.querySelectorAll(".view-section").forEach((el) => el.classList.remove("active"));
    document.querySelectorAll(".side-nav-btn, .mnav-btn").forEach((b) => b.classList.remove("active"));
    const target = document.getElementById(viewId);
    if (target) target.classList.add("active");
    document.querySelectorAll(`[data-view="${viewId}"]`).forEach((b) => {
      if (b.classList.contains("side-nav-btn") || b.classList.contains("mnav-btn")) {
        b.classList.add("active");
      }
    });
    document.getElementById("topbarTitle").textContent = VIEW_TITLES[viewId] || "Admin Console";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function priorityPill(priority) {
    const p = String(priority || "HIGH").toUpperCase();
    const cls = p === "CRITICAL" ? "pill-critical" : p === "MEDIUM" ? "pill-medium" : "pill-high";
    return `<span class="pill ${cls}"><span class="pill-dot"></span>${DB.escapeHTML(p)}</span>`;
  }

  function renderAlertCard(a) {
    const isActive = a.status === "active";
    const etaPart = a.eta ? `ETA: <strong>${DB.escapeHTML(a.eta)}</strong> | ` : "";
    return `
      <article class="feed-card">
        <div class="feed-card-top">
          <div class="feed-title">${DB.escapeHTML(a.title)}</div>
          <div style="display:flex; gap:5px; flex-wrap:wrap;">
            ${priorityPill(a.priority)}
            <span class="pill ${isActive ? "pill-critical" : "pill-resolved"}">${isActive ? "Active" : "Resolved"}</span>
          </div>
        </div>
        <div class="feed-cat-label">${DB.escapeHTML(a.category)}</div>
        <p class="feed-desc">${DB.escapeHTML(a.description)}</p>
        <div class="feed-footer">
          <span>${etaPart}${DB.escapeHTML(DB.formatTime(a.createdAt))}</span>
          ${
            isActive
              ? `<button class="btn btn-success btn-sm resolve-alert-btn" data-id="${DB.escapeHTML(a.id)}">Mark Done &amp; Send SMS</button>`
              : `<span class="verified-tag">${ICONS.CHECK} SMS Sent</span>`
          }
        </div>
      </article>
    `;
  }

  function renderTicketCard(t) {
    const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(t.lat + "," + t.lng)}`;
    const cls =
      t.status === "Resolved" ? "pill-resolved" : t.status === "In Progress" || t.status === "Under Review" ? "pill-high" : "pill-critical";
    return `
      <article class="feed-card">
        <div class="feed-card-top">
          <div>
            <div class="feed-title">${DB.escapeHTML(t.title || t.category)}</div>
            <div style="font-size:11.5px; color:var(--muted);">${DB.escapeHTML(t.trackingCode || t.id)} | ${DB.escapeHTML(t.residentName)} (+91 ${DB.escapeHTML(t.residentPhone)})</div>
          </div>
          <span class="pill ${cls}"><span class="pill-dot"></span>${DB.escapeHTML(t.status)}</span>
        </div>
        <p class="feed-desc">${DB.escapeHTML(t.description)}</p>
        ${t.exactLocation ? `<div style="font-size:12px; color:var(--muted);">Location: ${DB.escapeHTML(t.exactLocation)}</div>` : ""}
        <div class="photo-stack">
          <div class="photo-block">
            <div class="photo-label">Reported Issue Photo</div>
            <img src="${t.photoDataUrl}" alt="Live verified evidence" class="ticket-photo" />
          </div>
          ${
            t.resolvedPhotoDataUrl
              ? `
          <div class="photo-block resolved-proof">
            <div class="photo-label">Resolved Proof Photo</div>
            <img src="${t.resolvedPhotoDataUrl}" alt="Resolved proof photo" class="ticket-photo" />
          </div>`
              : ""
          }
        </div>
        <div class="feed-footer">
          <a href="${mapUrl}" target="_blank" rel="noopener" style="color:var(--ink); font-weight:700; text-decoration:none; display:inline-flex; align-items:center; gap:4px;">${ICONS.PIN} Open Live GPS Map</a>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${t.status === "Submitted" ? `<button class="btn btn-outline btn-sm ticket-status-btn" data-id="${DB.escapeHTML(t.id)}" data-status="In Progress">In Progress</button>` : ""}
            ${t.status !== "Resolved" ? `<button class="btn btn-success btn-sm open-resolve-modal-btn" data-id="${DB.escapeHTML(t.id)}" data-label="${DB.escapeHTML(t.title || t.category)}">Resolve with Photo</button>` : ""}
            ${t.status === "Resolved" ? `<button class="btn btn-danger-outline btn-sm delete-resolved-ticket-btn" data-id="${DB.escapeHTML(t.id)}">${ICONS.TRASH} Delete</button>` : ""}
          </div>
        </div>
      </article>
    `;
  }

  function renderDashboard() {
    if (!session) return;
    const db = DB.loadDB();
    const areaName = DB.getAreaName(session.areaId);
    const areaAlerts = db.alerts.filter((a) => a.areaId === session.areaId);
    const areaTickets = db.tickets.filter((t) => t.areaId === session.areaId);
    const areaSchemes = db.schemes.filter((s) => s.areaId === session.areaId);
    const areaSms = db.smsLogs.filter((m) => m.areaId === session.areaId);

    document.getElementById("statActiveAlerts").textContent = String(areaAlerts.filter((a) => a.status === "active").length);
    document.getElementById("statOpenTickets").textContent = String(areaTickets.filter((t) => t.status !== "Resolved").length);
    document.getElementById("statSmsCount").textContent = String(areaSms.length);

    document.getElementById("dashAlertsList").innerHTML = areaAlerts.length
      ? areaAlerts.slice(0, 3).map(renderAlertCard).join("")
      : `<div class="empty-state">No alerts yet for ${DB.escapeHTML(areaName)}.</div>`;

    document.getElementById("dashTicketsList").innerHTML = areaTickets.length
      ? areaTickets.slice(0, 2).map(renderTicketCard).join("")
      : `<div class="empty-state">No complaints filed in ${DB.escapeHTML(areaName)} yet.</div>`;

    document.getElementById("adminAlertsList").innerHTML = areaAlerts.length
      ? areaAlerts.map(renderAlertCard).join("")
      : `<div class="empty-state">No alerts published yet.</div>`;

    document.getElementById("adminTicketsList").innerHTML = areaTickets.length
      ? areaTickets.map(renderTicketCard).join("")
      : `<div class="empty-state">No resident complaints yet.</div>`;

    document.getElementById("adminSchemesList").innerHTML = areaSchemes.length
      ? areaSchemes
          .map((s) => {
            const isScheme = s.postType !== "announcement";
            const pillText = isScheme && s.department ? s.department : "Development / Update";
            const pillCls = isScheme ? "pill-medium" : "pill-neutral";
            const validPart =
              isScheme && s.deadline
                ? `<span>Valid until: <strong>${DB.escapeHTML(s.deadline)}</strong></span>`
                : `<span>Announcement</span>`;
            return `
            <article class="feed-card">
              <div class="feed-card-top">
                <div class="feed-title">${DB.escapeHTML(s.title)}</div>
                <span class="pill ${pillCls}">${DB.escapeHTML(pillText)}</span>
              </div>
              <p class="feed-desc">${DB.escapeHTML(s.details)}</p>
              <div class="feed-footer">
                ${validPart}
                <span>${DB.escapeHTML(DB.formatTime(s.createdAt))}</span>
              </div>
            </article>
          `;
          })
          .join("")
      : `<div class="empty-state">No schemes or updates published yet.</div>`;

    document.getElementById("adminSmsLogList").innerHTML = areaSms.length
      ? areaSms
          .map(
            (m) => `
            <article class="feed-card">
              <div class="feed-card-top">
                <div class="feed-title">${DB.escapeHTML(m.recipientName)} (${DB.escapeHTML(m.recipientPhone)})</div>
                <span class="pill pill-resolved">Delivered</span>
              </div>
              <p class="feed-desc">${DB.escapeHTML(m.message)}</p>
              <div class="feed-footer"><span>${DB.escapeHTML(DB.formatTime(m.sentAt))}</span></div>
            </article>
          `
          )
          .join("")
      : `<div class="empty-state">No SMS messages dispatched yet.</div>`;
  }

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const res = DB.loginAdmin(
      document.getElementById("adminUsername").value,
      document.getElementById("adminPassword").value
    );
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

  document.querySelectorAll(".side-nav-btn, .mnav-btn, .quick-nav").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.addEventListener("click", (e) => {
    const resolveBtn = e.target.closest(".resolve-alert-btn");
    if (resolveBtn && session) {
      try {
        const res = DB.resolveAlertAndSendSMS(resolveBtn.dataset.id);
        DB.showToast(`Alert resolved and SMS sent to ${res.sentCount} resident(s).`, "success");
        renderDashboard();
      } catch (err) {
        DB.showToast(err.message, "error");
      }
      return;
    }

    const ticketBtn = e.target.closest(".ticket-status-btn");
    if (ticketBtn && session) {
      try {
        DB.updateTicketStatus(ticketBtn.dataset.id, ticketBtn.dataset.status);
        DB.showToast(`Complaint updated to ${ticketBtn.dataset.status}.`, "success");
        renderDashboard();
      } catch (err) {
        DB.showToast(err.message, "error");
      }
      return;
    }

    const openModalBtn = e.target.closest(".open-resolve-modal-btn");
    if (openModalBtn && session) {
      openResolveModal(openModalBtn.dataset.id, openModalBtn.dataset.label);
      return;
    }

    const deleteBtn = e.target.closest(".delete-resolved-ticket-btn");
    if (deleteBtn && session) {
      if (!confirm("Permanently delete this resolved complaint from the database?")) return;
      try {
        DB.deleteTicketAsAdmin(deleteBtn.dataset.id);
        DB.showToast("Resolved complaint deleted from database.", "info");
        renderDashboard();
      } catch (err) {
        DB.showToast(err.message, "error");
      }
    }
  });

  document.getElementById("pushAlertForm").addEventListener("submit", (e) => {
    e.preventDefault();
    try {
      DB.pushAlert({
        category: document.getElementById("alertCategory").value,
        priority: document.getElementById("alertPriority").value,
        title: document.getElementById("alertTitle").value,
        description: document.getElementById("alertDesc").value,
        eta: document.getElementById("alertEta").value
      });
      e.target.reset();
      DB.showToast("Alert published live to area residents.", "success");
      renderDashboard();
    } catch (err) {
      DB.showToast(err.message, "error");
    }
  });

  document.getElementById("pushSchemeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    try {
      const type = postTypeSelect.value;
      DB.pushScheme({
        postType: type,
        title: document.getElementById("schemeTitle").value,
        department: type === "scheme" ? schemeDeptInput.value : "",
        details: schemeDetailsInput.value,
        deadline: type === "scheme" ? schemeDeadlineInput.value : ""
      });
      e.target.reset();
      postTypeSelect.value = type;
      syncPostTypeFields();
      DB.showToast(type === "scheme" ? "Scheme published to area residents." : "Announcement published to area residents.", "success");
      renderDashboard();
    } catch (err) {
      DB.showToast(err.message, "error");
    }
  });

  function doLogout() {
    DB.clearSession();
    session = null;
    showAuth();
  }

  function doReset() {
    if (confirm("Reset demo alerts, complaints, schemes, and SMS logs?")) {
      DB.resetDB();
      DB.showToast("Demo database reset.", "info");
      renderDashboard();
    }
  }

  document.getElementById("topLogoutBtn").addEventListener("click", doLogout);
  document.getElementById("sideLogoutBtn").addEventListener("click", doLogout);
  document.getElementById("sideResetBtn").addEventListener("click", doReset);
  document.getElementById("mobileResetBtn").addEventListener("click", doReset);

  window.addEventListener("storage", (e) => {
    if (e.key === DB.DB_KEY) renderDashboard();
  });
  window.addEventListener("db:updated", renderDashboard);
  setInterval(renderDashboard, 2500);

  if (session) showApp();
  else showAuth();
})();
