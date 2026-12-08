/* CivicPulse Area Admin Controller */
(function () {
  "use strict";

  // Page 1: Admin Login (admin-login.html)
  const adminLoginForm = document.getElementById("adminLoginForm");
  if (adminLoginForm) {
    const existing = DB.getSession();
    if (existing && existing.role === "admin") {
      window.location.replace("admin.html");
      return;
    }

    const errBox = document.getElementById("adminLoginError");
    adminLoginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("adminUsername").value;
      const password = document.getElementById("adminPassword").value;
      const result = DB.loginAdmin(username, password);
      if (!result.ok) {
        errBox.textContent = result.error;
        errBox.classList.add("show");
        return;
      }
      errBox.classList.remove("show");
      window.location.replace("admin.html");
    });
    return;
  }

  // Page 2: Admin Dashboard (admin.html) - Strict RBAC Guard
  const session = DB.requireAdmin();
  if (!session) return;
  document.body.style.visibility = "visible";

  const areaName = DB.getAreaName(session.areaId);
  document.getElementById("adminHeaderSub").textContent = `${session.name} • Area: ${areaName}`;
  document.getElementById("statAreaName").textContent = areaName;

  const statActiveAlerts = document.getElementById("statActiveAlerts");
  const statOpenTickets = document.getElementById("statOpenTickets");
  const statSmsCount = document.getElementById("statSmsCount");

  const adminAlertsList = document.getElementById("adminAlertsList");
  const adminTicketsList = document.getElementById("adminTicketsList");
  const adminSchemesList = document.getElementById("adminSchemesList");
  const adminSmsLogList = document.getElementById("adminSmsLogList");

  function renderDashboard() {
    const db = DB.loadDB();
    const areaAlerts = db.alerts.filter((a) => a.areaId === session.areaId);
    const areaTickets = db.tickets.filter((t) => t.areaId === session.areaId);
    const areaSchemes = db.schemes.filter((s) => s.areaId === session.areaId);
    const areaSms = db.smsLogs.filter((m) => m.areaId === session.areaId);

    statActiveAlerts.textContent = String(areaAlerts.filter((a) => a.status === "active").length);
    statOpenTickets.textContent = String(areaTickets.filter((t) => t.status !== "Resolved").length);
    statSmsCount.textContent = String(areaSms.length);

    // Alerts
    if (areaAlerts.length === 0) {
      adminAlertsList.innerHTML = `<div class="empty-state">No alerts published for ${DB.escapeHTML(areaName)} yet.</div>`;
    } else {
      adminAlertsList.innerHTML = areaAlerts
        .map((a) => {
          const isActive = a.status === "active";
          return `
            <article class="feed-item">
              <div class="feed-top">
                <div class="feed-title">${DB.escapeHTML(a.title)}</div>
                <div style="display:flex; gap:6px; align-items:center;">
                  <span class="badge badge-info">${DB.escapeHTML(a.category)}</span>
                  <span class="badge ${isActive ? "badge-active" : "badge-resolved"}">${isActive ? "Active" : "Resolved"}</span>
                </div>
              </div>
              <p class="feed-body">${DB.escapeHTML(a.description)}</p>
              <div class="feed-meta" style="justify-content:space-between; align-items:center;">
                <span>ETA: ${DB.escapeHTML(a.eta)} • ${DB.escapeHTML(DB.formatTime(a.createdAt))}</span>
                ${
                  isActive
                    ? `<button class="btn btn-success btn-sm resolve-alert-btn" data-id="${DB.escapeHTML(a.id)}">Mark Done &amp; Send SMS</button>`
                    : `<span style="color:var(--success); font-weight:600;">SMS Dispatched</span>`
                }
              </div>
            </article>
          `;
        })
        .join("");
    }

    // Tickets
    if (areaTickets.length === 0) {
      adminTicketsList.innerHTML = `<div class="empty-state">No resident complaints submitted in ${DB.escapeHTML(areaName)} yet.</div>`;
    } else {
      adminTicketsList.innerHTML = areaTickets
        .map((t) => {
          const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(t.lat + "," + t.lng)}`;
          const badgeClass =
            t.status === "Resolved" ? "badge-resolved" : t.status === "In Progress" ? "badge-warn" : "badge-active";
          return `
            <article class="feed-item">
              <div class="feed-top">
                <div class="feed-title">${DB.escapeHTML(t.category)} — ${DB.escapeHTML(t.residentName)}</div>
                <span class="badge ${badgeClass}">${DB.escapeHTML(t.status)}</span>
              </div>
              <p class="feed-body">${DB.escapeHTML(t.description)}</p>
              <img src="${t.photoDataUrl}" alt="Resident evidence" class="ticket-photo" />
              <div class="feed-meta" style="justify-content:space-between; align-items:center;">
                <div>
                  <span>Phone: +91 ${DB.escapeHTML(t.residentPhone)}</span> •
                  <a href="${mapUrl}" target="_blank" rel="noopener" style="color:var(--primary); font-weight:600;">View Live GPS on Map</a>
                </div>
                <div style="display:flex; gap:6px;">
                  ${
                    t.status === "Open"
                      ? `<button class="btn btn-outline btn-sm ticket-status-btn" data-id="${DB.escapeHTML(t.id)}" data-status="In Progress">Mark In Progress</button>`
                      : ""
                  }
                  ${
                    t.status !== "Resolved"
                      ? `<button class="btn btn-success btn-sm ticket-status-btn" data-id="${DB.escapeHTML(t.id)}" data-status="Resolved">Resolve &amp; SMS</button>`
                      : ""
                  }
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    // Schemes
    if (areaSchemes.length === 0) {
      adminSchemesList.innerHTML = `<div class="empty-state">No schemes published yet.</div>`;
    } else {
      adminSchemesList.innerHTML = areaSchemes
        .map(
          (s) => `
          <article class="feed-item">
            <div class="feed-top">
              <div class="feed-title">${DB.escapeHTML(s.title)}</div>
              <span class="badge badge-info">${DB.escapeHTML(s.department)}</span>
            </div>
            <p class="feed-body">${DB.escapeHTML(s.details)}</p>
            <div class="feed-meta">
              <span>Deadline: ${DB.escapeHTML(s.deadline)}</span>
              <span>Published: ${DB.escapeHTML(DB.formatTime(s.createdAt))}</span>
            </div>
          </article>
        `
        )
        .join("");
    }

    // SMS Audit Log
    if (areaSms.length === 0) {
      adminSmsLogList.innerHTML = `<div class="empty-state">No SMS messages dispatched yet.</div>`;
    } else {
      adminSmsLogList.innerHTML = areaSms
        .map(
          (m) => `
          <article class="feed-item">
            <div class="feed-top">
              <div class="feed-title">To: ${DB.escapeHTML(m.recipientName)} (${DB.escapeHTML(m.recipientPhone)})</div>
              <span class="badge badge-resolved">Delivered</span>
            </div>
            <p class="feed-body">${DB.escapeHTML(m.message)}</p>
            <div class="feed-meta">
              <span>Sent: ${DB.escapeHTML(DB.formatTime(m.sentAt))}</span>
            </div>
          </article>
        `
        )
        .join("");
    }
  }

  // Event Delegation (Safe, no inline onclick handlers)
  adminAlertsList.addEventListener("click", (e) => {
    const btn = e.target.closest(".resolve-alert-btn");
    if (!btn) return;
    try {
      const res = DB.resolveAlertAndSendSMS(btn.dataset.id);
      DB.showToast(`Alert resolved! SMS sent to ${res.sentCount} resident(s) in ${areaName}.`, "success");
      renderDashboard();
    } catch (err) {
      DB.showToast(err.message, "error");
    }
  });

  adminTicketsList.addEventListener("click", (e) => {
    const btn = e.target.closest(".ticket-status-btn");
    if (!btn) return;
    try {
      DB.updateTicketStatus(btn.dataset.id, btn.dataset.status);
      DB.showToast(`Ticket updated to ${btn.dataset.status}.`, "success");
      renderDashboard();
    } catch (err) {
      DB.showToast(err.message, "error");
    }
  });

  // Push Alert Form
  document.getElementById("pushAlertForm").addEventListener("submit", (e) => {
    e.preventDefault();
    try {
      DB.pushAlert({
        category: document.getElementById("alertCategory").value,
        title: document.getElementById("alertTitle").value,
        description: document.getElementById("alertDesc").value,
        eta: document.getElementById("alertEta").value
      });
      e.target.reset();
      DB.showToast(`Alert published to ${areaName} residents!`, "success");
      renderDashboard();
    } catch (err) {
      DB.showToast(err.message, "error");
    }
  });

  // Push Scheme Form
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
      DB.showToast(`Scheme published to ${areaName}!`, "success");
      renderDashboard();
    } catch (err) {
      DB.showToast(err.message, "error");
    }
  });

  // Tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      const target = document.getElementById(btn.dataset.tab);
      if (target) target.classList.add("active");
    });
  });

  // Reset & Logout
  document.getElementById("resetDbBtn").addEventListener("click", () => {
    if (confirm("Reset all demo alerts, tickets, schemes, and SMS logs?")) {
      DB.resetDB();
      DB.showToast("Demo database reset to defaults.", "info");
      renderDashboard();
    }
  });

  document.getElementById("adminLogoutBtn").addEventListener("click", () => {
    DB.clearSession();
    window.location.replace("admin-login.html");
  });

  // Real-time Cross-Tab Sync
  window.addEventListener("storage", (e) => {
    if (e.key === DB.DB_KEY) renderDashboard();
  });
  setInterval(renderDashboard, 2000);

  renderDashboard();
})();
