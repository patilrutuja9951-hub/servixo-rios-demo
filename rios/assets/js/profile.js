/* ==========================================================================
   RIOS — Profile Page · profile.js
   Servixo Intelligence · Version 1.0
   ========================================================================== */

const Profile = {
  _reportMap: {},

  downloadReport(id) {
    const r = this._reportMap[id];
    if (r) RIOS.downloadPDF(r, null, null);
    else RIOS.toast('Report not found', 'error');
  },

  async init() {
    let opps, reports, activityData, notifData;
    try {
      [opps, reports, activityData, notifData] = await Promise.all([
        RIOS.opportunities(),
        RIOS.reports(),
        RIOS.activity(),
        RIOS.notifications()
      ]);
    } catch (e) {}

    this._reportMap = {};
    (reports || []).forEach(r => { this._reportMap[r.id] = r; });

    this.animateMetrics();
    this.renderActivity(activityData || []);
    this.renderSavedOpps(opps || []);
    this.renderSavedReports(reports || []);
    this.renderNotifications(notifData || []);
    this.bindSettingsTabs();
  },

  animateMetrics() {
    const metrics = [
      { id: 'em-reports',  target: 24,    prefix: '',  suffix: '' },
      { id: 'em-opps',     target: 87,    prefix: '',  suffix: '' },
      { id: 'em-signals',  target: 142,   prefix: '',  suffix: '' },
    ];
    metrics.forEach(m => {
      const el = document.getElementById(m.id);
      if (el) RIOS.animateCounter(el, m.target, 1400, m.prefix, m.suffix);
    });
    // Pipeline value already rendered as text — animate as simple fade-in
    const pipelineEl = document.getElementById('em-pipeline');
    if (pipelineEl) {
      pipelineEl.style.opacity = '0';
      pipelineEl.style.transition = 'opacity 0.8s ease 0.6s';
      setTimeout(() => { pipelineEl.style.opacity = '1'; }, 100);
    }
  },

  renderActivity(activities) {
    const el = document.getElementById('activity-feed');
    if (!el) return;

    if (!activities.length) {
      el.innerHTML = `<div style="text-align:center;padding:32px;color:var(--text-muted)">
        <i class="fas fa-history" style="font-size:24px;margin-bottom:8px;display:block;opacity:0.4"></i>
        No recent activity
      </div>`;
      return;
    }

    el.innerHTML = activities.map(a => `
      <div class="activity-feed-item">
        <div class="activity-feed-dot ${a.type}">
          <i class="fas fa-${a.icon}"></i>
        </div>
        <div class="activity-feed-body">
          <div class="activity-feed-text">${a.text}</div>
          <div class="activity-feed-time">
            <i class="fas fa-clock"></i> ${a.time}
          </div>
        </div>
      </div>
    `).join('');
  },

  renderSavedOpps(opps) {
    const el = document.getElementById('saved-opps-list');
    if (!el) return;

    const lsSaved = RIOS.getSavedItems('opportunity');
    const savedIds = lsSaved.length > 0 ? lsSaved : ['OPP-005', 'OPP-001', 'OPP-002', 'OPP-003'];
    const savedOpps = savedIds
      .map(id => opps.find(o => o.id === id))
      .filter(Boolean);

    if (!savedOpps.length) {
      el.innerHTML = `<div style="text-align:center;padding:var(--s8);color:var(--text-muted)">
        <i class="fas fa-bookmark" style="font-size:24px;margin-bottom:8px;display:block;opacity:0.4"></i>
        No saved opportunities yet
      </div>`;
      return;
    }

    el.innerHTML = savedOpps.map(o => `
      <div class="saved-opp-row" onclick="window.location='opportunity-detail.html?id=${o.id}'">
        <span class="saved-opp-score ${RIOS.scoreClass(o.score)}" style="
          background:${o.score>=90?'rgba(34,197,94,0.12)':o.score>=80?'rgba(201,168,76,0.12)':'rgba(59,130,246,0.12)'};
          color:${o.score>=90?'var(--green)':o.score>=80?'var(--gold)':'var(--blue)'};
          border:1px solid ${o.score>=90?'rgba(34,197,94,0.3)':o.score>=80?'var(--border-focus)':'rgba(59,130,246,0.3)'};
        ">${o.score}</span>
        <span class="saved-opp-name">${o.name}</span>
        <span class="saved-opp-pipeline">₹${o.pipelineValue} Cr</span>
        ${RIOS.statusBadge(o.status)}
        <button class="action-icon-btn" data-tooltip="View" style="flex-shrink:0">
          <i class="fas fa-arrow-right"></i>
        </button>
      </div>
    `).join('');
  },

  renderSavedReports(reports) {
    const el = document.getElementById('saved-reports-list');
    if (!el) return;

    const lsSaved = RIOS.getSavedItems('report');
    const saved = lsSaved.length > 0
      ? lsSaved.map(id => reports.find(r => r.id === id)).filter(Boolean)
      : reports.slice(0, 4);

    if (!saved.length) {
      el.innerHTML = `<div style="text-align:center;padding:var(--s8);color:var(--text-muted)">
        <i class="fas fa-file-alt" style="font-size:24px;margin-bottom:8px;display:block;opacity:0.4"></i>
        No saved reports yet
      </div>`;
      return;
    }

    el.innerHTML = saved.map(r => `
      <div class="saved-report-row">
        <div class="saved-report-icon">
          <i class="fas fa-file-${r.type === 'Boardroom Report' ? 'contract' : 'alt'}"></i>
        </div>
        <div class="saved-report-info">
          <div class="saved-report-name">${r.name}</div>
          <div class="saved-report-date">${r.type} · ${RIOS.fmt.dateShort(r.createdDate)}</div>
        </div>
        <div class="saved-report-actions">
          ${RIOS.statusBadge(r.status)}
          <button class="action-icon-btn" data-tooltip="Download PDF"
                  onclick="event.stopPropagation();Profile.downloadReport('${r.id}')">
            <i class="fas fa-download"></i>
          </button>
          <button class="action-icon-btn" data-tooltip="View"
                  onclick="event.stopPropagation();window.location='report-detail.html?id=${r.id}'">
            <i class="fas fa-eye"></i>
          </button>
        </div>
      </div>
    `).join('');
  },

  renderNotifications(notifications) {
    const el = document.getElementById('notif-list');
    if (!el) return;

    if (!notifications.length) {
      el.innerHTML = `<div style="text-align:center;padding:32px;color:var(--text-muted)">
        <i class="fas fa-bell" style="font-size:24px;margin-bottom:8px;display:block;opacity:0.4"></i>
        No notifications
      </div>`;
      return;
    }

    el.innerHTML = notifications.map(n => `
      <div class="notif-item ${n.unread ? 'unread' : ''}"
           onclick="this.classList.remove('unread')">
        <div class="notif-dot-col">
          ${n.unread
            ? '<div class="notif-unread-dot"></div>'
            : '<div class="notif-read-dot"></div>'}
        </div>
        <div class="notif-icon ${n.type}">
          <i class="fas fa-${n.icon}"></i>
        </div>
        <div class="notif-body">
          <div class="notif-text">${n.text}</div>
          <div class="notif-time">${n.time}</div>
        </div>
      </div>
    `).join('');
  },

  bindSettingsTabs() {
    document.querySelectorAll('.settings-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.settings-tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.settings-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const panel = document.getElementById(`panel-${btn.dataset.panel}`);
        if (panel) panel.classList.add('active');
      });
    });
  }
};

function markAllRead() {
  document.querySelectorAll('.notif-item').forEach(el => el.classList.remove('unread'));
  document.querySelectorAll('.notif-unread-dot').forEach(el => {
    el.classList.remove('notif-unread-dot');
    el.classList.add('notif-read-dot');
  });
  const badge = document.querySelector('#notif-list').closest('.profile-card')
    .querySelector('.profile-card-title span');
  if (badge) badge.style.display = 'none';
  RIOS.toast('All notifications marked as read', 'success');
}

document.addEventListener('DOMContentLoaded', () => Profile.init());
