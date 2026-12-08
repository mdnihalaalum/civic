/* TumkurNow - Master Admin Console Controller (All Areas + Analytics) */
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
  let selectedAreaFilter = "ALL";

  const adminAreaFilter = document.getElementById("adminAreaFilter");
  const alertTargetArea = document.getElementById("alertTargetArea");
  const schemeTargetArea = document.getElementById("schemeTargetArea");

  // Post Type Toggle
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

  // Resolve Photo Modal Elements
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
      adminStream.getTracks().forEach((tr) => tr.stop());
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
    resolveModalSub.textContent = `Compulsory AFTER proof photo for: ${label}`;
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
    ctx.fillText(`TumkurNow Resolved Proof | ${new Date().toLocaleString("en-IN")}`, 10, h - 12);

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
    dashboardView: "City Overview",
    alertsView: "Local Alerts",
    ticketsView: "Resident Complaints",
    schemesView: "Updates & Schemes",
    smsView: "SMS Dispatch Log",
    qaView: "Ward Q&A Desk"
  };

  function populateAreaSelectors() {
    const db = DB.loadDB();
    const filterOpts =
      `<option value="ALL">All Areas (5 Wards)</option>` +
      db.areas.map((a) => `<option value="${DB.escapeHTML(a.id)}">${DB.escapeHTML(a.name)}</option>`).join("");
    adminAreaFilter.innerHTML = filterOpts;
    adminAreaFilter.value = selectedAreaFilter;

    const areaOpts = db.areas
      .map((a) => `<option value="${DB.escapeHTML(a.id)}">${DB.escapeHTML(a.name)} (${DB.escapeHTML(a.ward || "")})</option>`)
      .join("");
    alertTargetArea.innerHTML = areaOpts;
    schemeTargetArea.innerHTML = areaOpts;
    if (selectedAreaFilter !== "ALL") {
      alertTargetArea.value = selectedAreaFilter;
      schemeTargetArea.value = selectedAreaFilter;
    }
  }

  adminAreaFilter.addEventListener("change", () => {
    selectedAreaFilter = adminAreaFilter.value;
    if (selectedAreaFilter !== "ALL") {
      alertTargetArea.value = selectedAreaFilter;
      schemeTargetArea.value = selectedAreaFilter;
    }
    renderDashboard();
  });

  function showAuth() {
    authScreen.classList.remove("hidden");
    appShell.classList.add("hidden");
  }

  function showApp() {
    authScreen.classList.add("hidden");
    appShell.classList.remove("hidden");
    populateAreaSelectors();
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

  function renderDonutChart(total, resolved, inProgress, submitted) {
    const el = document.getElementById("statusDonutChart");
    const r = 54;
    const c = 2 * Math.PI * r;
    const safeTotal = total || 1;
    const resLen = (resolved / safeTotal) * c;
    const progLen = (inProgress / safeTotal) * c;
    const subLen = (submitted / safeTotal) * c;

    const ringSvg =
      total === 0
        ? `<circle cx="74" cy="74" r="${r}" fill="none" stroke="#e7e5e0" stroke-width="18" />`
        : `
          <circle cx="74" cy="74" r="${r}" fill="none" stroke="#e7e5e0" stroke-width="18" />
          <circle cx="74" cy="74" r="${r}" fill="none" stroke="#047857" stroke-width="18"
            stroke-dasharray="${resLen} ${c - resLen}" stroke-dashoffset="0" transform="rotate(-90 74 74)" />
          <circle cx="74" cy="74" r="${r}" fill="none" stroke="#d97706" stroke-width="18"
            stroke-dasharray="${progLen} ${c - progLen}" stroke-dashoffset="${-resLen}" transform="rotate(-90 74 74)" />
          <circle cx="74" cy="74" r="${r}" fill="none" stroke="#dc2626" stroke-width="18"
            stroke-dasharray="${subLen} ${c - subLen}" stroke-dashoffset="${-(resLen + progLen)}" transform="rotate(-90 74 74)" />
        `;

    el.innerHTML = `
      <svg class="donut-svg" viewBox="0 0 148 148" aria-label="Complaint status chart">
        ${ringSvg}
        <text x="74" y="70" text-anchor="middle" font-size="24" font-weight="800" fill="#18181b">${total}</text>
        <text x="74" y="88" text-anchor="middle" font-size="11" font-weight="600" fill="#71717a">TOTAL</text>
      </svg>
      <div class="chart-legend">
        <div class="legend-item">
          <span class="legend-left"><span class="legend-swatch" style="background:#047857;"></span>Resolved</span>
          <strong>${resolved}</strong>
        </div>
        <div class="legend-item">
          <span class="legend-left"><span class="legend-swatch" style="background:#d97706;"></span>In Progress</span>
          <strong>${inProgress}</strong>
        </div>
        <div class="legend-item">
          <span class="legend-left"><span class="legend-swatch" style="background:#dc2626;"></span>Pending (New)</span>
          <strong>${submitted}</strong>
        </div>
      </div>
    `;
  }

  function renderAreaAnalytics(db) {
    const rows = db.areas.map((area) => {
      const list = db.tickets.filter((t) => t.areaId === area.id);
      const total = list.length;
      const resolved = list.filter((t) => t.status === "Resolved").length;
      const pending = total - resolved;
      const rate = total > 0 ? Math.round((resolved / total) * 100) : 0;
      return { area, total, resolved, pending, rate };
    });

    // Insights: Most complaints, Least complaints, Leading area (resolution)
    const totalAll = rows.reduce((s, r) => s + r.total, 0);
    if (totalAll === 0) {
      document.getElementById("insightMostArea").textContent = "None yet";
      document.getElementById("insightMostNote").textContent = "0 complaints recorded";
      document.getElementById("insightLeastArea").textContent = "All equal";
      document.getElementById("insightLeastNote").textContent = "0 complaints across wards";
      document.getElementById("insightLeadArea").textContent = "Awaiting data";
      document.getElementById("insightLeadNote").textContent = "Resolve complaints to rank wards";
    } else {
      const sortedByTotalDesc = [...rows].sort((a, b) => b.total - a.total);
      const sortedByTotalAsc = [...rows].sort((a, b) => a.total - b.total);
      const sortedByLead = [...rows].sort((a, b) => b.rate - a.rate || b.resolved - a.resolved);

      const most = sortedByTotalDesc[0];
      const least = sortedByTotalAsc[0];
      const lead = sortedByLead[0];

      document.getElementById("insightMostArea").textContent = most.area.name;
      document.getElementById("insightMostNote").textContent = `${most.total} total (${most.pending} pending)`;

      document.getElementById("insightLeastArea").textContent = least.area.name;
      document.getElementById("insightLeastNote").textContent = `${least.total} total complaint(s)`;

      document.getElementById("insightLeadArea").textContent = lead.area.name;
      document.getElementById("insightLeadNote").textContent = `${lead.rate}% resolved (${lead.resolved}/${lead.total})`;
    }

    // Area Comparison Bar Chart
    const maxCount = Math.max(...rows.map((r) => r.total), 1);
    document.getElementById("areaComparisonChart").innerHTML = rows
      .map((r) => {
        const resPct = (r.resolved / maxCount) * 100;
        const penPct = (r.pending / maxCount) * 100;
        return `
          <div>
            <div class="bar-row-head">
              <span class="bar-area-name">${DB.escapeHTML(r.area.name)}</span>
              <span class="bar-counts">Total: ${r.total} | Resolved: ${r.resolved} | Pending: ${r.pending}</span>
            </div>
            <div class="bar-track">
              <div class="bar-seg-resolved" style="width:${resPct.toFixed(1)}%;"></div>
              <div class="bar-seg-pending" style="width:${penPct.toFixed(1)}%;"></div>
            </div>
          </div>
        `;
      })
      .join("");

    // Summary Table
    document.getElementById("complaintsTableBody").innerHTML = rows
      .map(
        (r) => `
        <tr>
          <td><strong>${DB.escapeHTML(r.area.name)}</strong> <span style="color:var(--muted); font-size:11.5px;">${DB.escapeHTML(r.area.ward || "")}</span></td>
          <td class="num-col">${r.total}</td>
          <td class="num-col" style="color:var(--ok-text); font-weight:700;">${r.resolved}</td>
          <td class="num-col" style="color:var(--high-text); font-weight:700;">${r.pending}</td>
          <td class="num-col">${r.total > 0 ? r.rate + "%" : "-"}</td>
        </tr>
      `
      )
      .join("");

    const sumRes = rows.reduce((s, r) => s + r.resolved, 0);
    const sumPen = rows.reduce((s, r) => s + r.pending, 0);
    const sumRate = totalAll > 0 ? Math.round((sumRes / totalAll) * 100) + "%" : "-";
    document.getElementById("complaintsTableFoot").innerHTML = `
      <tr>
        <td>All Areas Total</td>
        <td class="num-col">${totalAll}</td>
        <td class="num-col">${sumRes}</td>
        <td class="num-col">${sumPen}</td>
        <td class="num-col">${sumRate}</td>
      </tr>
    `;
  }

  function renderAlertCard(a) {
    const isActive = a.status === "active";
    const etaPart = a.eta ? `ETA: <strong>${DB.escapeHTML(a.eta)}</strong> | ` : "";
    return `
      <article class="feed-card">
        <div class="feed-card-top">
          <div class="feed-title">${DB.escapeHTML(a.title)}</div>
          <div style="display:flex; gap:5px; flex-wrap:wrap;">
            <span class="pill pill-neutral">${DB.escapeHTML(DB.getAreaName(a.areaId))}</span>
            ${priorityPill(a.priority)}
            <span class="pill ${isActive ? "pill-critical" : "pill-resolved"}">${isActive ? "Active" : "Resolved"}</span>
            ${Array.isArray(a.affectedBy) && a.affectedBy.length > 0 ? `<span class="pill pill-high">${a.affectedBy.length} Affected</span>` : ""}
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
    const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(DB.safeCoord(t.lat) + "," + DB.safeCoord(t.lng))}`;
    const cls =
      t.status === "Resolved" ? "pill-resolved" : t.status === "In Progress" || t.status === "Under Review" ? "pill-high" : "pill-critical";
    const hasAfter = Boolean(t.resolvedPhotoDataUrl);
    return `
      <article class="feed-card">
        <div class="feed-card-top">
          <div>
            <div class="feed-title">${DB.escapeHTML(t.title || t.category)}</div>
            <div style="font-size:11.5px; color:var(--muted);">${DB.escapeHTML(t.trackingCode || t.id)} | ${DB.escapeHTML(t.residentName)} (+91 ${DB.escapeHTML(t.residentPhone)})</div>
          </div>
          <div style="display:flex; gap:5px; flex-wrap:wrap;">
            <span class="pill pill-neutral">${DB.escapeHTML(DB.getAreaName(t.areaId))}</span>
            <span class="pill ${cls}"><span class="pill-dot"></span>${DB.escapeHTML(t.status)}</span>
          </div>
        </div>
        <p class="feed-desc">${DB.escapeHTML(t.description)}</p>
        ${t.exactLocation ? `<div style="font-size:12px; color:var(--muted);">Location: ${DB.escapeHTML(t.exactLocation)}</div>` : ""}
        <div class="photo-compare ${hasAfter ? "has-after" : ""}">
          <div class="photo-block">
            <div class="photo-label"><span>Before (Reported)</span></div>
            <img src="${DB.sanitizeImageUrl(t.photoDataUrl)}" alt="Before reported evidence" class="ticket-photo" />
          </div>
          ${
            hasAfter
              ? `
          <div class="photo-block resolved-proof">
            <div class="photo-label"><span>After (Resolved)</span></div>
            <img src="${DB.sanitizeImageUrl(t.resolvedPhotoDataUrl)}" alt="After resolved proof" class="ticket-photo" />
          </div>`
              : ""
          }
        </div>
        ${
          t.videoDataUrl && DB.sanitizeVideoUrl(t.videoDataUrl)
            ? `<div class="video-block">
                <div class="photo-label"><span>Live Compressed Video</span></div>
                <video src="${DB.sanitizeVideoUrl(t.videoDataUrl)}" controls playsinline class="ticket-video"></video>
              </div>`
            : ""
        }
        <div class="feed-footer">
          <a href="${mapUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--ink); font-weight:700; text-decoration:none; display:inline-flex; align-items:center; gap:4px;">${ICONS.PIN} Open Live GPS Map</a>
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
    const scopeName = DB.getAreaName(selectedAreaFilter);
    const matchArea = (item) => selectedAreaFilter === "ALL" || item.areaId === selectedAreaFilter;

    document.getElementById("adminHeaderSub").textContent = `${session.name} - Viewing: ${scopeName}`;
    document.getElementById("statScopeSub").textContent = selectedAreaFilter === "ALL" ? "Across all 5 areas" : `In ${scopeName}`;
    document.getElementById("donutScopeBadge").textContent = scopeName;
    document.getElementById("ticketsScopeBadge").textContent = scopeName;

    const areaAlerts = db.alerts.filter(matchArea);
    const areaTickets = db.tickets.filter(matchArea);
    const areaSchemes = db.schemes.filter(matchArea);
    const areaSms = db.smsLogs.filter((m) => matchArea(m) && !m.deletedByAdmin);

    const totalT = areaTickets.length;
    const resolvedT = areaTickets.filter((t) => t.status === "Resolved").length;
    const inProgT = areaTickets.filter((t) => t.status === "In Progress" || t.status === "Under Review").length;
    const submittedT = totalT - resolvedT - inProgT;
    const pendingT = totalT - resolvedT;
    const rate = totalT > 0 ? Math.round((resolvedT / totalT) * 100) : 0;

    document.getElementById("statTotalTickets").textContent = String(totalT);
    document.getElementById("statResolvedTickets").textContent = String(resolvedT);
    document.getElementById("statResolutionRate").textContent = `${rate}% resolution rate`;
    document.getElementById("statPendingTickets").textContent = String(pendingT);
    document.getElementById("statActiveAlerts").textContent = String(areaAlerts.filter((a) => a.status === "active").length);
    document.getElementById("statSmsSub").textContent = `${areaSms.length} SMS dispatched`;

    renderDonutChart(totalT, resolvedT, inProgT, submittedT);
    renderAreaAnalytics(db);

    document.getElementById("dashAlertsList").innerHTML = areaAlerts.length
      ? areaAlerts.slice(0, 5).map(renderAlertCard).join("")
      : `<div class="empty-state">No alerts for ${DB.escapeHTML(scopeName)}.</div>`;

    document.getElementById("dashTicketsList").innerHTML = areaTickets.length
      ? areaTickets.slice(0, 5).map(renderTicketCard).join("")
      : `<div class="empty-state">No complaints filed for ${DB.escapeHTML(scopeName)}.</div>`;

    document.getElementById("adminAlertsList").innerHTML = areaAlerts.length
      ? areaAlerts.map(renderAlertCard).join("")
      : `<div class="empty-state">No alerts published yet.</div>`;

    document.getElementById("adminTicketsList").innerHTML = areaTickets.length
      ? areaTickets.map(renderTicketCard).join("")
      : `<div class="empty-state">No resident complaints for ${DB.escapeHTML(scopeName)}.</div>`;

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
                <div style="display:flex; gap:5px; flex-wrap:wrap;">
                  <span class="pill pill-neutral">${DB.escapeHTML(DB.getAreaName(s.areaId))}</span>
                  <span class="pill ${pillCls}">${DB.escapeHTML(pillText)}</span>
                </div>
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
                <div style="display:flex; gap:5px;">
                  <span class="pill pill-neutral">${DB.escapeHTML(DB.getAreaName(m.areaId))}</span>
                  <span class="pill pill-resolved">Delivered</span>
                </div>
              </div>
              <p class="feed-desc">${DB.escapeHTML(m.message)}</p>
              <div class="feed-footer">
                <span>${DB.escapeHTML(DB.formatTime(m.sentAt))}</span>
                <button type="button" class="btn btn-danger-outline btn-sm delete-admin-sms-btn" data-id="${DB.escapeHTML(m.id)}">${ICONS.TRASH} Delete</button>
              </div>
            </article>
          `
          )
          .join("")
      : `<div class="empty-state">No SMS messages dispatched yet.</div>`;

    // Ward Q&A Desk
    const qaBadge = document.getElementById("qaScopeBadge");
    if (qaBadge) qaBadge.textContent = scopeName;
    const areaQa = (Array.isArray(db.questions) ? db.questions : []).filter(matchArea);
    const qaListEl = document.getElementById("adminQaList");
    if (qaListEl) {
      qaListEl.innerHTML = areaQa.length
        ? areaQa
            .map(
              (q) => `
            <article class="feed-card">
              <div class="feed-card-top">
                <div>
                  <div class="feed-title">${DB.escapeHTML(q.question)}</div>
                  <div style="font-size:11.5px; color:var(--muted);">${DB.escapeHTML(q.residentName)} | Needed by: ${DB.escapeHTML(DB.formatTime(q.neededBy))}</div>
                </div>
                <div style="display:flex; gap:5px; flex-wrap:wrap;">
                  <span class="pill pill-neutral">${DB.escapeHTML(DB.getAreaName(q.areaId))}</span>
                  <span class="pill ${q.status === "Answered" ? "pill-resolved" : "pill-high"}">${DB.escapeHTML(q.status)}</span>
                </div>
              </div>
              ${
                q.answer
                  ? `<div class="qa-answer-box">
                      <div class="qa-answer-label">Answered ${q.isPublicFaq ? "(Shared to Ward FAQ)" : "(Private Reply)"}</div>
                      ${DB.escapeHTML(q.answer)}
                    </div>`
                  : `<form class="admin-qa-form" data-id="${DB.escapeHTML(q.id)}">
                      <textarea class="qa-reply-input" placeholder="Type official reply (e.g., bus number, timings)..." required style="min-height:66px;"></textarea>
                      <label class="checkbox-row">
                        <input type="checkbox" class="qa-faq-check" checked />
                        <span>Share Answer to Ward Public FAQ</span>
                      </label>
                      <button type="submit" class="btn btn-dark btn-sm">Send Answer</button>
                    </form>`
              }
              <div class="feed-footer">
                <span>Asked: ${DB.escapeHTML(DB.formatTime(q.createdAt))}</span>
                <button type="button" class="btn btn-danger-outline btn-sm delete-admin-qa-btn" data-id="${DB.escapeHTML(q.id)}">${ICONS.TRASH} Delete</button>
              </div>
            </article>
          `
            )
            .join("")
        : `<div class="empty-state">No resident questions for ${DB.escapeHTML(scopeName)} yet.</div>`;
    }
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
      return;
    }

    const deleteSmsBtn = e.target.closest(".delete-admin-sms-btn");
    if (deleteSmsBtn && session) {
      try {
        DB.deleteSmsAsAdmin(deleteSmsBtn.dataset.id);
        DB.showToast("SMS deleted from Admin log.", "info");
        renderDashboard();
      } catch (err) {
        DB.showToast(err.message, "error");
      }
    }

    const deleteQaBtn = e.target.closest(".delete-admin-qa-btn");
    if (deleteQaBtn && session) {
      try {
        DB.deleteQuestion(deleteQaBtn.dataset.id);
        DB.showToast("Question deleted.", "info");
        renderDashboard();
      } catch (err) {
        DB.showToast(err.message, "error");
      }
    }
  });

  document.getElementById("pushAlertForm").addEventListener("submit", (e) => {
    e.preventDefault();
    try {
      const targetArea = alertTargetArea.value;
      DB.pushAlert({
        areaId: targetArea,
        category: document.getElementById("alertCategory").value,
        priority: document.getElementById("alertPriority").value,
        title: document.getElementById("alertTitle").value,
        description: document.getElementById("alertDesc").value,
        eta: document.getElementById("alertEta").value
      });
      e.target.reset();
      alertTargetArea.value = targetArea;
      DB.showToast(`Alert published to ${DB.getAreaName(targetArea)}.`, "success");
      renderDashboard();
    } catch (err) {
      DB.showToast(err.message, "error");
    }
  });

  document.getElementById("pushSchemeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    try {
      const type = postTypeSelect.value;
      const targetArea = schemeTargetArea.value;
      DB.pushScheme({
        areaId: targetArea,
        postType: type,
        title: document.getElementById("schemeTitle").value,
        department: type === "scheme" ? schemeDeptInput.value : "",
        details: schemeDetailsInput.value,
        deadline: type === "scheme" ? schemeDeadlineInput.value : ""
      });
      e.target.reset();
      postTypeSelect.value = type;
      schemeTargetArea.value = targetArea;
      syncPostTypeFields();
      DB.showToast(
        `${type === "scheme" ? "Scheme" : "Announcement"} published to ${DB.getAreaName(targetArea)}.`,
        "success"
      );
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
  setInterval(() => {
    const activeEl = document.activeElement;
    if (activeEl && activeEl.closest && activeEl.closest(".admin-qa-form")) return;
    renderDashboard();
  }, 2500);

  document.addEventListener("submit", (e) => {
    const qaForm = e.target.closest(".admin-qa-form");
    if (!qaForm || !session) return;
    e.preventDefault();
    const answerText = qaForm.querySelector(".qa-reply-input").value;
    const shareToFaq = qaForm.querySelector(".qa-faq-check").checked;
    try {
      DB.answerQuestion(qaForm.dataset.id, answerText, shareToFaq);
      DB.showToast(shareToFaq ? "Answer sent & published to Ward FAQ." : "Answer sent to resident.", "success");
      renderDashboard();
    } catch (err) {
      DB.showToast(err.message, "error");
    }
  });

  if (session) showApp();
  else showAuth();
})();
