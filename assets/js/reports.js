/* ==========================================================================
   RIOS — Reports Center · reports.js
   ========================================================================== */

const Reports = {
  all: [],
  filtered: [],
  activeType: 'all',
  _map: {},

  downloadById(id) {
    const r = this._map[id];
    if (r) RIOS.downloadPDF(r, null, null);
  },

  async init() {
    try {
      this.all = await RIOS.reports() || [];
    } catch (e) {
      this.all = [];
    }
    this._map = {};
    this.all.forEach(r => { this._map[r.id] = r; });

    this.filtered = [...this.all];
    this.render();
    this.bindTabs();
  },

  bindTabs() {
    document.querySelectorAll('.report-type-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.report-type-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.activeType = tab.dataset.type;
        this.applyFilter();
      });
    });
  },

  applyFilter() {
    if (this.activeType === 'all') {
      this.filtered = [...this.all];
    } else {
      this.filtered = this.all.filter(r => r.type === this.activeType);
    }
    this.render();
  },

  render() {
    const grid = document.getElementById('reports-grid');
    if (!grid) return;

    if (this.filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <div class="empty-icon"><i class="fas fa-file-alt"></i></div>
          <div class="empty-title">No reports</div>
          <div class="empty-desc">No reports match the selected type.</div>
        </div>`;
      return;
    }

    grid.innerHTML = this.filtered.map(r => {
      const typeClass = r.type.toLowerCase().replace(/\s+/g, '-').replace('-report', '');
      return `
        <div class="report-card" onclick="window.location='report-detail.html?id=${r.id}'">
          <div class="report-card-top">
            ${RIOS.reportTypeBadge(r.type)}
            <div class="report-card-name">${r.name}</div>
            <div class="report-card-opp">
              <i class="fas fa-crosshairs"></i>
              <span>${r.opportunityName}</span>
            </div>
          </div>
          <div class="report-card-body">
            <div class="report-card-stats">
              <div class="report-stat-mini">
                <div class="report-stat-label">Pipeline</div>
                <div class="report-stat-value gold">₹${r.pipelineValue}</div>
              </div>
              <div class="report-stat-mini">
                <div class="report-stat-label">Confidence</div>
                <div class="report-stat-value">${r.confidenceLevel}%</div>
              </div>
            </div>
            <div class="report-author-row">
              <div class="report-author-avatar">${r.author.split(' ').map(n => n[0]).join('')}</div>
              <div>
                <div class="report-author-name">${r.author}</div>
                <div class="report-author-role">${r.authorRole}</div>
              </div>
            </div>
          </div>
          <div class="report-card-footer">
            <div class="report-date">
              <i class="fas fa-calendar-alt"></i>
              ${RIOS.fmt.date(r.createdDate)}
            </div>
            <div class="report-actions">
              ${RIOS.statusBadge(r.status)}
              <a href="report-detail.html?id=${r.id}" class="btn btn-ghost btn-sm" onclick="event.stopPropagation()" style="color:var(--gold);font-size:12px">
                View <i class="fas fa-arrow-right"></i>
              </a>
              <button class="btn btn-ghost btn-sm" title="Download PDF" onclick="event.stopPropagation();Reports.downloadById('${r.id}')" style="font-size:12px">
                <i class="fas fa-download"></i>
              </button>
            </div>
          </div>
        </div>`;
    }).join('');
  }
};

document.addEventListener('DOMContentLoaded', () => Reports.init());
