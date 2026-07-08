/* ==========================================================================
   RIOS — Shared App Utilities · app.js
   Servixo Intelligence · Version 1.1
   ========================================================================== */

const RIOS = {
  /* ─── Data Cache ─────────────────────────────────────── */
  _cache: {},

  /* ─── Fallback Datasets ──────────────────────────────── */
  _fallback: {
    signals: [
      { id: 'SIG-001', title: 'National Data Modernization Initiative', category: 'DATA', severity: 'High', confidence: 94, evidenceTier: 'Tier 1', industry: 'Government', jurisdiction: 'India - National', source: 'MeitY National Data Policy 2025', status: 'Active', publicationDate: '2025-07-08', deadline: '2027-03-31', summary: 'Mandatory data infrastructure modernisation across all 36 central ministries and state departments by Q1 2027.', generatedOpportunity: 'OPP-001', compulsion: 'Mandatory', subclass: 'DATA.PLATFORM', spendRelevance: 0.92 },
      { id: 'SIG-002', title: 'AI Governance Compliance Framework', category: 'AI', severity: 'High', confidence: 92, evidenceTier: 'Tier 1', industry: 'Enterprise', jurisdiction: 'India - National', source: 'NITI Aayog AI Governance Framework v2.0', status: 'Active', publicationDate: '2025-06-22', deadline: '2027-01-31', summary: 'Enterprises deploying AI systems must establish AI Ethics Boards, conduct quarterly algorithmic audits, and submit compliance attestations to NITI Aayog.', generatedOpportunity: 'OPP-002', compulsion: 'Mandatory', subclass: 'AI.GOVERNANCE', spendRelevance: 0.88 },
      { id: 'SIG-005', title: 'Cyber Security Compliance Mandate', category: 'CYBER', severity: 'Critical', confidence: 96, evidenceTier: 'Tier 1', industry: 'BFSI', jurisdiction: 'India - RBI / CERT-In', source: 'RBI Circular RBI/2025/112 & CERT-In Directive CI-25-088', status: 'Active', publicationDate: '2025-06-01', deadline: '2026-10-31', summary: 'Joint RBI-CERT-In mandate requires all BFSI institutions to achieve ISO 27001 certification and establish 24/7 SOCs by October 2026.', generatedOpportunity: 'OPP-005', compulsion: 'Mandatory', subclass: 'CYBER.RESILIENCE', spendRelevance: 0.96 }
    ],
    opportunities: [
      { id: 'OPP-001', name: 'National Data Infrastructure Transformation', industry: 'Government', region: 'Pan-India', score: 94, revenuePotentialScore: 96, marketUrgencyScore: 88, strategicAlignmentScore: 93, evidenceStrengthScore: 95, probabilityScore: 92, confidence: 95, pipelineValue: '38.9', pipelineUnit: 'Cr', pipelineType: 'Sourced', signalClass: 'DATA', geo: 'India', revenueWindow: 'Q3 2026', status: 'Pursue', signalId: 'SIG-001', summary: 'Mandatory data governance advisory opportunity across 36 ministries.', impactArea: 'Data Infrastructure', marketSize: '₹52,000 Cr', estimatedSpend: '₹38,900 Cr', forecastWindow: 'Q1 2026 - Q4 2027', recommendedAsset: { name: 'Government Digital Transformation Model', category: 'SaaS Financial Model', price: '₹39,999', description: 'End-to-end financial and operational model for government digital transformation projects.' }, executiveActions: ['Engage Secretary-level officials in top 10 ministries', 'Position as standard reference in MeitY guidelines'], riskFactors: ['Government procurement cycles extend 12-24 months', 'Large IT vendors have incumbent relationships'], priorityLevel: 'Tier 1 - Immediate Action' },
      { id: 'OPP-005', name: 'Cyber Compliance Transformation', industry: 'BFSI', region: 'Pan-India', score: 96, revenuePotentialScore: 98, marketUrgencyScore: 99, strategicAlignmentScore: 95, evidenceStrengthScore: 97, probabilityScore: 94, confidence: 97, pipelineValue: '44.3', pipelineUnit: 'Cr', pipelineType: 'Sourced', signalClass: 'CYBER', geo: 'India', revenueWindow: 'Q4 2026', status: 'Pursue', signalId: 'SIG-005', summary: 'Highest-urgency advisory opportunity: joint RBI-CERT-In mandate with banking licence suspension for non-compliance.', impactArea: 'Cyber Risk Advisory', marketSize: '₹14,000 Cr', estimatedSpend: '₹44,300 Cr', forecastWindow: 'Q3 2026 - Q2 2027', recommendedAsset: { name: 'Cyber Risk Advisory Sprint', category: 'Boardroom Advisory Sprint', price: '₹1,99,999', description: 'Intensive 8-week cyber compliance transformation engagement for BFSI institutions.' }, executiveActions: ['Immediate outreach to CISOs of all NBFCs', 'Deploy RBI compliance readiness scorecard'], riskFactors: ['Q4 2026 deadline is immovable', 'Big 4 firms competing aggressively'], priorityLevel: 'Tier 1 - URGENT (Q4 2026 Deadline)' }
    ],
    reports: [
      { id: 'REP-001', name: 'Boardroom Intelligence Report', type: 'Boardroom Report', opportunityId: 'OPP-001', opportunityName: 'National Data Infrastructure Transformation', industry: 'Government', createdDate: '2026-06-10', status: 'Published', author: 'Aarav Mehta', authorRole: 'Chief Intelligence Officer', confidenceLevel: 95, pipelineValue: '38.9 Cr', executiveSummary: 'The National Data Modernization Initiative represents a ₹38.9 Cr Tier 1 opportunity for Servixo Intelligence.', keyFindings: ['₹52,000 Cr government allocation confirmed', '36 central ministries in mandatory compliance scope'], sections: { signalOverview: 'MeitY mandate creates immediate advisory demand across 64 government entities.', recommendations: 'Immediate outreach to Ministry Secretaries via intelligence briefings.' } }
    ],
    services: [
      { id: 'SVC-001', name: 'Government Digital Transformation Model', category: 'SaaS Financial Model', industry: 'Government', price: '₹39,999', description: 'End-to-end financial model for government digital transformation.', outcomes: ['Ministry-level cloud migration cost projections', 'Data governance ROI quantification'], engagementType: 'Self-serve + Advisory', deliveryTimeline: 'Immediate download + 2-week onboarding', targetBuyer: 'Government secretaries, ministry advisory teams', linkedOpportunity: 'OPP-001' },
      { id: 'SVC-005', name: 'Cyber Risk Advisory Sprint', category: 'Boardroom Advisory Sprint', industry: 'BFSI', price: '₹1,99,999', description: 'Intensive 8-week cyber compliance transformation engagement for BFSI institutions.', outcomes: ['RBI/CERT-In compliance gap analysis', 'SOC design blueprint', 'ISO 27001 roadmap', 'Board cyber risk deck'], engagementType: 'Advisory Sprint (8 weeks)', deliveryTimeline: '8-week intensive engagement', targetBuyer: 'CISOs, CROs, Board Risk Committees', linkedOpportunity: 'OPP-005' }
    ],
    users: [
      { id: 'USR-001', name: 'Aarav Mehta', email: 'aarav.mehta@servixo.in', role: 'Chief Intelligence Officer', accessLevel: 'Super Admin', status: 'Active', avatar: 'AM', location: 'Mumbai', lastLogin: '2026-07-07' }
    ],
    notifications: [
      { id: 'NOTIF-001', type: 'signal', icon: 'satellite-dish', title: 'Critical Signal Detected', text: 'Cyber Security Compliance Mandate confidence elevated to 99% — RBI deadline confirmed', time: '35 min ago', unread: true, linkType: 'opportunity', linkId: 'OPP-005' },
      { id: 'NOTIF-002', type: 'opp', icon: 'crosshairs', title: 'Opportunity Score Updated', text: 'Cyber Compliance Transformation score increased to 96 — Tier 1 Immediate Action', time: '1 hour ago', unread: true, linkType: 'opportunity', linkId: 'OPP-005' },
      { id: 'NOTIF-003', type: 'report', icon: 'file-alt', title: 'Report Ready for Review', text: 'Boardroom Intelligence Report for National Data Infrastructure Transformation is ready', time: '2 hours ago', unread: true, linkType: 'report', linkId: 'REP-001' }
    ],
    activity: [
      { id: 'ACT-001', type: 'report', icon: 'file-alt', user: 'Aarav Mehta', text: 'Generated <strong>Boardroom Intelligence Report</strong> for National Data Infrastructure Transformation', time: 'Today, 09:15 AM' },
      { id: 'ACT-002', type: 'view', icon: 'eye', user: 'Aarav Mehta', text: 'Reviewed opportunity — <strong>Cyber Compliance Transformation</strong> (Score: 96)', time: 'Today, 10:42 AM' }
    ],
    relationships: {
      signalToOpportunity: { 'SIG-001': 'OPP-001', 'SIG-002': 'OPP-002', 'SIG-003': 'OPP-003', 'SIG-004': 'OPP-004', 'SIG-005': 'OPP-005', 'SIG-006': 'OPP-006', 'SIG-007': 'OPP-007', 'SIG-009': 'OPP-008' },
      opportunityToReport: { 'OPP-001': 'REP-001', 'OPP-002': 'REP-004', 'OPP-003': 'REP-003', 'OPP-005': 'REP-002', 'OPP-006': 'REP-005', 'OPP-008': 'REP-006' },
      opportunityToService: { 'OPP-001': 'SVC-001', 'OPP-002': 'SVC-002', 'OPP-003': 'SVC-003', 'OPP-004': 'SVC-004', 'OPP-005': 'SVC-005', 'OPP-006': 'SVC-006', 'OPP-007': 'SVC-007', 'OPP-008': 'SVC-008' },
      relatedOpportunities: { 'OPP-001': ['OPP-008', 'OPP-002'], 'OPP-002': ['OPP-001', 'OPP-005'], 'OPP-003': ['OPP-004', 'OPP-001'], 'OPP-004': ['OPP-003', 'OPP-001'], 'OPP-005': ['OPP-002', 'OPP-001'], 'OPP-006': ['OPP-007', 'OPP-001'], 'OPP-007': ['OPP-006', 'OPP-001'], 'OPP-008': ['OPP-001', 'OPP-002'] }
    }
  },

  /* ─── JSON Loader ────────────────────────────────────── */
  async loadJSON(path, fallbackKey) {
    if (this._cache[path]) return this._cache[path];
    try {
      const res = await fetch(path);
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${path}`);
      const data = await res.json();
      this._cache[path] = data;
      return data;
    } catch (e) {
      if (fallbackKey && this._fallback[fallbackKey]) {
        return this._fallback[fallbackKey];
      }
      return null;
    }
  },

  /* ─── Dataset Accessors ──────────────────────────────── */
  async signals()      { return this.loadJSON('data/signals.json',      'signals'); },
  async reports() {
    const fromJSON = await this.loadJSON('data/reports.json', 'reports') || [];
    const generated = JSON.parse(localStorage.getItem('rios_generated_reports') || '[]');
    const existingIds = new Set(fromJSON.map(r => r.id));
    return [...fromJSON, ...generated.filter(r => !existingIds.has(r.id))];
  },
  async opportunities(){ return this.loadJSON('data/opportunities.json','opportunities'); },
  async users()        { return this.loadJSON('data/users.json',        'users'); },
  async services()     { return this.loadJSON('data/services.json',     'services'); },
  async notifications(){ return this.loadJSON('data/notifications.json','notifications'); },
  async activity()     { return this.loadJSON('data/activity.json',     'activity'); },
  async relationships(){ return this.loadJSON('data/relationships.json','relationships'); },

  /* ─── Startup Validation ─────────────────────────────── */
  async validateDatasets() {
    const required = [
      { key: 'signals',       path: 'data/signals.json' },
      { key: 'opportunities', path: 'data/opportunities.json' },
      { key: 'reports',       path: 'data/reports.json' },
      { key: 'services',      path: 'data/services.json' },
      { key: 'users',         path: 'data/users.json' },
    ];
    const results = await Promise.all(required.map(async ({ key, path }) => {
      try {
        const res = await fetch(path, { method: 'HEAD' });
        return { key, path, ok: res.ok };
      } catch {
        return { key, path, ok: false };
      }
    }));
    return results;
  },

  /* ─── Formatters ─────────────────────────────────────── */
  fmt: {
    currency(val, unit = 'Cr') { return `₹${val} ${unit}`; },
    date(iso) {
      if (!iso) return '—';
      const d = new Date(iso);
      return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    },
    dateShort(iso) {
      if (!iso) return '—';
      const d = new Date(iso);
      return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
    },
    confidence(n) { return `${n}%`; },
    score(n) { return n; },
  },

  /* ─── HTML Escape ───────────────────────────────────── */
  _esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  /* ─── Badge Helpers ──────────────────────────────────── */
  severityBadge(sev) {
    const cls = { Critical: 'critical', High: 'high', Medium: 'medium', Low: 'low' };
    return `<span class="badge badge-${cls[sev] || 'muted'}">${sev}</span>`;
  },

  statusBadge(status) {
    const map = {
      'Pursue':        'pursue',
      'High Priority': 'high-priority',
      'Monitor':       'monitor',
      'Ignore':        'archive',
      'Archive':       'archive',
      'Active':        'low',
      'Draft':         'muted',
      'Published':     'low'
    };
    return `<span class="badge badge-${map[status] || 'muted'}">${status}</span>`;
  },

  tierBadge(tier) {
    const map = { 'Tier 1': 'tier-1', 'Tier 2': 'tier-2', 'Tier 3': 'tier-3' };
    return `<span class="badge ${map[tier] || 'tier-3'}">${tier}</span>`;
  },

  reportTypeBadge(type) {
    const map   = { 'Boardroom Report': 'boardroom', 'Analyst Report': 'analyst', 'Consultant Report': 'consultant', 'Scout Report': 'scout' };
    const icons = { 'Boardroom Report': 'chess-king', 'Analyst Report': 'chart-bar', 'Consultant Report': 'briefcase', 'Scout Report': 'binoculars' };
    const cls  = map[type]   || 'scout';
    const icon = icons[type] || 'file';
    return `<span class="report-type-badge ${cls}"><i class="fas fa-${icon}"></i>${type}</span>`;
  },

  scoreClass(score) {
    if (score >= 90) return 'score-90';
    if (score >= 80) return 'score-80';
    if (score >= 70) return 'score-70';
    return 'score-60';
  },

  /* ─── Score Gauge SVG ────────────────────────────────── */
  scoreGaugeSVG(score, size = 160, label = 'Overall Score') {
    const r    = (size / 2) - 10;
    const circ = 2 * Math.PI * r;
    const dash = (score / 100) * circ;
    return `
      <div class="score-gauge" style="width:${size}px;height:${size}px;">
        <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
          <defs>
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stop-color="#9b7822"/>
              <stop offset="50%"  stop-color="#c9a84c"/>
              <stop offset="100%" stop-color="#e8cb6a"/>
            </linearGradient>
          </defs>
          <circle class="gauge-track" cx="${size/2}" cy="${size/2}" r="${r}"/>
          <circle class="gauge-fill"
            cx="${size/2}" cy="${size/2}" r="${r}"
            stroke-dasharray="${dash} ${circ}"
            stroke-dashoffset="0"/>
        </svg>
        <div class="gauge-value">
          <span class="gauge-number">${score}</span>
          <span class="gauge-label">${label}</span>
        </div>
      </div>`;
  },

  miniGaugeSVG(score, label) {
    const size = 90, r = 35;
    const circ = 2 * Math.PI * r;
    const dash = (score / 100) * circ;
    return `
      <div class="score-gauge gauge-mini" style="width:${size}px;height:${size}px;">
        <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
          <defs>
            <linearGradient id="goldGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#9b7822"/>
              <stop offset="100%" stop-color="#e8cb6a"/>
            </linearGradient>
          </defs>
          <circle class="gauge-track" cx="${size/2}" cy="${size/2}" r="${r}"/>
          <circle class="gauge-fill"
            cx="${size/2}" cy="${size/2}" r="${r}"
            stroke="url(#goldGradient2)"
            stroke-dasharray="${dash} ${circ}"
            stroke-dashoffset="0"/>
        </svg>
        <div class="gauge-value">
          <span class="gauge-number">${score}</span>
          ${label ? `<span class="gauge-label" style="font-size:8px">${label}</span>` : ''}
        </div>
      </div>`;
  },

  /* ─── Counter Animation ──────────────────────────────── */
  animateCounter(el, target, duration = 1200, prefix = '', suffix = '') {
    if (!el) return;
    const isFloat = String(target).includes('.');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = prefix + (isFloat ? target.toFixed(1) : target) + suffix;
      return;
    }
    const start = performance.now();
    const step  = (now) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease     = 1 - Math.pow(1 - progress, 3);
      const current  = isFloat ? (target * ease).toFixed(1) : Math.floor(target * ease);
      el.textContent = prefix + current + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  },

  /* ─── Toast ──────────────────────────────────────────── */
  toast(message, type = 'info', duration = 3000) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const icons = { success: 'check-circle', error: 'times-circle', info: 'info-circle' };
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.innerHTML = `<i class="fas fa-${icons[type] || 'info-circle'} toast-icon"></i><span class="toast-text">${message}</span>`;
    container.appendChild(t);
    setTimeout(() => {
      t.style.opacity = '0';
      t.style.transform = 'translateX(100%)';
      t.style.transition = 'all 0.3s ease';
      setTimeout(() => t.remove(), 300);
    }, duration);
  },

  /* ─── URL Params ─────────────────────────────────────── */
  getParam(key) {
    return new URLSearchParams(window.location.search).get(key);
  },

  /* ─── Pipeline Type Tag ─────────────────────────────── */
  pipelineTypeTag(type) {
    if (!type) return '';
    const cls  = type === 'Sourced' ? 'pipeline-tag-sourced' : 'pipeline-tag-estimate';
    const icon = type === 'Sourced' ? 'check-circle' : 'dot-circle';
    return `<span class="pipeline-type-tag ${cls}"><i class="fas fa-${icon}"></i>${type.toUpperCase()}</span>`;
  },

  /* ─── Sidebar Value Chain ────────────────────────────── */
  async initChain() {
    const [sigs, opps] = await Promise.all([this.signals(), this.opportunities()]);
    if (!sigs || !opps) return;
    const pipeline = opps.reduce((s, o) => s + parseFloat(o.pipelineValue), 0);
    const set = (key, val) => {
      document.querySelectorAll(`[data-chain="${key}"]`).forEach(el => el.textContent = val);
    };
    set('sig',  sigs.length);
    set('opp',  opps.length);
    set('pipe', `₹${pipeline.toFixed(0)}Cr`);
  },

  /* ─── Active Nav ─────────────────────────────────────── */
  setActiveNav() {
    const path = window.location.pathname.split('/').pop() || 'dashboard.html';
    document.querySelectorAll('.nav-item').forEach(a => {
      a.classList.remove('active');
      const href = a.getAttribute('href') || '';
      if (href.includes(path)) a.classList.add('active');
    });
  },

  /* ─── Sidebar Toggle ────────────────────────────────── */
  initSidebar() {
    const toggle  = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    if (toggle && sidebar) {
      toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
    }
    this.setActiveNav();
  },

  /* ─── Chart.js Defaults ──────────────────────────────── */
  chartDefaults() {
    if (typeof Chart === 'undefined') return;
    Chart.defaults.color                                    = '#7d95b0';
    Chart.defaults.borderColor                              = '#182540';
    Chart.defaults.font.family                              = "'Inter', sans-serif";
    Chart.defaults.font.size                                = 12;
    Chart.defaults.plugins.legend.labels.boxWidth          = 10;
    Chart.defaults.plugins.legend.labels.boxHeight         = 10;
    Chart.defaults.plugins.legend.labels.borderRadius      = 2;
    Chart.defaults.plugins.legend.labels.useBorderRadius   = true;
    Chart.defaults.plugins.tooltip.backgroundColor         = '#132030';
    Chart.defaults.plugins.tooltip.borderColor             = '#253a58';
    Chart.defaults.plugins.tooltip.borderWidth             = 1;
    Chart.defaults.plugins.tooltip.padding                 = 10;
    Chart.defaults.plugins.tooltip.titleColor              = '#dde6f0';
    Chart.defaults.plugins.tooltip.bodyColor               = '#7d95b0';
  },

  /* ─── Notification Badge ─────────────────────────────── */
  async initNotifBadge() {
    try {
      const notifs = await this.notifications();
      const unread = (notifs || []).filter(n => n.unread).length;
      document.querySelectorAll('.topbar-btn-badge').forEach(badge => {
        badge.textContent = unread;
        badge.style.display = unread > 0 ? '' : 'none';
      });
    } catch (e) {}
  },

  /* ─── Notification Panel ─────────────────────────────── */
  async openNotifPanel() {
    let panel = document.getElementById('rios-notif-panel');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'rios-notif-panel';
      panel.className = 'notif-panel';
      panel.innerHTML = `
        <div class="notif-panel-backdrop" onclick="RIOS.closeNotifPanel()"></div>
        <div class="notif-panel-dropdown">
          <div class="notif-panel-header">
            <div class="notif-panel-title"><i class="fas fa-bell"></i> Notifications</div>
            <button class="notif-panel-close" onclick="RIOS.closeNotifPanel()"><i class="fas fa-times"></i></button>
          </div>
          <div id="rios-notif-list" class="notif-panel-list">
            <div style="text-align:center;padding:32px;color:var(--text-muted)">
              <i class="fas fa-spinner fa-spin"></i> Loading…
            </div>
          </div>
          <div class="notif-panel-footer">
            <a href="profile.html" onclick="RIOS.closeNotifPanel()" style="color:var(--gold);font-size:12px;text-decoration:none">
              View all activity <i class="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>`;
      document.body.appendChild(panel);
    }

    panel.classList.add('open');

    const listEl = document.getElementById('rios-notif-list');
    const notifs = await this.notifications();

    if (!notifs || !notifs.length) {
      listEl.innerHTML = '<div style="text-align:center;padding:32px;color:var(--text-muted)">No notifications</div>';
      return;
    }

    const typeColors = { signal: '#c9a84c', opp: '#4cb8c4', report: '#7c6bdc', forecast: '#4ca84c', priority: '#e8734a' };
    const href = (n) => {
      if (n.linkType === 'opportunity') return `opportunity-detail.html?id=${n.linkId}`;
      if (n.linkType === 'report')      return `report-detail.html?id=${n.linkId}`;
      if (n.linkType === 'signal')      return 'signals.html';
      return '#';
    };

    listEl.innerHTML = notifs.map(n => `
      <a href="${href(n)}" class="notif-item ${n.unread ? 'unread' : ''}" onclick="RIOS.closeNotifPanel()">
        <div class="notif-item-icon" style="background:${typeColors[n.type] || '#c9a84c'}22;color:${typeColors[n.type] || '#c9a84c'}">
          <i class="fas fa-${n.icon}"></i>
        </div>
        <div class="notif-item-body">
          <div class="notif-item-title">${n.title}</div>
          <div class="notif-item-text">${n.text}</div>
          <div class="notif-item-time">${n.time}</div>
        </div>
        ${n.unread ? '<div class="notif-unread-dot"></div>' : ''}
      </a>`).join('');
  },

  closeNotifPanel() {
    const panel = document.getElementById('rios-notif-panel');
    if (panel) panel.classList.remove('open');
  },

  /* ─── Save System (localStorage) ────────────────────── */
  saveItem(type, id) {
    const key   = 'rios_saved_' + type;
    const saved = JSON.parse(localStorage.getItem(key) || '[]');
    if (!saved.includes(id)) {
      saved.push(id);
      localStorage.setItem(key, JSON.stringify(saved));
    }
  },

  removeSavedItem(type, id) {
    const key = 'rios_saved_' + type;
    const saved = JSON.parse(localStorage.getItem(key) || '[]');
    localStorage.setItem(key, JSON.stringify(saved.filter(i => i !== id)));
  },

  getSavedItems(type)    { return JSON.parse(localStorage.getItem('rios_saved_' + type) || '[]'); },
  isItemSaved(type, id)  { return this.getSavedItems(type).includes(id); },

  toggleSave(type, id, btnEl) {
    const saved = this.isItemSaved(type, id);
    if (saved) {
      this.removeSavedItem(type, id);
      this.toast('Removed from saved items', 'info');
      if (btnEl) { btnEl.classList.remove('saved'); if (btnEl.querySelector('span')) btnEl.querySelector('span').textContent = 'Save'; }
    } else {
      this.saveItem(type, id);
      this.toast('Saved successfully', 'success');
      if (btnEl) { btnEl.classList.add('saved'); if (btnEl.querySelector('span')) btnEl.querySelector('span').textContent = 'Saved'; }
    }
  },

  /* ─── Report Generation ─────────────────────────────── */
  generateReport(opp) {
    const existing = JSON.parse(localStorage.getItem('rios_generated_reports') || '[]');
    const found    = existing.find(r => r.opportunityId === opp.id);
    if (found) {
      this.toast('Report already exists — opening…', 'info');
      setTimeout(() => { window.location = `report-detail.html?id=${found.id}`; }, 900);
      return;
    }

    const reportId = 'REP-GEN-' + opp.id.replace('OPP-', '');
    const report = {
      id:              reportId,
      name:            `Boardroom Intelligence Report — ${opp.name}`,
      type:            'Boardroom Report',
      opportunityId:   opp.id,
      opportunityName: opp.name,
      industry:        opp.industry,
      createdDate:     new Date().toISOString().split('T')[0],
      status:          'Published',
      author:          'Aarav Mehta',
      authorRole:      'Chief Intelligence Officer',
      confidenceLevel: opp.confidence,
      pipelineValue:   `${opp.pipelineValue} ${opp.pipelineUnit || 'Cr'}`,
      executiveSummary: `${opp.name} represents a ₹${opp.pipelineValue} ${opp.pipelineUnit || 'Cr'} revenue opportunity in the ${opp.industry} sector. RIOS intelligence score: ${opp.score}/100 — ${opp.score >= 90 ? 'Tier 1, Immediate Action required' : 'Tier 2, High Priority'}. ${opp.summary}`,
      keyFindings: [
        `RIOS Score ${opp.score}/100 — ${opp.priorityLevel || (opp.score >= 90 ? 'Tier 1 Immediate Action' : 'Tier 2 High Priority')}`,
        `Pipeline Value: ₹${opp.pipelineValue} ${opp.pipelineUnit || 'Cr'} (${opp.pipelineType || 'Sourced'})`,
        `Revenue Window: ${opp.revenueWindow} · Confidence: ${opp.confidence}%`,
        opp.marketSize ? `Market Size: ${opp.marketSize}` : `Estimated Spend: ${opp.estimatedSpend || 'TBD'}`,
      ].filter(Boolean),
      sections: {
        signalOverview:     `Intelligence signal ${opp.signalId || 'classified'} triggered this opportunity. ${opp.summary} Impact area: ${opp.impactArea || opp.industry}. Region: ${opp.region}.`,
        marketIntelligence: `Total addressable market: ${opp.marketSize || 'TBD'}. Estimated advisory spend: ${opp.estimatedSpend || 'TBD'}. Forecast window: ${opp.forecastWindow || opp.revenueWindow}. Geography: ${opp.geo || opp.region}.`,
        revenueAnalysis:    `Servixo addressable pipeline: ₹${opp.pipelineValue} ${opp.pipelineUnit || 'Cr'} (${opp.pipelineType || 'Sourced'}). Revenue window: ${opp.revenueWindow}. Confidence: ${opp.confidence}%. Revenue Potential Score: ${opp.revenuePotentialScore}/100. Market Urgency Score: ${opp.marketUrgencyScore}/100.`,
        riskAssessment:     `${(opp.riskFactors || []).join(' ')} Strategic Alignment: ${opp.strategicAlignmentScore}/100. Evidence Strength: ${opp.evidenceStrengthScore}/100. Probability: ${opp.probabilityScore}/100.`,
        recommendations:    `Recommended Servixo solution: ${opp.recommendedAsset?.name || 'Advisory Package'} at ${opp.recommendedAsset?.price || 'Contact for pricing'}. ${(opp.executiveActions || []).join(' ')}`,
      },
      _generated: true,
    };

    existing.push(report);
    localStorage.setItem('rios_generated_reports', JSON.stringify(existing));

    /* Add activity record */
    const acts = JSON.parse(localStorage.getItem('rios_local_activity') || '[]');
    acts.unshift({
      id:   'ACT-GEN-' + Date.now(),
      type: 'report',
      icon: 'file-alt',
      user: 'Aarav Mehta',
      text: `Generated <strong>Boardroom Intelligence Report</strong> — ${opp.name}`,
      time: 'Just now',
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('rios_local_activity', JSON.stringify(acts.slice(0, 20)));

    this.toast('Report generated successfully!', 'success', 2000);
    setTimeout(() => { window.location = `report-detail.html?id=${reportId}`; }, 1200);
  },

  /* ─── PDF Generation ─────────────────────────────────── */
  downloadPDF(report, opp, service) {
    if (typeof window.jspdf === 'undefined' && typeof window.jsPDF === 'undefined') {
      this.toast('Loading PDF engine…', 'info', 2000);
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
      script.onload = () => this._generatePDFDoc(report, opp, service);
      document.head.appendChild(script);
      return;
    }
    this._generatePDFDoc(report, opp, service);
  },

  _generatePDFDoc(report, opp, service) {
    try {
      const { jsPDF } = window.jspdf || window;
      const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

      const W = 210, M = 18;
      const col = '#0c1524', gold = '#c9a84c', dark = '#04080f';
      let y = 0;

      /* ── Header bar ── */
      doc.setFillColor(4, 8, 15);
      doc.rect(0, 0, W, 36, 'F');

      doc.setFillColor(201, 168, 76);
      doc.rect(0, 36, W, 1.5, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(20);
      doc.setTextColor(201, 168, 76);
      doc.text('RIOS', M, 16);

      doc.setFontSize(9);
      doc.setTextColor(125, 149, 176);
      doc.setFont('helvetica', 'normal');
      doc.text('Revenue Intelligence Operating System  ·  Servixo Intelligence', M, 24);

      doc.setFontSize(7);
      doc.setTextColor(90, 110, 135);
      doc.text(`Generated: ${new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' })}  ·  Confidential`, W - M, 24, { align: 'right' });

      y = 48;

      /* ── Report Title ── */
      doc.setFillColor(12, 21, 36);
      doc.rect(M - 4, y - 2, W - 2*M + 8, 20, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.setTextColor(221, 230, 240);
      const titleLines = doc.splitTextToSize(report.name, W - 2*M);
      doc.text(titleLines, M, y + 6);
      y += 24;

      /* ── Meta grid ── */
      const meta = [
        ['Report Type',    report.type],
        ['Opportunity',    report.opportunityName],
        ['Author',         `${report.author} · ${report.authorRole}`],
        ['Pipeline Value', `Rs. ${report.pipelineValue}`],
        ['Confidence',     `${report.confidenceLevel}%`],
        ['Status',         report.status],
        ['Date',           new Date(report.createdDate).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' })],
        ['Industry',       report.industry || (opp && opp.industry) || '—'],
      ];

      const cols = 2, cellW = (W - 2*M) / cols, cellH = 9;
      meta.forEach(([label, value], i) => {
        const cx = M + (i % cols) * cellW;
        const cy = y + Math.floor(i / cols) * cellH;
        doc.setFillColor(12, 21, 36);
        doc.rect(cx, cy, cellW - 2, cellH - 1, 'F');
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7);
        doc.setTextColor(90, 110, 135);
        doc.text(label.toUpperCase(), cx + 3, cy + 3.5);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(221, 230, 240);
        doc.text(String(value || '—'), cx + 3, cy + 7.2);
      });

      y += Math.ceil(meta.length / cols) * cellH + 8;

      /* ── Gold divider ── */
      doc.setDrawColor(201, 168, 76);
      doc.setLineWidth(0.5);
      doc.line(M, y, W - M, y);
      y += 6;

      const section = (title, body) => {
        if (!body) return;
        if (y > 250) { doc.addPage(); y = 20; }
        doc.setFillColor(201, 168, 76);
        doc.rect(M - 4, y, 3, 5, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(201, 168, 76);
        doc.text(title, M + 2, y + 4);
        y += 8;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(170, 185, 200);
        const lines = doc.splitTextToSize(body.replace(/<[^>]+>/g, ''), W - 2*M);
        lines.forEach(line => {
          if (y > 270) { doc.addPage(); y = 20; }
          doc.text(line, M, y);
          y += 5;
        });
        y += 4;
      };

      const s = report.sections || {};

      section('EXECUTIVE SUMMARY', report.executiveSummary);

      if ((report.keyFindings || []).length) {
        if (y > 250) { doc.addPage(); y = 20; }
        doc.setFillColor(201, 168, 76);
        doc.rect(M - 4, y, 3, 5, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(201, 168, 76);
        doc.text('KEY FINDINGS', M + 2, y + 4);
        y += 8;
        report.keyFindings.forEach(f => {
          if (y > 270) { doc.addPage(); y = 20; }
          doc.setFillColor(201, 168, 76);
          doc.circle(M + 1, y - 0.5, 1, 'F');
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(8.5);
          doc.setTextColor(170, 185, 200);
          const lines = doc.splitTextToSize(f, W - 2*M - 6);
          lines.forEach((line, li) => {
            doc.text(line, M + 5, y + li * 5);
          });
          y += lines.length * 5 + 2;
        });
        y += 4;
      }

      section('SIGNAL ANALYSIS',           s.signalOverview);
      section('MARKET INTELLIGENCE',        s.marketIntelligence);
      section('OPPORTUNITY ANALYSIS',       s.revenueAnalysis);
      section('RISK ASSESSMENT',            s.riskAssessment);
      section('STRATEGIC RECOMMENDATIONS',  s.recommendations);

      if (service) {
        if (y > 240) { doc.addPage(); y = 20; }
        doc.setFillColor(12, 21, 36);
        doc.rect(M - 4, y, W - 2*M + 8, 32, 'F');
        doc.setDrawColor(201, 168, 76);
        doc.setLineWidth(0.5);
        doc.rect(M - 4, y, W - 2*M + 8, 32);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(201, 168, 76);
        doc.text('RECOMMENDED SERVIXO SOLUTION', M, y + 6);
        doc.setFontSize(11);
        doc.setTextColor(221, 230, 240);
        doc.text(service.name, M, y + 13);
        doc.setFontSize(14);
        doc.setTextColor(201, 168, 76);
        doc.text(service.price, M, y + 21);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(125, 149, 176);
        const descLines = doc.splitTextToSize(service.description || '', W - 2*M - 4);
        doc.text(descLines.slice(0, 2), M, y + 27);
        y += 38;
      }

      /* ── Footer ── */
      const addFooter = () => {
        const pages = doc.getNumberOfPages();
        for (let i = 1; i <= pages; i++) {
          doc.setPage(i);
          doc.setFillColor(4, 8, 15);
          doc.rect(0, 285, W, 12, 'F');
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(7);
          doc.setTextColor(90, 110, 135);
          doc.text('Generated by RIOS  ·  Revenue Intelligence Operating System  ·  Servixo Intelligence', M, 292);
          doc.text(`Page ${i} of ${pages}`, W - M, 292, { align: 'right' });
          doc.setDrawColor(201, 168, 76);
          doc.setLineWidth(0.3);
          doc.line(0, 285, W, 285);
        }
      };
      addFooter();

      /* ── Save ── */
      const slug = report.opportunityName
        ? report.opportunityName.replace(/[^a-zA-Z0-9 ]/g, '').replace(/\s+/g, '_')
        : 'Report';
      doc.save(`RIOS_Report_${slug}.pdf`);
      this.toast('PDF downloaded successfully', 'success');
    } catch (err) {
      this.toast('PDF generation failed — please try again', 'error');
    }
  },

  /* ─── Global Search ──────────────────────────────────── */
  async search(query) {
    const q = (query || '').toLowerCase().trim();
    if (!q) return { signals: [], opportunities: [], reports: [], services: [] };
    const [signals, opps, reports, services] = await Promise.all([
      this.signals(), this.opportunities(), this.reports(), this.services()
    ]);
    return {
      signals:       (signals  || []).filter(s => s.title.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q) || s.industry.toLowerCase().includes(q)).slice(0, 5),
      opportunities: (opps     || []).filter(o => o.name.toLowerCase().includes(q) || (o.summary || '').toLowerCase().includes(q) || o.industry.toLowerCase().includes(q)).slice(0, 5),
      reports:       (reports  || []).filter(r => r.name.toLowerCase().includes(q) || (r.opportunityName || '').toLowerCase().includes(q)).slice(0, 5),
      services:      (services || []).filter(s => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q) || s.industry.toLowerCase().includes(q)).slice(0, 3),
    };
  },

  openSearch() {
    let modal = document.getElementById('rios-search-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'rios-search-modal';
      modal.className = 'search-modal';
      modal.innerHTML = `
        <div class="search-modal-backdrop" onclick="RIOS.closeSearch()"></div>
        <div class="search-modal-panel">
          <div class="search-modal-header">
            <i class="fas fa-search search-modal-icon"></i>
            <input type="text" id="rios-search-input" class="search-modal-input"
                   placeholder="Search signals, opportunities, reports, products…" autocomplete="off">
            <button class="search-modal-close" onclick="RIOS.closeSearch()"><i class="fas fa-times"></i></button>
          </div>
          <div id="rios-search-results" class="search-modal-results">
            <div class="search-hint"><i class="fas fa-keyboard"></i> Type to search all intelligence data · <kbd>Esc</kbd> to close</div>
          </div>
        </div>`;
      document.body.appendChild(modal);

      const input = modal.querySelector('#rios-search-input');
      let debounceTimer;
      input.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => this._runSearch(input.value), 280);
      });
    }
    modal.classList.add('open');
    setTimeout(() => document.getElementById('rios-search-input')?.focus(), 80);
  },

  closeSearch() {
    const modal = document.getElementById('rios-search-modal');
    if (modal) modal.classList.remove('open');
  },

  async _runSearch(query) {
    const el = document.getElementById('rios-search-results');
    if (!el) return;
    if (!query.trim()) {
      el.innerHTML = '<div class="search-hint"><i class="fas fa-keyboard"></i> Type to search all intelligence data · <kbd>Esc</kbd> to close</div>';
      return;
    }
    el.innerHTML = '<div class="search-hint"><i class="fas fa-spinner fa-spin"></i> Searching…</div>';
    const results = await this.search(query);
    const total   = results.signals.length + results.opportunities.length + results.reports.length + results.services.length;

    if (total === 0) {
      el.innerHTML = `<div class="search-empty"><i class="fas fa-search"></i> No results for "<strong>${this._esc(query)}</strong>"</div>`;
      return;
    }

    let html = '';
    if (results.signals.length) {
      html += `<div class="search-group-label">Signals</div>`;
      html += results.signals.map(s => `
        <a href="signals.html" class="search-result-item" onclick="RIOS.closeSearch()">
          <div class="search-result-icon signal"><i class="fas fa-satellite-dish"></i></div>
          <div class="search-result-body">
            <div class="search-result-title">${this._esc(s.title)}</div>
            <div class="search-result-meta">${this._esc(s.industry)} · ${this._esc(s.source)}</div>
          </div>
          ${this.severityBadge(s.severity)}
        </a>`).join('');
    }
    if (results.opportunities.length) {
      html += `<div class="search-group-label">Opportunities</div>`;
      html += results.opportunities.map(o => `
        <a href="opportunity-detail.html?id=${this._esc(o.id)}" class="search-result-item" onclick="RIOS.closeSearch()">
          <div class="search-result-icon opp"><i class="fas fa-crosshairs"></i></div>
          <div class="search-result-body">
            <div class="search-result-title">${this._esc(o.name)}</div>
            <div class="search-result-meta">${this._esc(o.industry)} · ₹${this._esc(String(o.pipelineValue))} ${this._esc(o.pipelineUnit || 'Cr')}</div>
          </div>
          <span class="score-pill ${this.scoreClass(o.score)}">${this._esc(String(o.score))}</span>
        </a>`).join('');
    }
    if (results.reports.length) {
      html += `<div class="search-group-label">Reports</div>`;
      html += results.reports.map(r => `
        <a href="report-detail.html?id=${this._esc(r.id)}" class="search-result-item" onclick="RIOS.closeSearch()">
          <div class="search-result-icon report"><i class="fas fa-file-alt"></i></div>
          <div class="search-result-body">
            <div class="search-result-title">${this._esc(r.name)}</div>
            <div class="search-result-meta">${this._esc(r.type)} · ${this._esc(r.opportunityName)}</div>
          </div>
          ${this.statusBadge(r.status)}
        </a>`).join('');
    }
    if (results.services.length) {
      html += `<div class="search-group-label">Marketplace</div>`;
      html += results.services.map(s => `
        <a href="marketplace.html" class="search-result-item" onclick="RIOS.closeSearch()">
          <div class="search-result-icon market"><i class="fas fa-store"></i></div>
          <div class="search-result-body">
            <div class="search-result-title">${this._esc(s.name)}</div>
            <div class="search-result-meta">${this._esc(s.category)} · ${this._esc(s.price)}</div>
          </div>
          <span class="badge badge-low">Available</span>
        </a>`).join('');
    }
    el.innerHTML = html;
  },

  /* ─── Init ──────────────────────────────────────────── */
  init() {
    this.initSidebar();
    this.chartDefaults();
    this.validateDatasets();
    this.initChain();
    this.initNotifBadge();
    document.body.classList.add('fade-in');

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); this.openSearch(); }
      if (e.key === 'Escape') { this.closeSearch(); this.closeNotifPanel(); }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => RIOS.init());
