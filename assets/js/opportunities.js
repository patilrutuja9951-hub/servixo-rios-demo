/* ==========================================================================
   RIOS — Opportunity Board · opportunities.js
   ========================================================================== */

const OpportunityBoard = {
  all: [],
  filtered: [],
  view: 'table',
  filters: { industry: 'all', region: 'all', status: 'all', search: '' },

  async init() {
    try {
      this.all = await RIOS.opportunities() || [];
    } catch (e) {
      this.all = [];
    }

    this.filtered = [...this.all];
    this.renderSummaryPills();
    this.render();
    this.bindControls();
  },

  renderSummaryPills() {
    const el = document.getElementById('opp-summary-pills');
    if (!el) return;
    const total    = this.all.length;
    const pipeline = this.all.reduce((s, o) => s + parseFloat(o.pipelineValue), 0);
    const pursue   = this.all.filter(o => o.status === 'Pursue').length;
    const avgScore = Math.round(this.all.reduce((s, o) => s + o.score, 0) / this.all.length);

    el.innerHTML = `
      <div class="summary-pill"><span class="summary-pill-value">${total}</span> Total Opportunities</div>
      <div class="summary-pill gold"><span class="summary-pill-value">₹${pipeline.toFixed(1)} Cr</span> Total Pipeline</div>
      <div class="summary-pill"><span class="summary-pill-value">${pursue}</span> Pursue Status</div>
      <div class="summary-pill"><span class="summary-pill-value">${avgScore}</span> Avg. Score</div>`;
  },

  bindControls() {
    document.querySelectorAll('.view-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.view = btn.dataset.view;
        document.getElementById('opp-table-view').classList.toggle('hidden', this.view !== 'table');
        document.getElementById('opp-kanban-view').classList.toggle('hidden', this.view !== 'kanban');
      });
    });

    ['filter-industry', 'filter-region', 'filter-status'].forEach(id => {
      document.getElementById(id)?.addEventListener('change', e => {
        const key = id.replace('filter-', '');
        this.filters[key] = e.target.value;
        this.applyFilters();
      });
    });

    document.getElementById('opp-search')?.addEventListener('input', e => {
      this.filters.search = e.target.value.toLowerCase();
      this.applyFilters();
    });
  },

  applyFilters() {
    let list = [...this.all];
    if (this.filters.industry !== 'all')
      list = list.filter(o => o.industry === this.filters.industry);
    if (this.filters.region !== 'all')
      list = list.filter(o => o.region.includes(this.filters.region));
    if (this.filters.status !== 'all')
      list = list.filter(o => o.status === this.filters.status);
    if (this.filters.search)
      list = list.filter(o =>
        o.name.toLowerCase().includes(this.filters.search) ||
        o.industry.toLowerCase().includes(this.filters.search)
      );
    this.filtered = list;
    this.render();
  },

  render() {
    this.renderTable();
    this.renderKanban();
  },

  renderTable() {
    const tbody = document.getElementById('opp-table-body');
    if (!tbody) return;

    if (this.filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="10" style="text-align:center;padding:40px 20px;color:var(--text-muted)">No opportunities match your filters.</td></tr>`;
      return;
    }

    const sorted = [...this.filtered].sort((a, b) => b.score - a.score);

    tbody.innerHTML = sorted.map(opp => `
      <tr onclick="window.location='opportunity-detail.html?id=${opp.id}'" style="cursor:pointer">
        <td>
          <a href="opportunity-detail.html?id=${opp.id}" class="opp-name-link" onclick="event.stopPropagation()">${opp.name}</a>
          <div class="opp-region">${opp.region}</div>
        </td>
        <td><span class="signal-class-chip">${opp.signalClass || '—'}</span></td>
        <td><span class="tag">${opp.industry}</span></td>
        <td>
          <div class="score-cell">
            <span class="score-pill ${RIOS.scoreClass(opp.score)}">${opp.score}</span>
            <div class="score-bar">
              <div class="score-bar-fill" style="width:${opp.score}%"></div>
            </div>
          </div>
        </td>
        <td>
          <div class="confidence-bar">
            <div class="confidence-track">
              <div class="confidence-fill" style="width:${opp.confidence}%"></div>
            </div>
            <span class="confidence-value">${opp.confidence}%</span>
          </div>
        </td>
        <td style="font-family:var(--font-mono);font-weight:700;color:var(--gold)">₹${opp.pipelineValue} Cr ${RIOS.pipelineTypeTag(opp.pipelineType)}</td>
        <td style="font-family:var(--font-mono);font-size:12px;color:var(--text-secondary)">${opp.revenueWindow}</td>
        <td style="font-size:12px;color:var(--text-secondary);max-width:140px;white-space:normal;line-height:1.4">${opp.recommendedAsset?.name || '—'}</td>
        <td>${RIOS.statusBadge(opp.status)}</td>
        <td>
          <a href="opportunity-detail.html?id=${opp.id}" class="btn btn-ghost btn-sm" onclick="event.stopPropagation()" style="color:var(--gold)">
            <i class="fas fa-arrow-right"></i>
          </a>
        </td>
      </tr>`).join('');
  },

  renderKanban() {
    const statuses = ['Pursue', 'High Priority', 'Monitor', 'Ignore'];
    statuses.forEach(status => {
      const colId = status.toLowerCase().replace(/\s+/g, '-');
      const el = document.getElementById(`kanban-${colId}`);
      if (!el) return;

      const cards = this.filtered.filter(o => o.status === status);
      const countEl = el.closest('.kanban-column')?.querySelector('.kanban-count');
      if (countEl) countEl.textContent = cards.length;

      el.innerHTML = cards.length === 0
        ? `<div style="text-align:center;padding:20px;color:var(--text-muted);font-size:12px">No opportunities</div>`
        : cards.sort((a, b) => b.score - a.score).map(opp => `
            <div class="kanban-card" onclick="window.location='opportunity-detail.html?id=${opp.id}'">
              <div class="kanban-card-header">
                <div class="kanban-card-name">${opp.name}</div>
                <div class="kanban-card-score">${opp.score}</div>
              </div>
              <div class="kanban-card-industry">${opp.industry} · ${opp.region}</div>
              <div class="kanban-card-metrics">
                <div>
                  <div class="kanban-metric-label">Pipeline</div>
                  <div class="kanban-metric-value gold">₹${opp.pipelineValue} Cr</div>
                </div>
                <div>
                  <div class="kanban-metric-label">Window</div>
                  <div class="kanban-metric-value">${opp.revenueWindow}</div>
                </div>
              </div>
              <a href="opportunity-detail.html?id=${opp.id}" class="opp-detail-link">
                View Analysis <i class="fas fa-arrow-right"></i>
              </a>
            </div>`).join('');
    });
  }
};

document.addEventListener('DOMContentLoaded', () => OpportunityBoard.init());
