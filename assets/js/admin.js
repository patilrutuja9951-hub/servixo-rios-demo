/* ==========================================================================
   RIOS — Admin Panel · admin.js
   ========================================================================== */

const Admin = {
  async init() {
    let users, signals, opps, reports;
    try {
      [users, signals, opps, reports] = await Promise.all([
        RIOS.users(), RIOS.signals(), RIOS.opportunities(), RIOS.reports()
      ]);
    } catch (e) {}

    this.renderSystemStats(users, signals, opps, reports);
    this.renderUsers(users || []);
    this.renderSignalsAdmin(signals || []);
    this.renderOppsAdmin(opps || []);
    this.renderReportsAdmin(reports || []);
    this.bindTabs();
    this.bindRangeInputs();
    this.renderActivity();
  },

  renderSystemStats(users, signals, opps, reports) {
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('admin-users-count',    (users || []).length);
    set('admin-signals-count',  (signals || []).length);
    set('admin-opps-count',     (opps || []).length);
    set('admin-reports-count',  (reports || []).length);
  },

  renderUsers(users) {
    const tbody = document.getElementById('users-table-body');
    if (!tbody) return;

    const accessClass = { 'Super Admin': 'super', 'Admin': 'admin', 'Editor': 'editor', 'Analyst': 'analyst' };

    tbody.innerHTML = users.map(u => `
      <tr>
        <td>
          <div class="user-cell">
            <div class="user-row-avatar">${u.avatar}</div>
            <div>
              <div class="user-name">${u.name}</div>
              <div class="user-email">${u.email}</div>
            </div>
          </div>
        </td>
        <td style="color:var(--text-secondary)">${u.role}</td>
        <td>
          <span class="access-badge ${accessClass[u.accessLevel] || 'analyst'}">${u.accessLevel}</span>
        </td>
        <td>${RIOS.statusBadge(u.status)}</td>
        <td style="font-family:var(--font-mono);font-size:12px;color:var(--text-muted)">${RIOS.fmt.date(u.lastLogin)}</td>
        <td>
          <div class="action-btns">
            <button class="action-icon-btn demo-btn" data-tooltip="Edit" onclick="RIOS.toast('User editing available in full deployment','info')"><i class="fas fa-pen"></i></button>
            <button class="action-icon-btn danger demo-btn" data-tooltip="Disable" onclick="RIOS.toast('User management available in full deployment','info')"><i class="fas fa-ban"></i></button>
          </div>
        </td>
      </tr>`).join('');
  },

  renderSignalsAdmin(signals) {
    const tbody = document.getElementById('signals-admin-body');
    if (!tbody) return;

    tbody.innerHTML = signals.map(s => `
      <tr>
        <td style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted)">${s.id}</td>
        <td style="font-weight:600;color:var(--text-primary);max-width:280px">${s.title}</td>
        <td><span class="tag">${s.category}</span></td>
        <td>${RIOS.severityBadge(s.severity)}</td>
        <td style="font-family:var(--font-mono);font-size:12px;color:var(--gold)">${s.confidence}%</td>
        <td>${RIOS.statusBadge(s.status)}</td>
        <td>
          <div class="action-btns">
            <button class="action-icon-btn demo-btn" data-tooltip="Edit" onclick="RIOS.toast('Signal editing available in full deployment','info')"><i class="fas fa-pen"></i></button>
          </div>
        </td>
      </tr>`).join('');
  },

  renderOppsAdmin(opps) {
    const tbody = document.getElementById('opps-admin-body');
    if (!tbody) return;

    tbody.innerHTML = opps.map(o => `
      <tr>
        <td style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted)">${o.id}</td>
        <td style="font-weight:600;color:var(--text-primary)">${o.name}</td>
        <td><span class="tag">${o.industry}</span></td>
        <td><span class="score-pill ${RIOS.scoreClass(o.score)}">${o.score}</span></td>
        <td style="font-family:var(--font-mono);font-weight:700;color:var(--gold)">₹${o.pipelineValue} Cr</td>
        <td>${RIOS.statusBadge(o.status)}</td>
        <td>
          <div class="action-btns">
            <button class="action-icon-btn" onclick="window.location='opportunity-detail.html?id=${o.id}'" data-tooltip="View"><i class="fas fa-eye"></i></button>
          </div>
        </td>
      </tr>`).join('');
  },

  renderReportsAdmin(reports) {
    const tbody = document.getElementById('reports-admin-body');
    if (!tbody) return;

    tbody.innerHTML = reports.map(r => `
      <tr>
        <td style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted)">${r.id}</td>
        <td style="font-weight:600;color:var(--text-primary);max-width:260px">${r.name}</td>
        <td style="color:var(--text-muted);font-size:12px">${r.type}</td>
        <td style="color:var(--text-secondary)">${r.author}</td>
        <td>${RIOS.statusBadge(r.status)}</td>
        <td style="font-family:var(--font-mono);font-size:12px;color:var(--text-muted)">${RIOS.fmt.date(r.createdDate)}</td>
        <td>
          <div class="action-btns">
            <button class="action-icon-btn" onclick="window.location='report-detail.html?id=${r.id}'" data-tooltip="View"><i class="fas fa-eye"></i></button>
          </div>
        </td>
      </tr>`).join('');
  },

  bindTabs() {
    document.querySelectorAll('.admin-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const panel = tab.dataset.panel;
        document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
        document.getElementById(`panel-${panel}`)?.classList.add('active');
      });
    });
  },

  bindRangeInputs() {
    document.querySelectorAll('input[type="range"]').forEach(range => {
      const display = range.nextElementSibling;
      if (display && display.classList.contains('range-value')) {
        display.textContent = range.value;
        range.addEventListener('input', () => display.textContent = range.value);
      }
    });
  },

  renderActivity() {
    const el = document.getElementById('activity-list');
    if (!el) return;

    const activities = [
      { type: 'report', text: '<strong>Aarav Mehta</strong> generated <strong>Boardroom Intelligence Report — National Data Infrastructure Transformation</strong>', time: '2 hours ago' },
      { type: 'edit',   text: '<strong>Rohan Kulkarni</strong> updated opportunity status: <strong>Smart City Technology Transformation → Pursue</strong>', time: '4 hours ago' },
      { type: 'add',    text: '<strong>Ananya Iyer</strong> added new signal: <strong>Defense Technology Modernization Initiative</strong>', time: '6 hours ago' },
      { type: 'report', text: '<strong>Rohan Kulkarni</strong> generated <strong>Executive Revenue Forecast Report — Cyber Compliance Transformation</strong>', time: '1 day ago' },
      { type: 'login',  text: '<strong>Karan Deshmukh</strong> logged in from <strong>Delhi, India</strong>', time: '1 day ago' },
      { type: 'edit',   text: '<strong>Priya Sharma</strong> updated confidence score for <strong>Renewable Energy Expansion Program → 85%</strong>', time: '2 days ago' },
      { type: 'add',    text: '<strong>Ananya Iyer</strong> added new signal: <strong>SME Growth Financing Scheme</strong>', time: '2 days ago' },
      { type: 'report', text: '<strong>Karan Deshmukh</strong> generated <strong>Strategic Opportunity Analysis — AI Compliance Readiness Program</strong>', time: '3 days ago' },
    ];

    el.innerHTML = activities.map(a => `
      <div class="activity-item">
        <div class="activity-icon ${a.type}">
          <i class="fas fa-${
            a.type === 'report' ? 'file-alt' :
            a.type === 'edit'   ? 'pen' :
            a.type === 'add'    ? 'plus' :
            'sign-in-alt'
          }"></i>
        </div>
        <div class="activity-body">
          <div class="activity-text">${a.text}</div>
          <div class="activity-time">${a.time}</div>
        </div>
      </div>`).join('');
  }
};

document.addEventListener('DOMContentLoaded', () => Admin.init());
