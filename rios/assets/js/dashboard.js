/* ==========================================================================
   RIOS — Dashboard · dashboard.js
   Servixo Intelligence · Version 1.0
   ========================================================================== */

const Dashboard = {
  charts: {},

  /* Quarterly base forecast values (₹ Cr) used in revenue chart */
  forecastBase: [18.4, 24.7, 31.5, 49.7],

  async init() {
    let signals, opportunities, reports;
    try {
      [signals, opportunities, reports] = await Promise.all([
        RIOS.signals(),
        RIOS.opportunities(),
        RIOS.reports()
      ]);
    } catch (e) {}

    if (!signals || !opportunities) {
      this._showDataError();
      return;
    }

    this.renderKPIs(signals, opportunities, reports || []);
    this.renderRecommended(opportunities);
    this.renderSignalFeed(signals);
    this.renderTopOpportunities(opportunities);
    this.initCharts(opportunities);
  },

  _showDataError() {
    const ids = ['rec-opp-card','signal-feed','top-opps-body'];
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = `<div style="padding:24px;text-align:center;color:var(--text-muted);font-size:13px"><i class="fas fa-exclamation-triangle" style="color:var(--yellow);margin-bottom:8px;display:block;font-size:20px"></i>Intelligence data temporarily unavailable. Please refresh the page.</div>`;
    });
    const kpiIds = ['kpi-signals','kpi-opportunities','kpi-pipeline','kpi-revenue','kpi-confidence','kpi-reports'];
    kpiIds.forEach(id => { const el = document.getElementById(id); if (el) el.textContent = '—'; });
  },

  renderKPIs(signals, opps, reports) {
    const pipeline     = opps.reduce((s, o) => s + parseFloat(o.pipelineValue), 0);
    const avgConf      = Math.round(opps.reduce((s, o) => s + o.confidence, 0) / opps.length);
    const revForecast  = this.forecastBase.reduce((s, v) => s + v, 0);

    const set = (id, val, prefix, suffix) => {
      const el = document.getElementById(id);
      if (!el) return;
      RIOS.animateCounter(el, val, 1400, prefix || '', suffix || '');
    };

    set('kpi-signals',       signals.length);
    set('kpi-opportunities', opps.length);
    set('kpi-pipeline',      parseFloat(pipeline.toFixed(1)), '₹', ' Cr');
    set('kpi-revenue',       parseFloat(revForecast.toFixed(1)), '₹', ' Cr');
    set('kpi-confidence',    avgConf, '', '%');
    set('kpi-reports',       reports.length);
  },

  renderRecommended(opps) {
    const top = [...opps].sort((a, b) => b.score - a.score)[0];
    if (!top) return;

    const card = document.getElementById('rec-opp-card');
    if (!card) return;

    card.innerHTML = `
      <div class="rec-header">
        <div class="rec-tag"><i class="fas fa-star"></i> Top Recommendation</div>
        <div class="rec-score-badge">${top.score}<span>/100</span></div>
      </div>
      <div class="rec-name">${top.name}</div>
      <div class="rec-industry"><i class="fas fa-industry" style="color:var(--gold-dim);margin-right:5px"></i>${top.industry} · ${top.region}</div>
      <div class="rec-metrics">
        <div>
          <div class="rec-metric-label">Pipeline Value</div>
          <div class="rec-metric-value gold">₹${top.pipelineValue} Cr</div>
        </div>
        <div>
          <div class="rec-metric-label">Confidence</div>
          <div class="rec-metric-value">${top.confidence}%</div>
        </div>
        <div>
          <div class="rec-metric-label">Revenue Window</div>
          <div class="rec-metric-value">${top.revenueWindow}</div>
        </div>
      </div>
      <div class="rec-asset">
        <div>
          <div class="rec-asset-label">Recommended Servixo Solution</div>
          <div class="rec-asset-name">${top.recommendedAsset.name}</div>
        </div>
        <div class="rec-asset-price">${top.recommendedAsset.price}</div>
      </div>
      <div class="rec-actions">
        <a href="opportunity-detail.html?id=${top.id}" class="btn btn-primary btn-sm">
          <i class="fas fa-arrow-right"></i> View Opportunity
        </a>
        <a href="reports.html" class="btn btn-outline btn-sm">
          <i class="fas fa-file-alt"></i> Generate Report
        </a>
      </div>`;
  },

  renderSignalFeed(signals) {
    const el = document.getElementById('signal-feed');
    if (!el) return;

    const catColors = {
      DATA:          { cls: 'gov',        icon: 'database' },
      AI:            { cls: 'compliance', icon: 'robot' },
      CYBER:         { cls: 'critical',   icon: 'shield-alt' },
      ESG:           { cls: 'low',        icon: 'leaf' },
      Government:    { cls: 'gov',        icon: 'landmark' },
      Healthcare:    { cls: 'monitor',    icon: 'heartbeat' },
      Education:     { cls: 'low',        icon: 'graduation-cap' },
      BFSI:          { cls: 'compliance', icon: 'university' },
      Manufacturing: { cls: 'gov',        icon: 'industry' },
      Privacy:       { cls: 'compliance', icon: 'user-shield' },
      Finance:       { cls: 'low',        icon: 'coins' },
    };

    const recent = [...signals]
      .sort((a, b) => new Date(b.publicationDate) - new Date(a.publicationDate))
      .slice(0, 6);

    el.innerHTML = recent.map(s => {
      const ci = catColors[s.category] || { cls: 'gov', icon: 'rss' };
      return `
        <div class="signal-feed-item" onclick="window.location='signals.html'">
          <div class="signal-icon ${ci.cls}">
            <i class="fas fa-${ci.icon}"></i>
          </div>
          <div class="signal-feed-body">
            <div class="signal-feed-title">${s.title}</div>
            <div class="signal-feed-meta">
              ${RIOS.severityBadge(s.severity)}
              <span>${s.category}</span>
              <span class="signal-feed-date">${RIOS.fmt.dateShort(s.publicationDate)}</span>
            </div>
          </div>
        </div>`;
    }).join('');
  },

  renderTopOpportunities(opps) {
    const tbody = document.getElementById('top-opps-body');
    if (!tbody) return;

    const sorted = [...opps].sort((a, b) => b.score - a.score);

    tbody.innerHTML = sorted.map((opp, i) => `
      <tr onclick="window.location='opportunity-detail.html?id=${opp.id}'" style="cursor:pointer">
        <td class="opp-rank">${i + 1}</td>
        <td>
          <div class="opp-name-cell">
            <div class="opp-name">${opp.name}</div>
            <div class="opp-industry">${opp.industry}</div>
          </div>
        </td>
        <td>
          <div class="score-cell">
            <span class="score-pill ${RIOS.scoreClass(opp.score)}">${opp.score}</span>
            <div class="score-bar">
              <div class="score-bar-fill" style="width:${opp.score}%"></div>
            </div>
          </div>
        </td>
        <td class="mono gold" style="font-family:var(--font-mono);color:var(--gold);font-weight:700">₹${opp.pipelineValue} Cr</td>
        <td>
          <div class="confidence-bar">
            <div class="confidence-track">
              <div class="confidence-fill" style="width:${opp.confidence}%"></div>
            </div>
            <span class="confidence-value">${opp.confidence}%</span>
          </div>
        </td>
        <td>${RIOS.statusBadge(opp.status)}</td>
        <td>
          <a href="opportunity-detail.html?id=${opp.id}" class="btn btn-ghost btn-sm" onclick="event.stopPropagation()" style="color:var(--gold)">
            <i class="fas fa-arrow-right"></i>
          </a>
        </td>
      </tr>`).join('');
  },

  initCharts(opps) {
    this.pipelineChart(opps);
    this.forecastChart();
    this.breakdownChart(opps);
    this.industryChart(opps);
  },

  pipelineChart(opps) {
    const ctx = document.getElementById('pipeline-chart');
    if (!ctx) return;

    /* Aggregate pipeline by industry from live data */
    const byIndustry = {};
    opps.forEach(o => {
      if (!byIndustry[o.industry]) byIndustry[o.industry] = 0;
      byIndustry[o.industry] += parseFloat(o.pipelineValue);
    });

    const labels = Object.keys(byIndustry);
    const data   = Object.values(byIndustry).map(v => parseFloat(v.toFixed(1)));

    const colors = [
      'rgba(201,168,76,0.85)',
      'rgba(59,130,246,0.85)',
      'rgba(139,92,246,0.85)',
      'rgba(34,197,94,0.85)',
      'rgba(249,115,22,0.85)',
      'rgba(20,184,166,0.85)',
      'rgba(236,72,153,0.85)',
      'rgba(239,68,68,0.85)',
    ];

    this.charts.pipeline = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{
          data,
          backgroundColor: colors.slice(0, labels.length),
          borderColor: '#09101e',
          borderWidth: 3,
          hoverOffset: 8,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '68%',
        plugins: {
          legend: { position: 'bottom', labels: { padding: 14 } },
          tooltip: {
            callbacks: {
              label: ctx => ` ₹${ctx.parsed.toFixed(1)} Cr`
            }
          }
        }
      }
    });
  },

  forecastChart() {
    const ctx = document.getElementById('forecast-chart');
    if (!ctx) return;

    const labels = ['Q3 2026', 'Q4 2026', 'Q1 2027', 'Q2 2027'];
    const base   = this.forecastBase;
    const opt    = base.map(v => parseFloat((v * 1.25).toFixed(1)));
    const cons   = base.map(v => parseFloat((v * 0.78).toFixed(1)));

    this.charts.forecast = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Optimistic',
            data: opt,
            borderColor: 'rgba(34,197,94,0.8)',
            backgroundColor: 'rgba(34,197,94,0.05)',
            borderWidth: 2,
            borderDash: [6, 3],
            tension: 0.4,
            fill: false,
            pointRadius: 3,
            pointBackgroundColor: 'rgba(34,197,94,0.9)',
          },
          {
            label: 'Base',
            data: base,
            borderColor: 'rgba(201,168,76,1)',
            backgroundColor: 'rgba(201,168,76,0.08)',
            borderWidth: 2.5,
            tension: 0.4,
            fill: true,
            pointRadius: 4,
            pointBackgroundColor: '#c9a84c',
            pointBorderColor: '#09101e',
            pointBorderWidth: 2,
          },
          {
            label: 'Conservative',
            data: cons,
            borderColor: 'rgba(59,130,246,0.7)',
            backgroundColor: 'transparent',
            borderWidth: 2,
            borderDash: [6, 3],
            tension: 0.4,
            fill: false,
            pointRadius: 3,
            pointBackgroundColor: 'rgba(59,130,246,0.9)',
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', align: 'end' },
          tooltip: {
            callbacks: {
              label: ctx => ` ${ctx.dataset.label}: ₹${ctx.parsed.y.toFixed(1)} Cr`
            }
          }
        },
        scales: {
          x: {
            grid: { color: 'rgba(24,37,64,0.8)', drawBorder: false },
            ticks: { font: { size: 11 } }
          },
          y: {
            grid: { color: 'rgba(24,37,64,0.8)', drawBorder: false },
            ticks: { callback: v => `₹${v} Cr`, font: { size: 11 } },
            beginAtZero: true
          }
        }
      }
    });
  },

  breakdownChart(opps) {
    const ctx = document.getElementById('breakdown-chart');
    if (!ctx) return;

    const sorted = [...opps].sort((a, b) => b.score - a.score);

    this.charts.breakdown = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: sorted.map(o => o.name.length > 22 ? o.name.substring(0, 20) + '…' : o.name),
        datasets: [{
          label: 'Opportunity Score',
          data: sorted.map(o => o.score),
          backgroundColor: sorted.map(o =>
            o.score >= 90 ? 'rgba(201,168,76,0.8)' :
            o.score >= 80 ? 'rgba(34,197,94,0.7)' :
            'rgba(59,130,246,0.7)'
          ),
          borderColor: sorted.map(o =>
            o.score >= 90 ? 'rgba(201,168,76,1)' :
            o.score >= 80 ? 'rgba(34,197,94,1)' :
            'rgba(59,130,246,1)'
          ),
          borderWidth: 1,
          borderRadius: 4,
          borderSkipped: false,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y',
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: ctx => ` Score: ${ctx.parsed.x}` } }
        },
        scales: {
          x: {
            grid: { color: 'rgba(24,37,64,0.8)', drawBorder: false },
            min: 60, max: 100,
            ticks: { font: { size: 11 } }
          },
          y: {
            grid: { display: false },
            ticks: { font: { size: 10 } }
          }
        }
      }
    });
  },

  industryChart(opps) {
    const ctx = document.getElementById('industry-chart');
    if (!ctx) return;

    const map = {};
    opps.forEach(o => {
      if (!map[o.industry]) map[o.industry] = { count: 0, score: 0 };
      map[o.industry].count++;
      map[o.industry].score += o.score;
    });

    const labels    = Object.keys(map);
    const avgScores = labels.map(l => Math.round(map[l].score / map[l].count));

    this.charts.industry = new Chart(ctx, {
      type: 'radar',
      data: {
        labels,
        datasets: [{
          label: 'Avg. Opportunity Score',
          data: avgScores,
          backgroundColor: 'rgba(201,168,76,0.1)',
          borderColor: 'rgba(201,168,76,0.8)',
          pointBackgroundColor: '#c9a84c',
          pointBorderColor: '#09101e',
          pointBorderWidth: 2,
          pointRadius: 4,
          borderWidth: 2,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          r: {
            backgroundColor: 'transparent',
            grid: { color: 'rgba(24,37,64,0.9)' },
            angleLines: { color: 'rgba(24,37,64,0.9)' },
            pointLabels: { font: { size: 11 }, color: '#7d95b0' },
            ticks: {
              backdropColor: 'transparent',
              color: '#374f68',
              font: { size: 10 },
              stepSize: 20
            },
            min: 50,
            max: 100,
          }
        }
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => Dashboard.init());
