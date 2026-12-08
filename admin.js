/* Namma Alert — Merged Admin Console Controller */
(function () {
  "use strict";

  const authScreen = document.getElementById("adminAuthScreen");
  const appShell = document.getElementById("adminAppShell");
  const loginForm = document.getElementById("adminLoginForm");
  const loginError = document.getElementById("adminLoginError");

  // Strict Resident Block: If logged in as resident, bounce straight back to Resident Portal
  const existing = DB.getSession();
  if (existing && existing.role === "resident") {
    window.location.replace("index.html?blocked=1");
    return;
  }

  let session = existing && existing.role === "admin" ? existing : null;

  const VIEW_TITLES = {
    dashboardView: "City Overview",
    alertsView: "Local Alerts",
    ticketsView: "Resident Complaints",
    schemesView: "Area Schemes",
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
    document.getElementById("adminHeaderSub").textContent = `${session.name} · ${areaName}`;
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

  function priorityBadge(priority) {
    const p = String(priority || "HIGH").toUpperCase();
    const cls = p === "CRITICAL" ? "badge-critical" : p === "MEDIUM" ? "badge-medium" : "badge-high";
    return `<span class="badge ${cls}"><span class="badge-dot"></span>${DB.escapeHTML(p)}</span>`;
  }

  function renderAlertCard(a) {
    const isActive = a.status === "active";
    return `
      <article class="feed-item">
        <div class="feed-top">
          <div class="feed-title">${DB.escapeHTML(a.title)}</div>
          <div style="display:flex; gap:5px; flex-wrap:wrap;">
            ${priorityBadge(a.priority)}
            <span class="badge ${isActive ? "badge-active" : "badge-resolved"}">${isActive ? "Active" : "Resolved"}</span>
          </div>
        </div>
        <div style="font-size:11px; font-weight:700; color:var(--muted); text-transform:uppercase; margin-bottom:4px;">
          ${DB.escapeHTML(a.category)}
        </div>
        <p class="feed-body">${DB.escapeHTML(a.description)}</p>
        <div class="feed-meta">
          <span>ETA: <strong>${DB.escapeHTML(a.eta)}</strong> · ${DB.escapeHTML(DB.formatTime(a.createdAt))}</span>
          ${
            isActive
              ? `<button class="btn btn-success btn-sm resolve-alert-btn" data-id="${DB.escapeHTML(a.id)}">Mark Done &amp; SMS</button>`
              : `<span style="color:var(--success); font-weight:600;">✓ SMS Sent</span>`
          }
        </div>
      </article>
    `;
  }

  function renderTicketCard(t) {
    const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(t.lat + "," + t.lng)}`;
    const cls =
      t.status === "Resolved" ? "badge-resolved" : t.status === "In Progress" || t.status === "Under Review" ? "badge-warn" : "badge-critical";
    return `
      <article class="feed-item">
        <div class="feed-top">
          <div>
            <div class="feed-title">${DB.escapeHTML(t.title || t.category)}</div>
            <div style="font-size:11.5px; color:var(--muted);">${DB.escapeHTML(t.trackingCode || t.id)} · ${DB.escapeHTML(t.residentName)} (+91 ${DB.escapeHTML(t.residentPhone)})</div>
          </div>
          <span class="badge ${cls}"><span class="badge-dot"></span>${DB.escapeHTML(t.status)}</span>
        </div>
        <p class="feed-body">${DB.escapeHTML(t.description)}</p>
        ${t.exactLocation ? `<div style="font-size:12px; color:var(--muted); margin-top:4px;">Location: ${DB.escapeHTML(t.exactLocation)}</div>` : ""}
        <img src="${t.photoDataUrl}" alt="Live verified evidence" class="ticket-photo" />
        <div class="feed-meta">
          <a href="${mapUrl}" target="_blank" rel="noopener" style="color:var(--primary); font-weight:600; text-decoration:none;">📍 Open Live GPS Map</a>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${t.status === "Submitted" ? `<button class="btn btn-outline btn-sm ticket-status-btn" data-id="${DB.escapeHTML(t.id)}" data-status="In Progress">In Progress</button>` : ""}
            ${t.status !== "Resolved" ? `<button class="btn btn-success btn-sm ticket-status-btn" data-id="${DB.escapeHTML(t.id)}" data-status="Resolved">Resolve &amp; SMS</button>` : ""}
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

    // Dashboard previews
    document.getElementById("dashAlertsList").innerHTML = areaAlerts.length
      ? areaAlerts.slice(0, 3).map(renderAlertCard).join("")
      : `<div class="empty-state">No alerts yet for ${DB.escapeHTML(areaName)}.</div>`;

    document.getElementById("dashTicketsList").innerHTML = areaTickets.length
      ? areaTickets.slice(0, 2).map(renderTicketCard).join("")
      : `<div class="empty-state">No complaints filed in ${DB.escapeHTML(areaName)} yet.</div>`;

    // Full Alerts
    document.getElementById("adminAlertsList").innerHTML = areaAlerts.length
      ? areaAlerts.map(renderAlertCard).join("")
      : `<div class="empty-state">No alerts published yet.</div>`;

    // Full Tickets
    document.getElementById("adminTicketsList").innerHTML = areaTickets.length
      ? areaTickets.map(renderTicketCard).join("")
      : `<div class="empty-state">No resident complaints yet.</div>`;

    // Schemes
    document.getElementById("adminSchemesList").innerHTML = areaSchemes.length
      ? areaSchemes
          .map(
            (s) => `
            <article class="feed-item">
              <div class="feed-top">
                <div class="feed-title">${DB.escapeHTML(s.title)}</div>
                <span class="badge badge-info">${DB.escapeHTML(s.department)}</span>
              </div>
              <p class="feed-body">${DB.escapeHTML(s.details)}</p>
              <div class="feed-meta">
                <span>Valid until: <strong>${DB.escapeHTML(s.deadline)}</strong></span>
                <span>${DB.escapeHTML(DB.formatTime(s.createdAt))}</span>
              </div>
            </article>
          `
          )
          .join("")
      : `<div class="empty-state">No schemes published yet.</div>`;

    // SMS Log
    document.getElementById("adminSmsLogList").innerHTML = areaSms.length
      ? areaSms
          .map(
            (m) => `
            <article class="feed-item">
              <div class="feed-top">
                <div class="feed-title">${DB.escapeHTML(m.recipientName)} (${DB.escapeHTML(m.recipientPhone)})</div>
                <span class="badge badge-resolved">Delivered</span>
              </div>
              <p class="feed-body">${DB.escapeHTML(m.message)}</p>
              <div class="feed-meta"><span>${DB.escapeHTML(DB.formatTime(m.sentAt))}</span></div>
            </article>
          `
          )
          .join("")
      : `<div class="empty-state">No SMS messages dispatched yet.</div>`;
  }

  // Login Submit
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

  // Navigation
  document.querySelectorAll(".side-nav-btn, .mnav-btn, .quick-nav").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  // Event Delegation for Resolve Alert & Ticket Status
  document.addEventListener("click", (e) => {
    const resolveBtn = e.target.closest(".resolve-alert-btn");
    if (resolveBtn && session) {
      try {
        const res = DB.resolveAlertAndSendSMS(resolveBtn.dataset.id);
        DB.showToast(`Alert resolved & SMS sent to ${res.sentCount} resident(s)!`, "success");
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
        DB.showToast(`Complaint updated to ${ticketBtn.dataset.status}`, "success");
        renderDashboard();
      } catch (err) {
        DB.showToast(err.message, "error");
      }
    }
  });

  // Push Alert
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
      DB.showToast("Alert published live to area residents!", "success");
      renderDashboard();
    } catch (err) {
      DB.showToast(err.message, "error");
    }
  });

  // Push Scheme
  document.getElementById("pushSchemeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    try {
      DB.pushScheme({
        title: document.getElementById("schemeTitle").value,
        department: document.getElementById("schemeDept").value,
        details: document.getElementById("schemeDetails").value,
        deadline: document.getElementById("schemeDeadline").value
      });
      e.target.reset();
      DB.showToast("Scheme published to area residents!", "success");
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
