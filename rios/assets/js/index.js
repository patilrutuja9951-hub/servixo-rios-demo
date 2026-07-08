/* ==========================================================================
   RIOS — Entry Page · index.js
   Servixo Intelligence · Version 1.1
   ========================================================================== */

/* --------------------------------------------------------------------------
   Live clock in hero panel
   -------------------------------------------------------------------------- */
function tickClock() {
  const el = document.getElementById('panel-time');
  if (!el) return;
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  el.textContent = `${h}:${m}:${s} IST`;
}
tickClock();
setInterval(tickClock, 1000);


/* --------------------------------------------------------------------------
   Load live counts from JSON data
   -------------------------------------------------------------------------- */
async function loadLiveCounts() {
  try {
    const [sigRes, oppRes, repRes] = await Promise.all([
      fetch('data/signals.json'),
      fetch('data/opportunities.json'),
      fetch('data/reports.json'),
    ]);

    const signals = sigRes.ok ? await sigRes.json() : [];
    const opps    = oppRes.ok ? await oppRes.json() : [];
    const reports = repRes.ok ? await repRes.json() : [];

    const pipeline   = opps.reduce((s, o) => s + parseFloat(o.pipelineValue || 0), 0);
    const avgConf    = opps.length
      ? Math.round(opps.reduce((s, o) => s + (o.confidence || 0), 0) / opps.length)
      : 89;

    // Panel values
    setPanel('pv-signals', `${signals.length} active`);
    setPanel('pv-opps',    `${opps.length} identified`);
    setPanel('pv-pipe',    `₹${pipeline.toFixed(1)} Cr`);
    setPanel('pv-conf',    `${avgConf}%`);
    setPanel('pv-reports', `${reports.length} ready`);

    // Engine stat overrides
    setText('es-signals', signals.length);
    setText('es-opps',    opps.length);
    setText('es-pipe',    `₹${pipeline.toFixed(0)} Cr`);
    setText('es-conf',    `${avgConf}%`);
    setText('es-reports', reports.length);

    // Kick off metric strip counters with live values
    kickCounters({ signals: signals.length, opps: opps.length, pipeline, avgConf });

  } catch (e) {
    // Fallback to PRD values
    kickCounters({ signals: 12, opps: 8, pipeline: 220, avgConf: 89 });

    setPanel('pv-signals', '12 active');
    setPanel('pv-opps',    '8 identified');
    setPanel('pv-pipe',    '₹220.0 Cr');
    setPanel('pv-conf',    '89%');
    setPanel('pv-reports', '6 ready');
  }
}

function setPanel(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}


/* --------------------------------------------------------------------------
   Metric strip counter animation
   -------------------------------------------------------------------------- */
function kickCounters(data) {
  const items = document.querySelectorAll('.metric-val[data-target]');
  items.forEach(el => {
    const raw    = el.dataset.target;
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const target = parseFloat(raw);
    animateNum(el, target, prefix, suffix, 1800);
  });
}

function animateNum(el, target, prefix, suffix, dur) {
  const start = performance.now();
  (function step(now) {
    const p   = Math.min((now - start) / dur, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    const cur  = target % 1 === 0
      ? Math.round(target * ease)
      : (target * ease).toFixed(1);
    el.textContent = prefix + cur + suffix;
    if (p < 1) requestAnimationFrame(step);
  })(start);
}


/* --------------------------------------------------------------------------
   Scroll reveal
   -------------------------------------------------------------------------- */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el       = entry.target;
    const siblings = Array.from(el.parentElement.querySelectorAll('.reveal'));
    const idx      = siblings.indexOf(el);
    const delay    = prefersReducedMotion ? 0 : idx * 90;
    setTimeout(() => el.classList.add('visible'), delay);
    revealObs.unobserve(el);
  });
}, { threshold: 0.10, rootMargin: '0px 0px -32px 0px' });

if (prefersReducedMotion) {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
} else {
  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));
}


/* --------------------------------------------------------------------------
   Metrics strip counter — trigger when strip scrolls into view
   -------------------------------------------------------------------------- */
let metricsTriggered = false;
const metricsObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !metricsTriggered) {
      metricsTriggered = true;
      kickCounters({});
      metricsObs.disconnect();
    }
  });
}, { threshold: 0.5 });

const strip = document.getElementById('metrics-strip');
if (strip) metricsObs.observe(strip);


/* --------------------------------------------------------------------------
   Nav scroll class + hamburger
   -------------------------------------------------------------------------- */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 24);
}, { passive: true });

const hamburger = document.getElementById('nav-hamburger');
const mobileMenu = document.getElementById('nav-mobile');

hamburger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', open);
});

mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
  });
});


/* --------------------------------------------------------------------------
   Smooth scroll for internal anchors
   -------------------------------------------------------------------------- */
document.querySelectorAll('a[href^="#"], .scroll-link').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (!href || !href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* --------------------------------------------------------------------------
   Score ring animation (SVG stroke-dashoffset)
   -------------------------------------------------------------------------- */
const ringObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('.ring-fill').forEach(circle => {
      const pct = parseFloat(circle.style.getPropertyValue('--pct') || circle.dataset.pct || 0);
      const circumference = 2 * Math.PI * 24;
      circle.style.strokeDashoffset = circumference * (1 - pct);
    });
    ringObs.unobserve(entry.target);
  });
}, { threshold: 0.4 });

document.querySelectorAll('.opp-card').forEach(card => ringObs.observe(card));


/* --------------------------------------------------------------------------
   Live intelligence feed ticker (rotates messages every 4s)
   -------------------------------------------------------------------------- */
const feedMessages = [
  { ts: '09:14:22', msg: 'Signal SIG-005 matched BFSI compliance window', hi: false },
  { ts: '09:11:07', msg: 'OPP-001 score updated → 94/100', hi: false },
  { ts: '09:08:44', msg: 'REP-002 boardroom brief generated', hi: false },
  { ts: '09:06:19', msg: 'New Tier 1 signal detected — MeitY circular', hi: true },
  { ts: '09:03:52', msg: 'OPP-008 pipeline confirmed ₹35.2 Cr', hi: false },
  { ts: '09:01:30', msg: 'Aarav Mehta generated intelligence report', hi: false },
  { ts: '08:58:14', msg: 'Smart City RFP pre-qual notice detected', hi: true },
  { ts: '08:55:40', msg: 'REP-001 viewed — National Data Infrastructure', hi: false },
];

const feedEl = document.getElementById('panel-feed');
let feedIdx  = 0;

function rotateFeed() {
  if (!feedEl) return;
  const lines = feedEl.querySelectorAll('.feed-line');
  if (!lines.length) return;

  // Shift messages up
  for (let i = 0; i < lines.length - 1; i++) {
    const next = lines[i + 1];
    lines[i].querySelector('.feed-ts').textContent  = next.querySelector('.feed-ts').textContent;
    lines[i].querySelector('.feed-msg').textContent = next.querySelector('.feed-msg').textContent;
    lines[i].classList.remove('highlight');
    if (next.classList.contains('highlight')) lines[i].classList.add('highlight');
  }

  // New message at bottom
  feedIdx = (feedIdx + 1) % feedMessages.length;
  const msg = feedMessages[feedIdx];
  const last = lines[lines.length - 1];
  last.querySelector('.feed-ts').textContent  = msg.ts;
  last.querySelector('.feed-msg').textContent = msg.msg;
  last.classList.toggle('highlight', msg.hi);
}

setInterval(rotateFeed, 4000);


/* --------------------------------------------------------------------------
   Init
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', loadLiveCounts);
