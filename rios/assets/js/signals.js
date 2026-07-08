/* ==========================================================================
   RIOS — Signal Library · signals.js
   ========================================================================== */

const Signals = {
  all: [],
  filtered: [],
  filters: {
    category:   [],
    severity:   [],
    industry:   [],
    evidenceTier: [],
    compulsion: [],
    search: '',
    sort: 'date-desc'
  },

  async init() {
    try {
      this.all = await RIOS.signals() || [];
    } catch (e) {
      this.all = [];
    }

    this.filtered = [...this.all];
    this.buildFilterPanel();
    this.renderStats();
    this.render();
    this.bindToolbar();
  },

  buildFilterPanel() {
    this.buildFilterGroup('filter-categories', 'category', [
      ...new Set(this.all.map(s => s.category))
    ]);
    this.buildFilterGroup('filter-severities', 'severity', ['Critical', 'High', 'Medium', 'Low']);
    this.buildFilterGroup('filter-industries', 'industry', [
      ...new Set(this.all.map(s => s.industry))
    ]);
    this.buildFilterGroup('filter-tiers', 'evidenceTier', ['Tier 1', 'Tier 2', 'Tier 3']);
    this.buildFilterGroup('filter-compulsions', 'compulsion', ['Mandatory', 'Conditional', 'Discretionary']);

    document.getElementById('filter-clear')?.addEventListener('click', () => {
      this.filters = {
        category: [], severity: [], industry: [], evidenceTier: [],
        compulsion: [], search: '', sort: 'date-desc'
      };
      document.querySelectorAll('.filter-checkbox').forEach(cb => cb.checked = false);
      const si = document.getElementById('signal-search');
      if (si) si.value = '';
      this.applyFilters();
    });
  },

  buildFilterGroup(containerId, filterKey, options) {
    const el = document.getElementById(containerId);
    if (!el) return;

    const counts = {};
    this.all.forEach(s => counts[s[filterKey]] = (counts[s[filterKey]] || 0) + 1);

    el.innerHTML = options.map(opt => `
      <label class="filter-option">
        <div class="filter-option-left">
          <input type="checkbox" class="filter-checkbox" data-key="${filterKey}" data-val="${opt}">
          <span class="filter-option-label">${opt}</span>
        </div>
        <span class="filter-count">${counts[opt] || 0}</span>
      </label>`).join('');

    el.querySelectorAll('.filter-checkbox').forEach(cb => {
      cb.addEventListener('change', () => {
        const key = cb.dataset.key;
        const val = cb.dataset.val;
        if (cb.checked) {
          this.filters[key].push(val);
        } else {
          this.filters[key] = this.filters[key].filter(v => v !== val);
        }
        this.applyFilters();
      });
    });
  },

  renderStats() {
    const mandatory = this.all.filter(s => s.compulsion === 'Mandatory').length;
    const stats = {
      total:    this.all.length,
      critical: this.all.filter(s => s.severity === 'Critical').length,
      mandatory,
      avgConf:  Math.round(this.all.reduce((s, sg) => s + sg.confidence, 0) / this.all.length)
    };
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('stat-total',    stats.total);
    set('stat-critical', stats.critical);
    set('stat-active',   stats.mandatory);
    set('stat-avg-conf', stats.avgConf + '%');

    /* update label for stat-active to "Mandatory" */
    const activeLabel = document.querySelector('#stat-active + .signal-stat-mini-label');
    if (activeLabel) activeLabel.textContent = 'Mandatory';
  },

  bindToolbar() {
    const search = document.getElementById('signal-search');
    if (search) {
      search.addEventListener('input', e => {
        this.filters.search = e.target.value.toLowerCase();
        this.applyFilters();
      });
    }

    const sort = document.getElementById('signal-sort');
    if (sort) {
      sort.addEventListener('change', e => {
        this.filters.sort = e.target.value;
        this.applyFilters();
      });
    }
  },

  applyFilters() {
    let list = [...this.all];

    if (this.filters.category.length)
      list = list.filter(s => this.filters.category.includes(s.category));
    if (this.filters.severity.length)
      list = list.filter(s => this.filters.severity.includes(s.severity));
    if (this.filters.industry.length)
      list = list.filter(s => this.filters.industry.includes(s.industry));
    if (this.filters.evidenceTier.length)
      list = list.filter(s => this.filters.evidenceTier.includes(s.evidenceTier));
    if (this.filters.compulsion.length)
      list = list.filter(s => this.filters.compulsion.includes(s.compulsion));
    if (this.filters.search) {
      const q = this.filters.search;
      list = list.filter(s =>
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.industry.toLowerCase().includes(q) ||
        (s.subclass || '').toLowerCase().includes(q)
      );
    }

    const sorts = {
      'date-desc':  (a, b) => new Date(b.publicationDate) - new Date(a.publicationDate),
      'date-asc':   (a, b) => new Date(a.publicationDate) - new Date(b.publicationDate),
      'severity':   (a, b) => {
        const order = { Critical: 0, High: 1, Medium: 2, Low: 3 };
        return order[a.severity] - order[b.severity];
      },
      'confidence': (a, b) => b.confidence - a.confidence,
    };
    list.sort(sorts[this.filters.sort] || sorts['date-desc']);

    this.filtered = list;
    this.render();
  },

  compulsionClass(c) {
    const m = { Mandatory: 'mandatory', Conditional: 'conditional', Discretionary: 'discretionary' };
    return m[c] || 'discretionary';
  },

  openOpportunity(el) {
    const id = el.dataset.oppId;
    if (id) window.location = 'opportunity-detail.html?id=' + id;
    else RIOS.toast('No linked opportunity — signal analysis pending', 'info');
  },

  render() {
    const container = document.getElementById('signals-list');
    const countEl   = document.getElementById('signals-count');
    if (!container) return;

    if (countEl) countEl.innerHTML = `Showing <span>${this.filtered.length}</span> of <span>${this.all.length}</span> signals`;

    if (this.filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon"><i class="fas fa-satellite-dish"></i></div>
          <div class="empty-title">No signals found</div>
          <div class="empty-desc">Adjust your filters to see more intelligence signals.</div>
        </div>`;
      return;
    }

    const catIcons = {
      Government:   'landmark',
      Compliance:   'shield-alt',
      Regulatory:   'gavel',
      DATA:         'database',
      AI:           'robot',
      CYBER:        'shield-alt',
      ESG:          'leaf',
      Healthcare:   'heartbeat',
      Education:    'graduation-cap',
      BFSI:         'university',
      Manufacturing:'industry',
      Privacy:      'user-shield',
      Finance:      'coins',
    };

    container.innerHTML = this.filtered.map(s => {
      const spendPct = Math.round((s.spendRelevance || 0) * 100);
      return `
        <div class="signal-card ${s.severity.toLowerCase()}" data-opp-id="${s.generatedOpportunity || ''}" onclick="Signals.openOpportunity(this)">
          <div class="signal-card-header">
            <div>
              <div class="signal-card-meta">
                ${RIOS.severityBadge(s.severity)}
                ${RIOS.tierBadge(s.evidenceTier)}
                <span class="tag"><i class="fas fa-${catIcons[s.category] || 'rss'}" style="margin-right:4px"></i>${s.category}</span>
                ${s.subclass ? `<span class="subclass-tag">${s.subclass}</span>` : ''}
                ${s.compulsion ? `<span class="compulsion-badge compulsion-${this.compulsionClass(s.compulsion)}">${s.compulsion}</span>` : ''}
              </div>
              <div class="signal-card-title">${s.title}</div>
            </div>
            <div style="text-align:right;flex-shrink:0">
              <div class="rec-metric-label" style="font-size:10px;margin-bottom:3px">Confidence</div>
              <div style="font-family:var(--font-mono);font-size:22px;font-weight:700;color:var(--gold)">${s.confidence}%</div>
            </div>
          </div>
          <div class="signal-card-summary">${s.summary}</div>
          <div class="signal-card-footer">
            <div class="signal-card-info">
              <div class="signal-info-item"><i class="fas fa-globe-asia"></i><span>${s.jurisdiction}</span></div>
              <div class="signal-info-item"><i class="fas fa-industry"></i><span>${s.industry}</span></div>
              <div class="signal-info-item"><i class="fas fa-calendar-alt"></i><span>${RIOS.fmt.dateShort(s.deadline)}</span></div>
              <div class="signal-info-item"><i class="fas fa-database"></i><span>${s.source}</span></div>
            </div>
            ${s.generatedOpportunity ? `
              <a href="opportunity-detail.html?id=${s.generatedOpportunity}" class="signal-opportunity-link" onclick="event.stopPropagation()">
                <i class="fas fa-crosshairs"></i> View Opportunity
              </a>` : ''}
          </div>
          ${s.spendRelevance != null ? `
          <div class="signal-spend-row">
            <span class="signal-spend-label">Spend Rel.</span>
            <div class="signal-spend-bar">
              <div class="signal-spend-fill" style="width:${spendPct}%"></div>
            </div>
            <span class="signal-spend-val">${spendPct}%</span>
          </div>` : ''}
        </div>`;
    }).join('');
  }
};

document.addEventListener('DOMContentLoaded', () => Signals.init());
