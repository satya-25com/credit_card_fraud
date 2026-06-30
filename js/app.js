/* ============================================================
   CORE UTILITIES
============================================================ */
// Toast
function toast(title, msg, type = 'info') {
  const icons = { success: 'bi-check-circle-fill', danger: 'bi-x-circle-fill', warning: 'bi-exclamation-triangle-fill', info: 'bi-info-circle-fill' };
  const colors = { success: '#10b981', danger: '#ef4444', warning: '#f59e0b', info: '#3b82f6' };
  const el = document.createElement('div');
  el.className = `toast-item ${type}`;
  el.innerHTML = `<i class="bi ${icons[type]}" style="color:${colors[type]};font-size:1.1rem;flex-shrink:0;margin-top:2px"></i><div><div style="font-size:.82rem;font-weight:600;color:#e2e8f0">${title}</div><div style="font-size:.76rem;color:#94a3b8">${msg}</div></div><button onclick="this.parentElement.remove()" style="background:none;border:none;color:#64748b;margin-left:auto;cursor:pointer">×</button>`;
  document.getElementById('toastWrap').appendChild(el);
  setTimeout(() => el.remove(), 4500);
}

// Clock
function clock() { const n = new Date(); document.getElementById('liveClock').textContent = n.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) + ' ' + n.toLocaleTimeString('en-US', { hour12: true }); }
clock(); setInterval(clock, 1000);

// Theme toggle (simple)
let isDark = true;
function toggleTheme() {
  isDark = !isDark;
  document.body.style.background = isDark ? '#0a0a1a' : '#f0f4ff';
  document.body.style.color = isDark ? '#e2e8f0' : '#1e293b';
  document.getElementById('themeBtn').innerHTML = isDark ? '<i class="bi bi-moon-stars-fill"></i>' : '<i class="bi bi-sun-fill"></i>';
}

// Sidebar toggle
function toggleSidebar() { document.getElementById('sidebar').classList.toggle('collapsed'); }

// Scroll top
window.addEventListener('scroll', () => {
  const btn = document.getElementById('scrollTop');
  btn.style.display = window.scrollY > 300 ? 'flex' : 'none';
});

// Random helpers
function ri(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
function rf(a, b) { return (Math.random() * (b - a) + a).toFixed(2); }
function maskCard(n) { return '•••• •••• •••• ' + n.slice(-4); }
function animCount(el, target, dur = 1200, pre = '', suf = '') {
  const t0 = performance.now();
  function tick(ts) { const p = Math.min((ts - t0) / dur, 1), v = Math.floor((1 - Math.pow(1 - p, 3)) * target);
    el.textContent = pre + v.toLocaleString() + suf; if (p < 1) requestAnimationFrame(tick);
    else el.textContent = pre + target.toLocaleString() + suf; }
  requestAnimationFrame(tick);
}

/* ============================================================
   DUMMY DATA
============================================================ */
const CUSTOMERS = ['Emma Johnson', 'Liam Williams', 'Olivia Brown', 'Noah Davis', 'Sophia Wilson', 'James Miller', 'Isabella Moore', 'Logan Taylor', 'Mia Anderson', 'Charlotte Thomas', 'Ethan Jackson', 'Ava White', 'Mason Harris', 'Amelia Martin', 'Oliver Martinez'];
const MERCHANTS = ['Amazon', 'Walmart', 'Apple Store', 'Netflix', 'Uber', "McDonald's", 'Target', 'Best Buy', 'Starbucks', 'Delta Airlines', 'Shell Gas', 'CVS Pharmacy', 'Home Depot', 'Nike', 'PayPal'];
const CATS = ['Online Shopping', 'Retail', 'ATM Withdrawal', 'Travel', 'Dining', 'Gas & Fuel', 'Healthcare', 'Entertainment'];
const CITIES = ['New York', 'Los Angeles', 'London', 'Mumbai', 'Dubai', 'Lagos', 'Moscow', 'São Paulo', 'Tokyo', 'Sydney', 'Paris', 'Berlin'];
const CTRY = ['USA', 'USA', 'UK', 'India', 'UAE', 'Nigeria', 'Russia', 'Brazil', 'Japan', 'Australia', 'France', 'Germany'];
const CARDS = ['Visa', 'Mastercard', 'Amex', 'Discover'];
const DEVICES = ['iPhone 14', 'Samsung S23', 'MacBook Pro', 'Windows PC', 'Android'];
const BROWSERS = ['Chrome', 'Safari', 'Firefox', 'Edge', 'Samsung Browser'];

const TXNS = Array.from({ length: 200 }, (_, i) => {
  const risk = ri(1, 100);
  const ci = ri(0, CITIES.length - 1);
  const d = new Date(Date.now() - ri(0, 7 * 86400000));
  return {
    id: 'TXN-' + String(10000 + i).padStart(5, '0'),
    customer: CUSTOMERS[ri(0, CUSTOMERS.length - 1)],
    card: '4' + Array.from({ length: 15 }, () => ri(0, 9)).join(''),
    merchant: MERCHANTS[ri(0, MERCHANTS.length - 1)],
    cat: CATS[ri(0, CATS.length - 1)],
    amount: parseFloat(rf(5, 2000)),
    date: d.toLocaleDateString('en-US'),
    time: d.toLocaleTimeString('en-US'),
    city: CITIES[ci], country: CTRY[ci] || 'USA',
    device: DEVICES[ri(0, DEVICES.length - 1)],
    browser: BROWSERS[ri(0, BROWSERS.length - 1)],
    ip: Array.from({ length: 4 }, () => ri(1, 254)).join('.'),
    cardType: CARDS[ri(0, CARDS.length - 1)],
    risk,
    fraudProb: risk > 60 ? parseFloat((risk * 0.9).toFixed(1)) : parseFloat((risk * 0.3).toFixed(1)),
    status: risk > 75 ? 'Fraud' : risk > 60 ? 'Review' : risk > 45 ? 'Pending' : 'Genuine'
  };
});

function riskColor(s) { return s < 30 ? '#10b981' : s < 60 ? '#f59e0b' : '#ef4444'; }
function riskLabel(s) { return s < 30 ? 'Low' : s < 60 ? 'Medium' : 'High'; }

/* ============================================================
   PAGE ROUTER
============================================================ */
let liveTimer = null;
function showPage(page) {
  clearInterval(liveTimer);
  document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
  const active = document.querySelector(`.menu-item[onclick*="'${page}'"]`);
  if (active) active.classList.add('active');
  const pages = { dashboard: pageDashboard, transactions: pageTransactions, fraud: pageFraud, monitoring: pageMonitoring, analytics: pageAnalytics, customers: pageCustomers, cards: pageCards, reports: pageReports, notifications: pageNotifications, settings: pageSettings, help: pageHelp };
  const fn = pages[page];
  if (fn) fn();
}

/* ============================================================
   CHART DEFAULTS
============================================================ */
Chart.defaults.font.family = "'Poppins',sans-serif";
Chart.defaults.color = '#94a3b8';
Chart.defaults.borderColor = 'rgba(255,255,255,.06)';
const TT = { backgroundColor: 'rgba(10,10,26,.95)', borderColor: 'rgba(255,255,255,.1)', borderWidth: 1, padding: 10, cornerRadius: 8 };
const charts = {};
function mkChart(id, cfg) {
  if (charts[id]) { charts[id].destroy(); delete charts[id]; }
  const el = document.getElementById(id); if (!el) return;
  charts[id] = new Chart(el, cfg); return charts[id];
}

function gradFill(ctx, c1, c2) {
  const g = ctx.createLinearGradient(0, 0, 0, 280);
  g.addColorStop(0, c1); g.addColorStop(1, c2); return g;
}


/* ============================================================
   DASHBOARD PAGE
============================================================ */
function pageDashboard() {
  const fraudCount = TXNS.filter(t => t.status === 'Fraud').length;
  const genuineCount = TXNS.filter(t => t.status === 'Genuine').length;
  const totalAmt = TXNS.reduce((s, t) => s + t.amount, 0);
  const stats = [
    { id: 's1', label: 'Total Transactions', val: TXNS.length, pre: '', suf: '', icon: 'bi-arrow-left-right', ic: '#6366f1', trend: '+12.4%', up: true, prog: 78 },
    { id: 's2', label: 'Fraud Transactions', val: fraudCount, pre: '', suf: '', icon: 'bi-shield-x', ic: '#ef4444', trend: '+3.2%', up: false, prog: 24 },
    { id: 's3', label: 'Genuine Transactions', val: genuineCount, pre: '', suf: '', icon: 'bi-shield-check', ic: '#10b981', trend: '+13%', up: true, prog: 92 },
    { id: 's4', label: 'Fraud %', val: (fraudCount / TXNS.length * 100).toFixed(1), pre: '', suf: '%', icon: 'bi-pie-chart-fill', ic: '#f59e0b', trend: '-0.1%', up: true, prog: 6 },
    { id: 's5', label: 'AI Accuracy', val: 98.4, pre: '', suf: '%', icon: 'bi-robot', ic: '#6366f1', trend: '+0.6%', up: true, prog: 98 },
    { id: 's6', label: "Today's Txns", val: ri(400, 600), pre: '', suf: '', icon: 'bi-calendar-check', ic: '#06b6d4', trend: '+18%', up: true, prog: 62 },
    { id: 's7', label: 'Total Customers', val: 124680, pre: '', suf: '', icon: 'bi-people-fill', ic: '#a855f7', trend: '+5.7%', up: true, prog: 71 },
    { id: 's8', label: 'Total Revenue', val: Math.floor(totalAmt), pre: '$', suf: '', icon: 'bi-graph-up-arrow', ic: '#10b981', trend: '+22%', up: true, prog: 84 },
    { id: 's9', label: 'Avg Transaction', val: Math.floor(totalAmt / TXNS.length), pre: '$', suf: '', icon: 'bi-cash-stack', ic: '#3b82f6', trend: '+2.8%', up: true, prog: 57 },
    { id: 's10', label: 'Blocked Cards', val: 128, pre: '', suf: '', icon: 'bi-credit-card-2-back', ic: '#ef4444', trend: '+1.4%', up: false, prog: 13 },
    { id: 's11', label: 'Pending Reviews', val: 342, pre: '', suf: '', icon: 'bi-hourglass-split', ic: '#f59e0b', trend: '+8%', up: false, prog: 34 },
    { id: 's12', label: 'System Health', val: 99.8, pre: '', suf: '%', icon: 'bi-activity', ic: '#10b981', trend: '0%', up: true, prog: 99 },
  ];

  document.getElementById('pageBody').innerHTML = `
    <div class="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
      <div>
        <h5 class="fw-700 mb-0">Dashboard Overview</h5>
        <small style="color:#64748b">Real-time fraud detection analytics</small>
      </div>
      <div style="display:flex;align-items:center;gap:8px">
        <span class="live-dot"></span>
        <span style="font-size:.78rem;color:#94a3b8">Live Updates</span>
        <span style="background:rgba(16,185,129,.15);color:#34d399;padding:2px 8px;border-radius:20px;font-size:.72rem;font-weight:600">AI Active</span>
      </div>
    </div>

    <!-- Stat Cards -->
    <div class="row g-3 mb-3">
      ${stats.map(s => `
      <div class="col-6 col-md-4 col-lg-3 col-xl-2">
        <div class="stat-card">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <div class="stat-icon" style="background:${s.ic}22"><i class="bi ${s.icon}" style="color:${s.ic}"></i></div>
            <span class="stat-trend ${s.up ? 'trend-up' : 'trend-down'}">${s.trend}</span>
          </div>
          <div class="stat-value" id="${s.id}">${s.pre}${s.val}${s.suf}</div>
          <div class="stat-label">${s.label}</div>
          <div class="prog-bar mt-2"><div class="prog-fill" style="width:0%;background:${s.ic}" id="p${s.id}"></div></div>
        </div>
      </div>`).join('')}
    </div>

    <!-- Charts Row 1 -->
    <div class="row g-3 mb-3">
      <div class="col-12 col-lg-8">
        <div class="chart-box">
          <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
            <div class="chart-title mb-0"><i class="bi bi-graph-up text-primary"></i> Fraud Trend Analysis</div>
            <div class="d-flex gap-1">
              <button class="btn btn-sm btn-glass active" onclick="switchTrend('monthly',this)">Monthly</button>
              <button class="btn btn-sm btn-glass" onclick="switchTrend('weekly',this)">Weekly</button>
              <button class="btn btn-sm btn-glass" onclick="switchTrend('daily',this)">Daily</button>
            </div>
          </div>
          <div class="chart-wrap" style="height:250px"><canvas id="trendChart"></canvas></div>
        </div>
      </div>
      <div class="col-12 col-lg-4">
        <div class="chart-box h-100">
          <div class="chart-title"><i class="bi bi-pie-chart-fill" style="color:#a855f7"></i> Transaction Categories</div>
          <div class="chart-wrap" style="height:220px"><canvas id="catChart"></canvas></div>
        </div>
      </div>
    </div>

    <!-- Charts Row 2 -->
    <div class="row g-3 mb-3">
      <div class="col-12 col-md-6 col-lg-3">
        <div class="chart-box">
          <div class="chart-title"><i class="bi bi-credit-card" style="color:#3b82f6"></i> Card Types</div>
          <div class="chart-wrap" style="height:200px"><canvas id="cardChart"></canvas></div>
        </div>
      </div>
      <div class="col-12 col-md-6 col-lg-3">
        <div class="chart-box">
          <div class="chart-title"><i class="bi bi-reception-4" style="color:#f59e0b"></i> Risk Factors</div>
          <div class="chart-wrap" style="height:200px"><canvas id="radarChart"></canvas></div>
        </div>
      </div>
      <div class="col-12 col-md-6 col-lg-3">
        <div class="chart-box">
          <div class="chart-title"><i class="bi bi-bar-chart-fill text-success"></i> Fraud vs Genuine</div>
          <div class="chart-wrap" style="height:200px"><canvas id="barChart"></canvas></div>
        </div>
      </div>
      <div class="col-12 col-md-6 col-lg-3">
        <div class="chart-box">
          <div class="chart-title"><i class="bi bi-clock-history" style="color:#06b6d4"></i> Hourly Fraud</div>
          <div class="chart-wrap" style="height:200px"><canvas id="hourChart"></canvas></div>
        </div>
      </div>
    </div>

    <!-- Charts Row 3 -->
    <div class="row g-3 mb-3">
      <div class="col-12 col-lg-6">
        <div class="chart-box">
          <div class="chart-title"><i class="bi bi-geo-alt-fill text-danger"></i> Top Fraud Locations</div>
          <div class="chart-wrap" style="height:220px"><canvas id="locChart"></canvas></div>
        </div>
      </div>
      <div class="col-12 col-lg-6">
        <div class="chart-box">
          <div class="chart-title"><i class="bi bi-calendar3 text-primary"></i> Daily Volume (24h)</div>
          <div class="chart-wrap" style="height:220px"><canvas id="dailyChart"></canvas></div>
        </div>
      </div>
    </div>

    <!-- Recent Transactions -->
    <div class="tbl-wrap">
      <div class="tbl-head">
        <span style="font-size:.88rem;font-weight:600"><i class="bi bi-clock-history me-2 text-primary"></i>Recent Transactions</span>
        <button class="btn btn-sm btn-glass" onclick="showPage('transactions')">View All <i class="bi bi-arrow-right ms-1"></i></button>
      </div>
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>ID</th><th>Customer</th><th>Merchant</th><th>Amount</th><th>Status</th><th>Risk</th></tr></thead>
          <tbody>${TXNS.slice(0, 8).map(t => `<tr>
            <td style="color:#818cf8;font-family:monospace">${t.id}</td>
            <td style="font-weight:500;color:#e2e8f0">${t.customer}</td>
            <td>${t.merchant}</td>
            <td style="font-weight:600;color:#e2e8f0">$${t.amount.toFixed(2)}</td>
            <td><span class="badge-status s-${t.status.toLowerCase()}">${t.status}</span></td>
            <td><div style="display:flex;align-items:center;gap:6px"><div class="risk-bar"><div class="risk-fill" style="width:${t.risk}%;background:${riskColor(t.risk)}"></div></div><span style="font-size:.7rem;color:${riskColor(t.risk)}">${t.risk}</span></div></td>
          </tr>`).join('')}</tbody>
        </table>
      </div>
    </div>
  `;

  // Animate counters
  stats.forEach(s => {
    const el = document.getElementById(s.id);
    if (!el) return;
    if (typeof s.val === 'number' && Number.isInteger(s.val) && s.val > 100) animCount(el, s.val, 1400, s.pre, s.suf);
    setTimeout(() => { const p = document.getElementById('p' + s.id); if (p) p.style.width = s.prog + '%'; }, 300);
  });

  // Draw charts after paint
  requestAnimationFrame(() => requestAnimationFrame(() => {
    drawTrendChart('monthly');
    drawCatChart();
    drawCardChart();
    drawRadarChart();
    drawBarChart();
    drawHourChart();
    drawLocChart();
    drawDailyChart();
  }));
}

function drawTrendChart(period) {
  const el = document.getElementById('trendChart'); if (!el) return;
  const ctx = el.getContext('2d');
  const data = { monthly: { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], fraud: [142, 168, 195, 178, 221, 198, 245, 267, 231, 289, 312, 298], genuine: [1820, 1950, 2100, 1980, 2300, 2150, 2450, 2380, 2200, 2600, 2750, 2840] }, weekly: { labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12'], fraud: [32, 41, 38, 51, 47, 55, 62, 58, 71, 68, 78, 82], genuine: [380, 420, 400, 510, 470, 550, 620, 580, 710, 680, 780, 820] }, daily: { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], fraud: [48, 52, 61, 45, 58, 38, 29], genuine: [480, 520, 610, 450, 580, 380, 290] } };
  const d = data[period];
  mkChart('trendChart', { type: 'line', data: { labels: d.labels, datasets: [
    { label: 'Fraud', data: d.fraud, borderColor: '#ef4444', backgroundColor: gradFill(ctx, 'rgba(239,68,68,.4)', 'rgba(239,68,68,.02)'), borderWidth: 2.5, fill: true, tension: 0.4, pointRadius: 3, pointHoverRadius: 6, pointBackgroundColor: '#ef4444' },
    { label: 'Genuine', data: d.genuine, borderColor: '#10b981', backgroundColor: gradFill(ctx, 'rgba(16,185,129,.3)', 'rgba(16,185,129,.02)'), borderWidth: 2.5, fill: true, tension: 0.4, pointRadius: 3, pointHoverRadius: 6, pointBackgroundColor: '#10b981', yAxisID: 'y1' }
  ] }, options: { responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false }, plugins: { legend: { position: 'top', labels: { usePointStyle: true, padding: 14, font: { size: 11 } } }, tooltip: TT }, scales: { x: { grid: { color: 'rgba(255,255,255,.04)' }, ticks: { font: { size: 10 } } }, y: { grid: { color: 'rgba(255,255,255,.04)' }, ticks: { font: { size: 10 } } }, y1: { position: 'right', grid: { drawOnChartArea: false }, ticks: { font: { size: 10 } } } }, animation: { duration: 800 } } });
}

function switchTrend(period, btn) {
  document.querySelectorAll('[onclick*="switchTrend"]').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  drawTrendChart(period);
}

function drawCatChart() {
  mkChart('catChart', { type: 'doughnut', data: { labels: ['Retail', 'Online', 'ATM', 'POS', 'Dining', 'Travel', 'Gas', 'Health'], datasets: [{ data: [28, 22, 15, 12, 9, 6, 5, 3], backgroundColor: ['#6366f1', '#a855f7', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#ec4899'], borderColor: 'rgba(10,10,26,.8)', borderWidth: 3, hoverOffset: 6 }] }, options: { responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { position: 'right', labels: { usePointStyle: true, padding: 10, font: { size: 10 } } }, tooltip: TT }, animation: { duration: 800 } } });
}

function drawCardChart() {
  mkChart('cardChart', { type: 'pie', data: { labels: ['Visa', 'Mastercard', 'Amex', 'Discover'], datasets: [{ data: [38, 29, 18, 15], backgroundColor: ['#1a1aff', '#eb001b', '#2e77bc', '#ff6600'], borderColor: 'rgba(10,10,26,.8)', borderWidth: 3, hoverOffset: 6 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { usePointStyle: true, padding: 8, font: { size: 10 } } }, tooltip: TT }, animation: { duration: 800 } } });
}

function drawRadarChart() {
  mkChart('radarChart', { type: 'radar', data: { labels: ['Velocity', 'Location', 'Amount', 'Device', 'Time', 'CVV', 'Logins'], datasets: [{ label: 'This Month', data: [75, 62, 88, 45, 71, 55, 68], backgroundColor: 'rgba(99,102,241,.2)', borderColor: '#6366f1', borderWidth: 2, pointBackgroundColor: '#6366f1', pointRadius: 4 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: TT }, scales: { r: { grid: { color: 'rgba(255,255,255,.06)' }, angleLines: { color: 'rgba(255,255,255,.06)' }, ticks: { backdropColor: 'transparent', font: { size: 9 } }, pointLabels: { font: { size: 9 }, color: '#94a3b8' } } }, animation: { duration: 800 } } });
}

function drawBarChart() {
  mkChart('barChart', { type: 'bar', data: { labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'], datasets: [{ label: 'Fraud', data: [142, 195, 221, 245, 231, 312], backgroundColor: 'rgba(239,68,68,.8)', borderRadius: 5 }, { label: 'Genuine', data: [1820, 2100, 2300, 2450, 2200, 2750], backgroundColor: 'rgba(16,185,129,.8)', borderRadius: 5 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'top', labels: { usePointStyle: true, font: { size: 10 } } }, tooltip: TT }, scales: { x: { grid: { display: false }, ticks: { font: { size: 9 } } }, y: { grid: { color: 'rgba(255,255,255,.04)' }, ticks: { font: { size: 9 } } } }, animation: { duration: 800 } } });
}

function drawHourChart() {
  const data = [2, 1, 0, 1, 3, 8, 15, 22, 28, 31, 35, 29, 27, 25, 30, 38, 45, 52, 41, 28, 18, 10, 5, 2];
  mkChart('hourChart', { type: 'bar', data: { labels: Array.from({ length: 24 }, (_, i) => i + 'h'), datasets: [{ data, backgroundColor: data.map(v => v > 30 ? 'rgba(239,68,68,.85)' : v > 15 ? 'rgba(245,158,11,.85)' : 'rgba(99,102,241,.7)'), borderRadius: 4, borderWidth: 0 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: TT }, scales: { x: { grid: { display: false }, ticks: { font: { size: 8 }, maxRotation: 0 } }, y: { grid: { color: 'rgba(255,255,255,.04)' }, ticks: { font: { size: 9 } } } }, animation: { duration: 800 } } });
}

function drawLocChart() {
  mkChart('locChart', { type: 'bar', data: { labels: ['New York', 'London', 'Lagos', 'Mumbai', 'Dubai', 'São Paulo', 'Moscow', 'Jakarta'], datasets: [{ label: 'Cases', data: [342, 289, 256, 234, 198, 187, 165, 143], backgroundColor: ['rgba(239,68,68,.85)', 'rgba(245,158,11,.85)', 'rgba(239,68,68,.75)', 'rgba(245,158,11,.75)', 'rgba(99,102,241,.85)', 'rgba(168,85,247,.85)', 'rgba(6,182,212,.85)', 'rgba(16,185,129,.8)'], borderRadius: 5, borderWidth: 0 }] }, options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: TT }, scales: { x: { grid: { color: 'rgba(255,255,255,.04)' }, ticks: { font: { size: 9 } } }, y: { grid: { display: false }, ticks: { font: { size: 10 } } } }, animation: { duration: 800 } } });
}

function drawDailyChart() {
  const el = document.getElementById('dailyChart'); if (!el) return;
  const ctx = el.getContext('2d');
  const data = [12, 8, 5, 3, 7, 15, 42, 89, 124, 156, 178, 191, 185, 172, 168, 182, 195, 213, 234, 198, 156, 102, 68, 34];
  mkChart('dailyChart', { type: 'line', data: { labels: Array.from({ length: 24 }, (_, i) => i + ':00'), datasets: [{ data, borderColor: '#6366f1', backgroundColor: gradFill(ctx, 'rgba(99,102,241,.5)', 'rgba(99,102,241,.02)'), borderWidth: 2.5, fill: true, tension: 0.4, pointRadius: 2, pointHoverRadius: 5 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: TT }, scales: { x: { grid: { color: 'rgba(255,255,255,.04)' }, ticks: { font: { size: 8 }, maxRotation: 0 } }, y: { grid: { color: 'rgba(255,255,255,.04)' }, ticks: { font: { size: 9 } } } }, animation: { duration: 800 } } });
}


/* ============================================================
   TRANSACTIONS PAGE
============================================================ */
let txFiltered = TXNS, txPage = 1, txPageSize = 15;

function pageTransactions() {
  document.getElementById('pageBody').innerHTML = `
    <div class="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
      <div><h5 class="fw-700 mb-0">Transactions</h5><small style="color:#64748b">All payment transactions</small></div>
      <div class="d-flex gap-2 flex-wrap">
        <button class="btn btn-sm btn-glass" onclick="exportCSV()"><i class="bi bi-filetype-csv me-1"></i>CSV</button>
        <button class="btn btn-sm btn-glass" onclick="window.print()"><i class="bi bi-printer me-1"></i>Print</button>
      </div>
    </div>
    <div class="glass-card mb-3">
      <div class="row g-2">
        <div class="col-12 col-md-4"><div style="position:relative"><i class="bi bi-search" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:#64748b"></i><input type="text" class="form-control glass-input ps-4" id="txSearch" placeholder="Search..." oninput="filterTx()"></div></div>
        <div class="col-6 col-md-2"><select class="form-select glass-input" id="txStat" onchange="filterTx()"><option value="">All Status</option><option>Genuine</option><option>Fraud</option><option>Pending</option><option>Review</option></select></div>
        <div class="col-6 col-md-2"><select class="form-select glass-input" id="txCard" onchange="filterTx()"><option value="">All Cards</option><option>Visa</option><option>Mastercard</option><option>Amex</option><option>Discover</option></select></div>
        <div class="col-6 col-md-2"><select class="form-select glass-input" id="txRisk" onchange="filterTx()"><option value="">All Risk</option><option value="low">Low (0-30)</option><option value="med">Medium (31-60)</option><option value="high">High (61+)</option></select></div>
        <div class="col-6 col-md-2"><select class="form-select glass-input" id="txPgSz" onchange="txPageSize=+this.value;txPage=1;renderTxTable()"><option value="10">10/page</option><option value="15" selected>15/page</option><option value="25">25/page</option><option value="50">50/page</option></select></div>
      </div>
    </div>
    <div class="tbl-wrap">
      <div class="tbl-head"><span style="font-size:.88rem;font-weight:600"><i class="bi bi-table me-2 text-primary"></i>All Transactions <span id="txCount" style="background:rgba(99,102,241,.2);color:#818cf8;padding:2px 8px;border-radius:20px;font-size:.72rem">${TXNS.length}</span></span></div>
      <div class="table-responsive"><table class="data-table"><thead><tr>
        <th onclick="sortTx('id')">TX ID</th><th onclick="sortTx('customer')">Customer</th>
        <th>Card</th><th onclick="sortTx('merchant')">Merchant</th><th>Category</th>
        <th onclick="sortTx('amount')">Amount</th><th>Date</th><th>City</th>
        <th>Card Type</th><th onclick="sortTx('risk')">Risk</th><th onclick="sortTx('status')">Status</th><th>Action</th>
      </tr></thead><tbody id="txBody"></tbody></table></div>
      <div style="padding:12px 16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">
        <span id="txInfo" style="font-size:.76rem;color:#64748b"></span>
        <div id="txPag" style="display:flex;gap:4px"></div>
      </div>
    </div>`;
  txFiltered = [...TXNS]; txPage = 1; renderTxTable();
}

function filterTx() {
  const q = (document.getElementById('txSearch')?.value || '').toLowerCase();
  const st = document.getElementById('txStat')?.value || '';
  const ct = document.getElementById('txCard')?.value || '';
  const ri = document.getElementById('txRisk')?.value || '';
  txFiltered = TXNS.filter(t => {
    const mq = !q || [t.id, t.customer, t.merchant, t.cat, t.city, t.country, t.cardType].some(f => f.toLowerCase().includes(q));
    const ms = !st || t.status === st;
    const mc = !ct || t.cardType === ct;
    const mr = !ri || (ri === 'low' && t.risk <= 30) || (ri === 'med' && t.risk > 30 && t.risk <= 60) || (ri === 'high' && t.risk > 60);
    return mq && ms && mc && mr;
  });
  txPage = 1; renderTxTable();
}

let sortDir = 1, sortBy = 'id';
function sortTx(col) {
  sortDir = sortBy === col ? -sortDir : 1;
  sortBy = col;
  txFiltered.sort((a, b) => {
    const v1 = a[col], v2 = b[col];
    if (typeof v1 === 'number') return (v1 - v2) * sortDir;
    return v1.localeCompare(v2) * sortDir;
  });
  renderTxTable();
}

function renderTxTable() {
  const body = document.getElementById('txBody');
  const start = (txPage - 1) * txPageSize;
  const items = txFiltered.slice(start, start + txPageSize);
  body.innerHTML = items.map(t => `<tr>
    <td style="color:#818cf8;font-family:monospace;cursor:pointer" onclick="viewTx('${t.id}')">${t.id}</td>
    <td style="font-weight:500;color:#e2e8f0">${t.customer}</td>
    <td>${maskCard(t.card)}</td>
    <td>${t.merchant}</td>
    <td>${t.cat}</td>
    <td style="font-weight:600;color:#e2e8f0">$${t.amount.toFixed(2)}</td>
    <td>${t.date} ${t.time}</td>
    <td>${t.city}, ${t.country}</td>
    <td>${t.cardType}</td>
    <td><div style="display:flex;align-items:center;gap:6px"><div class="risk-bar"><div class="risk-fill" style="width:${t.risk}%;background:${riskColor(t.risk)}"></div></div><span style="font-size:.72rem;color:${riskColor(t.risk)}">${riskLabel(t.risk)} (${t.risk})</span></div></td>
    <td><span class="badge-status s-${t.status.toLowerCase()}">${t.status}</span></td>
    <td><button class="btn btn-sm btn-glass" onclick="viewTx('${t.id}')"><i class="bi bi-eye"></i></button></td>
  </tr>`).join('');

  const total = txFiltered.length;
  const totalPages = Math.ceil(total / txPageSize);
  document.getElementById('txCount').textContent = total;
  document.getElementById('txInfo').textContent = `Showing ${start + 1}–${Math.min(start + txPageSize, total)} of ${total}`;
  document.getElementById('txPag').innerHTML = `
    <button class="btn btn-sm btn-glass" ${txPage === 1 ? 'disabled' : ''} onclick="txPage--;renderTxTable()">Prev</button>
    <span class="px-2" style="color:#94a3b8;font-size:.8rem">Page ${txPage}/${totalPages}</span>
    <button class="btn btn-sm btn-glass" ${txPage === totalPages ? 'disabled' : ''} onclick="txPage++;renderTxTable()">Next</button>
  `;
}

function viewTx(id) {
  const t = TXNS.find(x => x.id === id); if (!t) return;
  document.getElementById('pageBody').innerHTML = `
    <div class="d-flex align-items-center gap-2 mb-3">
      <button class="btn btn-sm btn-glass" onclick="showPage('transactions')"><i class="bi bi-arrow-left"></i></button>
      <h5 class="fw-700 mb-0">Transaction ${t.id}</h5>
      <span class="badge-status s-${t.status.toLowerCase()} ms-auto">${t.status}</span>
    </div>
    <div class="row g-3">
      <div class="col-12 col-lg-4">
        <div class="glass-card">
          <h6 style="font-weight:700;margin-bottom:14px"><i class="bi bi-person me-2 text-primary"></i>Customer</h6>
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px"><img src="https://ui-avatars.com/api/?name=${encodeURIComponent(t.customer)}&background=6366f1&color=fff&size=48" style="width:48px;height:48px;border-radius:14px"><div><div style="font-weight:600">${t.customer}</div><div style="font-size:.76rem;color:#64748b">Card: ${maskCard(t.card)}</div></div></div>
          <div style="font-size:.78rem;color:#94a3b8"><i class="bi bi-credit-card me-1"></i>${t.cardType} • ${t.city}, ${t.country}</div>
        </div>
      </div>
      <div class="col-12 col-lg-4">
        <div class="glass-card">
          <h6 style="font-weight:700;margin-bottom:14px"><i class="bi bi-cart me-2 text-primary"></i>Merchant</h6>
          <div style="font-weight:600;margin-bottom:6px">${t.merchant}</div>
          <div style="font-size:.78rem;color:#94a3b8">${t.cat}</div>
          <div style="margin-top:12px;font-size:.78rem;color:#94a3b8"><i class="bi bi-phone me-1"></i>${t.device} • ${t.browser}</div>
          <div style="font-size:.78rem;color:#94a3b8"><i class="bi bi-hdd-network me-1"></i>IP: ${t.ip}</div>
        </div>
      </div>
      <div class="col-12 col-lg-4">
        <div class="glass-card">
          <h6 style="font-weight:700;margin-bottom:14px"><i class="bi bi-cash-stack me-2 text-primary"></i>Amount</h6>
          <div style="font-size:2rem;font-weight:700;color:#e2e8f0">$${t.amount.toFixed(2)}</div>
          <div style="font-size:.78rem;color:#64748b;margin-top:4px">${t.date} ${t.time}</div>
          <div style="margin-top:14px">
            <div style="display:flex;justify-content:space-between;font-size:.78rem;margin-bottom:4px"><span>Risk Score</span><span style="color:${riskColor(t.risk)}">${t.risk}/100</span></div>
            <div class="risk-bar" style="width:100%;height:8px"><div class="risk-fill" style="width:${t.risk}%;background:${riskColor(t.risk)}"></div></div>
            <div style="font-size:.76rem;color:#64748b;margin-top:6px">Fraud Probability: <strong style="color:${riskColor(t.risk)}">${t.fraudProb}%</strong></div>
          </div>
        </div>
      </div>
    </div>
    <div class="glass-card mt-3">
      <h6 style="font-weight:700;margin-bottom:14px"><i class="bi bi-lightning me-2 text-primary"></i>AI Analysis</h6>
      <div class="row g-2">
        ${[
          {l:'Velocity',v:ri(1,100),c:''},{l:'Location',v:ri(1,100),c:''},{l:'Amount',v:ri(1,100),c:''},
          {l:'Device',v:ri(1,100),c:''},{l:'Behaviour',v:ri(1,100),c:''},{l:'Network',v:ri(1,100),c:''}
        ].map(x => `<div class="col-12 col-md-4">
          <div style="background:rgba(255,255,255,.04);padding:10px 12px;border-radius:10px">
            <div style="display:flex;justify-content:space-between;font-size:.78rem;margin-bottom:4px"><span>${x.l}</span><span style="color:${riskColor(x.v)}">${x.v}</span></div>
            <div class="risk-bar" style="width:100%"><div class="risk-fill" style="width:${x.v}%;background:${riskColor(x.v)}"></div></div>
          </div>
        </div>`).join('')}
      </div>
    </div>
    <div class="mt-3 d-flex gap-2 flex-wrap">
      ${t.status !== 'Genuine' ? `<button class="btn btn-grad" onclick="toast('Marked','Marked as Genuine.','success')"><i class="bi bi-check-circle me-1"></i>Mark Genuine</button>` : ''}
      ${t.status !== 'Fraud' ? `<button class="btn btn-glass" style="border-color:#ef4444;color:#ef4444" onclick="toast('Blocked','Transaction blocked.','danger')"><i class="bi bi-shield-x me-1"></i>Block</button>` : ''}
      <button class="btn btn-glass" onclick="toast('Flagged','Sent for review.','warning')"><i class="bi bi-flag me-1"></i>Flag for Review</button>
    </div>
  `;
}

function exportCSV() {
  const headers = ['ID','Customer','Card','Merchant','Category','Amount','Date','City','Country','Device','Browser','IP','Card Type','Risk','Fraud Prob','Status'];
  const rows = [headers.join(','), ...TXNS.map(t => [t.id,t.customer,maskCard(t.card),t.merchant,t.cat,t.amount,t.date,t.city,t.country,t.device,t.browser,t.ip,t.cardType,t.risk,t.fraudProb,t.status].join(','))];
  const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'transactions.csv'; a.click();
  toast('Exported','CSV downloaded.','success');
}


/* ============================================================
   FRAUD PAGE
============================================================ */
function pageFraud() {
  const frauds = TXNS.filter(t => t.status === 'Fraud' || t.status === 'Review');
  document.getElementById('pageBody').innerHTML = `
    <div class="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
      <div><h5 class="fw-700 mb-0">Fraud Detection</h5><small style="color:#64748b">AI-powered fraud analysis queue</small></div>
      <span class="live-dot"></span>
    </div>
    <div class="row g-3 mb-3">
      <div class="col-6 col-md-3"><div class="stat-card"><div class="stat-icon" style="background:#ef444422"><i class="bi bi-shield-x" style="color:#ef4444"></i></div><div class="stat-value" id="fq1">${frauds.length}</div><div class="stat-label">In Queue</div></div></div>
      <div class="col-6 col-md-3"><div class="stat-card"><div class="stat-icon" style="background:#f59e0b22"><i class="bi bi-hourglass-split" style="color:#f59e0b"></i></div><div class="stat-value" id="fq2">${frauds.filter(x=>x.status==='Review').length}</div><div class="stat-label">Under Review</div></div></div>
      <div class="col-6 col-md-3"><div class="stat-card"><div class="stat-icon" style="background:#10b98122"><i class="bi bi-check-circle" style="color:#10b981"></i></div><div class="stat-value" id="fq3">${ri(200,500)}</div><div class="stat-label">Resolved Today</div></div></div>
      <div class="col-6 col-md-3"><div class="stat-card"><div class="stat-icon" style="background:#6366f122"><i class="bi bi-robot" style="color:#6366f1"></i></div><div class="stat-value" id="fq4">98.4%</div><div class="stat-label">AI Accuracy</div></div></div>
    </div>
    <div class="tbl-wrap">
      <div class="tbl-head">
        <span style="font-size:.88rem;font-weight:600"><i class="bi bi-list-check me-2 text-danger"></i>Fraud Queue</span>
      </div>
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>TX ID</th><th>Customer</th><th>Merchant</th><th>Amount</th><th>Risk</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>${frauds.map(t => `<tr>
            <td style="color:#818cf8;font-family:monospace">${t.id}</td>
            <td style="font-weight:500;color:#e2e8f0">${t.customer}</td>
            <td>${t.merchant}</td>
            <td style="font-weight:600;color:#e2e8f0">$${t.amount.toFixed(2)}</td>
            <td><div style="display:flex;align-items:center;gap:6px"><div class="risk-bar"><div class="risk-fill" style="width:${t.risk}%;background:${riskColor(t.risk)}"></div></div><span style="font-size:.72rem;color:${riskColor(t.risk)}">${t.risk}</span></div></td>
            <td><span class="badge-status s-${t.status.toLowerCase()}">${t.status}</span></td>
            <td><div class="d-flex gap-1">
              <button class="btn btn-sm btn-glass" onclick="toast('Approved','Marked as genuine.','success')"><i class="bi bi-check"></i></button>
              <button class="btn btn-sm btn-glass" style="border-color:#ef4444;color:#ef4444" onclick="toast('Blocked','Transaction blocked.','danger')"><i class="bi bi-x"></i></button>
            </div></td>
          </tr>`).join('')}</tbody>
        </table>
      </div>
    </div>
  `;
  [1,2,3].forEach(i => { const el=document.getElementById('fq'+i); if(el && Number.isInteger(+el.textContent) && +el.textContent>100) animCount(el,+el.textContent); });
}


/* ============================================================
   MONITORING PAGE
============================================================ */
function pageMonitoring() {
  document.getElementById('pageBody').innerHTML = `
    <div class="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
      <div><h5 class="fw-700 mb-0">Live Monitoring</h5><small style="color:#64748b">Real-time transaction stream</small></div>
      <div class="d-flex gap-2"><span class="live-dot"></span><span style="font-size:.8rem;color:#94a3b8">Live</span></div>
    </div>
    <div class="row g-3 mb-3">
      <div class="col-12 col-lg-8">
        <div class="chart-box">
          <div class="chart-title"><i class="bi bi-graph-up-arrow text-primary"></i> Live Transactions (Last 60s)</div>
          <div class="chart-wrap" style="height:300px"><canvas id="liveChart"></canvas></div>
        </div>
      </div>
      <div class="col-12 col-lg-4">
        <div class="glass-card h-100">
          <h6 style="font-weight:700;margin-bottom:12px"><i class="bi bi-speedometer2 me-2 text-primary"></i>System Stats</h6>
          <div style="display:grid;gap:8px">
            ${[['TPS','Transactions/sec',ri(800,1200)],['Latency','Avg (ms)',ri(20,50)],['CPU','Usage %',ri(30,60)],['Memory','Used %',ri(40,70)],['Disk','Used %',ri(20,45)],['Network','Mbps',ri(100,500)]].map(([t,d,v]) => `<div style="background:rgba(255,255,255,.04);padding:10px 12px;border-radius:10px"><div style="display:flex;justify-content:space-between;align-items:center"><div><div style="font-weight:600;font-size:.82rem">${t}</div><div style="font-size:.72rem;color:#64748b">${d}</div></div><div style="font-weight:700;color:#818cf8">${v}</div></div></div>`).join('')}
          </div>
        </div>
      </div>
    </div>
    <div class="tbl-wrap">
      <div class="tbl-head">
        <span style="font-size:.88rem;font-weight:600"><i class="bi bi-broadcast-pin me-2 text-primary"></i>Live Feed</span>
      </div>
      <div id="liveFeed" style="max-height:320px;overflow-y:auto;padding:10px 16px;display:flex;flex-direction:column;gap:8px">
        ${generateLiveItems(10)}
      </div>
    </div>
  `;
  drawLiveChart();
  liveTimer = setInterval(() => {
    const feed = document.getElementById('liveFeed');
    if (feed) {
      const item = document.createElement('div');
      item.innerHTML = generateLiveItems(1);
      feed.prepend(item.firstElementChild);
      if (feed.children.length > 20) feed.removeChild(feed.lastChild);
    }
    if (charts.liveChart) {
      const data = charts.liveChart.data;
      data.labels.push(new Date().toLocaleTimeString('en-US', { hour12: false }));
      data.datasets[0].data.push(ri(50, 150));
      data.datasets[1].data.push(ri(1, 10));
      if (data.labels.length > 30) { data.labels.shift(); data.datasets[0].data.shift(); data.datasets[1].data.shift(); }
      charts.liveChart.update('none');
    }
  }, 2000);
}

function generateLiveItems(n) {
  return Array.from({ length: n }, () => {
    const t = TXNS[ri(0, TXNS.length - 1)];
    return `<div style="display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.04);padding:10px;border-radius:10px;border-left:3px solid ${riskColor(t.risk)}">
      <div style="width:36px;height:36px;border-radius:10px;background:${riskColor(t.risk)}22;display:flex;align-items:center;justify-content:center;color:${riskColor(t.risk)}"><i class="bi bi-credit-card"></i></div>
      <div style="flex:1;min-width:0">
        <div style="font-size:.8rem;font-weight:500;color:#e2e8f0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t.customer} • ${t.merchant}</div>
        <div style="font-size:.7rem;color:#64748b">$${t.amount.toFixed(2)} • ${t.city}</div>
      </div>
      <span class="badge-status s-${t.status.toLowerCase()}">${t.status}</span>
    </div>`;
  }).join('');
}

function drawLiveChart() {
  const el = document.getElementById('liveChart'); if (!el) return;
  const ctx = el.getContext('2d');
  const labels = Array.from({ length: 20 }, (_, i) => new Date(Date.now() - (19 - i) * 2000).toLocaleTimeString('en-US', { hour12: false }));
  mkChart('liveChart', {
    type: 'line',
    data: {
      labels,
      datasets: [
        { label: 'Total', data: Array.from({ length: 20 }, () => ri(50, 150)), borderColor: '#6366f1', backgroundColor: gradFill(ctx, 'rgba(99,102,241,.35)', 'rgba(99,102,241,.02)'), borderWidth: 2, fill: true, tension: 0.4, pointRadius: 0 },
        { label: 'Fraud', data: Array.from({ length: 20 }, () => ri(1, 10)), borderColor: '#ef4444', backgroundColor: gradFill(ctx, 'rgba(239,68,68,.25)', 'rgba(239,68,68,.01)'), borderWidth: 2, fill: true, tension: 0.4, pointRadius: 0 }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'top', labels: { usePointStyle: true, font: { size: 10 } } }, tooltip: TT }, scales: { x: { grid: { display: false }, ticks: { font: { size: 8 } } }, y: { grid: { color: 'rgba(255,255,255,.04)' }, ticks: { font: { size: 9 } } } }, animation: { duration: 0 } }
  });
}


/* ============================================================
   ANALYTICS PAGE
============================================================ */
function pageAnalytics() {
  document.getElementById('pageBody').innerHTML = `
    <div class="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
      <div><h5 class="fw-700 mb-0">Analytics</h5><small style="color:#64748b">Deep dive insights</small></div>
    </div>
    <div class="row g-3">
      <div class="col-12 col-lg-6"><div class="chart-box"><div class="chart-title"><i class="bi bi-bar-chart-steps me-2 text-primary"></i> Fraud by Category</div><div class="chart-wrap" style="height:260px"><canvas id="an1"></canvas></div></div></div>
      <div class="col-12 col-lg-6"><div class="chart-box"><div class="chart-title"><i class="bi bi-calendar2-week me-2 text-primary"></i> Weekly Patterns</div><div class="chart-wrap" style="height:260px"><canvas id="an2"></canvas></div></div></div>
      <div class="col-12 col-lg-6"><div class="chart-box"><div class="chart-title"><i class="bi bi-credit-card-2-front me-2 text-primary"></i> Card Brand Fraud</div><div class="chart-wrap" style="height:260px"><canvas id="an3"></canvas></div></div></div>
      <div class="col-12 col-lg-6"><div class="chart-box"><div class="chart-title"><i class="bi bi-thermometer-half me-2 text-primary"></i> Risk Distribution</div><div class="chart-wrap" style="height:260px"><canvas id="an4"></canvas></div></div></div>
    </div>
  `;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    mkChart('an1', { type: 'bar', data: { labels: CATS, datasets: [{ label: 'Fraud Cases', data: CATS.map(() => ri(20, 200)), backgroundColor: '#6366f188', borderRadius: 5 }] }, options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: TT }, scales: { x: { grid: { color: 'rgba(255,255,255,.04)' } }, y: { grid: { display: false } } } } });
    mkChart('an2', { type: 'line', data: { labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], datasets: [{ label: 'Txns', data: [1200,1350,1420,1380,1500,1100,900], borderColor: '#6366f1', tension: 0.4, fill: true, backgroundColor: 'rgba(99,102,241,.1)' }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: TT } } });
    mkChart('an3', { type: 'doughnut', data: { labels: CARDS, datasets: [{ data: CARDS.map(() => ri(50, 200)), backgroundColor: ['#1a1aff','#eb001b','#2e77bc','#ff6600'] }] }, options: { responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { tooltip: TT } } });
    mkChart('an4', { type: 'bar', data: { labels: ['0-20','21-40','41-60','61-80','81-100'], datasets: [{ label: 'Count', data: [TXNS.filter(t=>t.risk<=20).length,TXNS.filter(t=>t.risk>20&&t.risk<=40).length,TXNS.filter(t=>t.risk>40&&t.risk<=60).length,TXNS.filter(t=>t.risk>60&&t.risk<=80).length,TXNS.filter(t=>t.risk>80).length], backgroundColor: ['#10b98188','#10b98166','#f59e0b88','#f59e0b66','#ef444488'], borderRadius: 5 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: TT } } });
  }));
}


/* ============================================================
   CUSTOMERS PAGE
============================================================ */
function pageCustomers() {
  document.getElementById('pageBody').innerHTML = `
    <div class="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
      <div><h5 class="fw-700 mb-0">Customers</h5><small style="color:#64748b">Customer database</small></div>
      <div class="glass-card" style="padding:8px 12px;margin:0">
        <div style="display:flex;gap:12px;align-items:center">
          <div><div style="font-size:.7rem;color:#64748b">Total</div><div style="font-weight:700;color:#e2e8f0">124,680</div></div>
          <div style="width:1px;height:32px;background:rgba(255,255,255,.1)"></div>
          <div><div style="font-size:.7rem;color:#64748b">Active</div><div style="font-weight:700;color:#10b981">98%</div></div>
        </div>
      </div>
    </div>
    <div class="tbl-wrap">
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>Customer</th><th>Email</th><th>City</th><th>Cards</th><th>Txns</th><th>Risk</th><th></th></tr></thead>
          <tbody>${CUSTOMERS.map((c,i) => {
            const tx = TXNS.filter(t=>t.customer===c);
            const avgRisk = Math.round(tx.reduce((s,t)=>s+t.risk,0)/Math.max(1,tx.length));
            return `<tr>
              <td style="display:flex;align-items:center;gap:10px"><img src="https://ui-avatars.com/api/?name=${encodeURIComponent(c)}&background=6366f1&color=fff&size=32" style="width:32px;height:32px;border-radius:10px"><span style="font-weight:500;color:#e2e8f0">${c}</span></td>
              <td style="font-size:.78rem;color:#94a3b8">${c.toLowerCase().replace(' ','.')}@example.com</td>
              <td>${CITIES[i%CITIES.length]}</td>
              <td>${ri(1,4)}</td>
              <td>${tx.length || ri(5,50)}</td>
              <td><div style="display:flex;align-items:center;gap:6px"><div class="risk-bar"><div class="risk-fill" style="width:${avgRisk}%;background:${riskColor(avgRisk)}"></div></div><span style="font-size:.72rem;color:${riskColor(avgRisk)}">${avgRisk}</span></div></td>
              <td><button class="btn btn-sm btn-glass"><i class="bi bi-three-dots"></i></button></td>
            </tr>`;
          }).join('')}</tbody>
        </table>
      </div>
    </div>
  `;
}


/* ============================================================
   CARDS PAGE
============================================================ */
function pageCards() {
  document.getElementById('pageBody').innerHTML = `
    <div class="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
      <div><h5 class="fw-700 mb-0">Cards</h5><small style="color:#64748b">Card management</small></div>
      <button class="btn btn-grad"><i class="bi bi-plus-lg me-1"></i>Add Card</button>
    </div>
    <div class="row g-3">
      ${TXNS.slice(0,12).map((t,i) => `
      <div class="col-12 col-md-6 col-lg-4">
        <div class="glass-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <span style="font-weight:600">${t.cardType}</span>
            <span class="badge-status ${t.status==='Fraud'?'s-fraud':'s-genuine'}">${t.status==='Fraud'?'Blocked':'Active'}</span>
          </div>
          <div style="background:linear-gradient(135deg,#0f172a,#1e293b);padding:16px;border-radius:12px;margin-bottom:12px">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
              <div style="width:40px;height:30px;background:#fcd34d;border-radius:6px"></div>
              <i class="bi bi-wifi" style="color:#94a3b8;transform:rotate(90deg)"></i>
            </div>
            <div style="font-family:monospace;letter-spacing:2px;font-weight:600;color:#e2e8f0;margin-bottom:16px">${maskCard(t.card)}</div>
            <div style="display:flex;justify-content:space-between;align-items:center">
              <div style="font-size:.7rem;color:#94a3b8">CARD HOLDER<br><strong style="color:#e2e8f0">${t.customer.toUpperCase()}</strong></div>
              <div style="font-size:.7rem;color:#94a3b8">EXPIRES<br><strong style="color:#e2e8f0">${String(ri(1,12)).padStart(2,'0')}/2${ri(5,9)}</strong></div>
            </div>
          </div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-sm btn-glass flex-1"><i class="bi bi-eye me-1"></i>Details</button>
            <button class="btn btn-sm btn-glass"><i class="bi bi-lock"></i></button>
          </div>
        </div>
      </div>`).join('')}
    </div>
  `;
}


/* ============================================================
   REPORTS PAGE
============================================================ */
function pageReports() {
  document.getElementById('pageBody').innerHTML = `
    <div class="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
      <div><h5 class="fw-700 mb-0">Reports</h5><small style="color:#64748b">Generate & download reports</small></div>
    </div>
    <div class="glass-card mb-3">
      <h6 style="font-weight:700;margin-bottom:12px"><i class="bi bi-calendar-range me-2 text-primary"></i>Generate Report</h6>
      <div class="row g-2">
        <div class="col-12 col-md-3"><input type="date" class="form-control glass-input" value="${new Date(Date.now()-30*86400000).toISOString().split('T')[0]}"></div>
        <div class="col-12 col-md-3"><input type="date" class="form-control glass-input" value="${new Date().toISOString().split('T')[0]}"></div>
        <div class="col-12 col-md-3"><select class="form-select glass-input"><option>All Transactions</option><option>Fraud Only</option><option>Summary</option></select></div>
        <div class="col-12 col-md-3 d-flex gap-2">
          <button class="btn btn-grad flex-1" onclick="toast('Generating','Your report is being prepared.','info')">Generate</button>
        </div>
      </div>
    </div>
    <div class="tbl-wrap">
      <div class="tbl-head"><span style="font-size:.88rem;font-weight:600"><i class="bi bi-files me-2 text-primary"></i>Recent Reports</span></div>
      <div class="table-responsive">
        <table class="data-table">
          <thead><tr><th>Report</th><th>Date</th><th>Type</th><th>Size</th><th></th></tr></thead>
          <tbody>${['Daily Summary','Fraud Analysis','Transaction Log','Risk Assessment','Monthly Overview'].map((r,i) => `<tr>
            <td style="font-weight:500;color:#e2e8f0"><i class="bi bi-file-earmark-text me-2 text-primary"></i>${r}</td>
            <td>${new Date(Date.now()-i*86400000).toLocaleDateString()}</td>
            <td><span class="badge-status s-genuine">PDF</span></td>
            <td>${ri(100,2000)} KB</td>
            <td><button class="btn btn-sm btn-glass" onclick="toast('Downloaded','Report downloaded.','success')"><i class="bi bi-download"></i></button></td>
          </tr>`).join('')}</tbody>
        </table>
      </div>
    </div>
  `;
}


/* ============================================================
   NOTIFICATIONS PAGE
============================================================ */
function pageNotifications() {
  const notifs = [
    {t:'danger',title:'High Risk Transaction',msg:'$1,234 at Amazon from new device',time:'2 min ago'},
    {t:'warning',title:'Unusual Login',msg:'Account AC-7823 unusual patterns',time:'12 min ago'},
    {t:'success',title:'AI Model Updated',msg:'Model v3.1.4 deployed — 98.4% accuracy',time:'25 min ago'},
    {t:'info',title:'Email Alert Sent',msg:'Fraud report sent to risk team',time:'1 hr ago'},
    {t:'warning',title:'SMS Alert',msg:'SMS sent to cardholder ending 4821',time:'1.5 hr ago'},
    {t:'success',title:'System Health OK',msg:'All systems normal. Uptime 99.8%',time:'2 hr ago'},
  ];
  const cols={danger:'#ef4444',warning:'#f59e0b',success:'#10b981',info:'#3b82f6'};
  const icons={danger:'bi-exclamation-triangle-fill',warning:'bi-shield-exclamation',success:'bi-check-circle-fill',info:'bi-info-circle-fill'};
  document.getElementById('pageBody').innerHTML = `
    <div class="d-flex align-items-center justify-between mb-3 flex-wrap gap-2">
      <div><h5 class="fw-700 mb-0">Notifications</h5><small style="color:#64748b">System alerts and fraud updates</small></div>
      <div class="d-flex gap-2">
        <button class="btn btn-sm btn-glass" onclick="toast('Cleared','All read.','success')">Mark All Read</button>
        <button class="btn btn-sm btn-glass" onclick="document.getElementById('nList').innerHTML='<p class=p-3 style=color:#64748b>No notifications.</p>'">Clear All</button>
      </div>
    </div>
    <div id="nList">${notifs.map(n=>`<div style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-left:3px solid ${cols[n.t]};border-radius:12px;padding:14px 16px;margin-bottom:10px;display:flex;gap:12px;transition:.2s" onmouseover="this.style.transform='translateX(4px)'" onmouseout="this.style.transform=''">
      <div style="width:36px;height:36px;border-radius:10px;background:${cols[n.t]}22;display:flex;align-items:center;justify-content:center;flex-shrink:0;color:${cols[n.t]}"><i class="bi ${icons[n.t]}"></i></div>
      <div style="flex:1"><div style="display:flex;justify-content:space-between"><strong style="font-size:.84rem">${n.title}</strong><small style="color:#64748b">${n.time}</small></div><p style="font-size:.76rem;color:#94a3b8;margin:4px 0 0">${n.msg}</p></div>
      <button onclick="this.parentElement.remove();toast('Dismissed','Dismissed.','info')" style="background:none;border:none;color:#64748b;cursor:pointer;font-size:1rem;flex-shrink:0">×</button>
    </div>`).join('')}</div>
  `;
}


/* ============================================================
   SETTINGS PAGE
============================================================ */
function pageSettings() {
  document.getElementById('pageBody').innerHTML = `
    <h5 class="fw-700 mb-1">Settings</h5><p style="color:#64748b;font-size:.82rem;margin-bottom:20px">Configure your dashboard preferences</p>
    <div class="row g-3">
      <div class="col-12 col-md-6">
        <div class="glass-card">
          <h6 style="font-weight:700;margin-bottom:16px"><i class="bi bi-person me-2 text-primary"></i>Profile</h6>
          <div class="d-flex align-items-center gap-3 mb-3"><img src="https://ui-avatars.com/api/?name=Alex+Morgan&background=6366f1&color=fff&size=64" style="width:64px;height:64px;border-radius:16px;border:2px solid rgba(99,102,241,.4)"><div><div style="font-weight:600">Alex Morgan</div><div style="font-size:.78rem;color:#64748b">Super Admin • alex@fraudshield.ai</div></div></div>
          <div class="row g-2">
            <div class="col-6"><input class="form-control glass-input" value="Alex" placeholder="First Name"></div>
            <div class="col-6"><input class="form-control glass-input" value="Morgan" placeholder="Last Name"></div>
            <div class="col-12"><input class="form-control glass-input" value="alex@fraudshield.ai" placeholder="Email"></div>
            <div class="col-12"><input class="form-control glass-input" value="+1 (555) 0192" placeholder="Phone"></div>
            <div class="col-12"><button class="btn btn-grad w-100" onclick="toast('Saved','Profile updated.','success')">Save Changes</button></div>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-6">
        <div class="glass-card mb-3">
          <h6 style="font-weight:700;margin-bottom:14px"><i class="bi bi-lock me-2 text-warning"></i>Change Password</h6>
          <input class="form-control glass-input mb-2" type="password" placeholder="Current Password">
          <input class="form-control glass-input mb-2" type="password" placeholder="New Password">
          <input class="form-control glass-input mb-3" type="password" placeholder="Confirm Password">
          <button class="btn btn-grad w-100" onclick="toast('Updated','Password changed.','success')">Update Password</button>
        </div>
        <div class="glass-card">
          <h6 style="font-weight:700;margin-bottom:14px"><i class="bi bi-bell me-2 text-primary"></i>Notifications</h6>
          ${[['Email Alerts',true],['SMS Alerts',true],['Fraud Alerts',true],['Push Notifications',false],['Weekly Report',true]].map(([l,c])=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.05)"><span style="font-size:.82rem">${l}</span><div class="form-check form-switch mb-0"><input class="form-check-input" type="checkbox" ${c?'checked':''} onchange="toast('Saved','Preference updated.','success')"></div></div>`).join('')}
        </div>
      </div>
      <div class="col-12">
        <div class="glass-card">
          <h6 style="font-weight:700;margin-bottom:14px"><i class="bi bi-shield-lock me-2 text-success"></i>Security</h6>
          <div class="row g-2">${[['Two-Factor Authentication','OTP required for every login',true],['Session Timeout','Auto logout after 30min inactivity',true],['Login Alerts','Email on new login',true],['Audit Logging','Log all admin actions',true]].map(([t,d,c])=>`<div class="col-12 col-md-6"><div style="display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,.04);border-radius:10px;padding:10px 14px"><div><div style="font-size:.82rem;font-weight:600">${t}</div><div style="font-size:.72rem;color:#64748b">${d}</div></div><div class="form-check form-switch mb-0"><input class="form-check-input" type="checkbox" ${c?'checked':''} onchange="toast('Saved','Setting updated.','success')"></div></div></div>`).join('')}</div>
        </div>
      </div>
    </div>
  `;
}


/* ============================================================
   HELP PAGE
============================================================ */
function pageHelp() {
  const faqs=[['What is FraudShield AI?','FraudShield AI is an enterprise fraud detection platform using ML to detect fraudulent transactions in real-time with 98.4% accuracy.'],['How accurate is the AI?','Our model operates at 98.4% accuracy with 97.8% precision and 96.2% recall. Retrained daily with new fraud patterns.'],['How does real-time monitoring work?','Every transaction is analysed in <50ms using 50+ risk signals including velocity, location, device fingerprinting and behaviour.'],['How do I export reports?','Navigate to Reports → select date range → click CSV, PDF, or Print.'],['What does the risk score mean?','0-30: Low (Approve), 31-60: Medium (Monitor), 61-80: High (Review), 81-100: Critical (Block).'],['How do I block a card?','Go to Cards page → find the card → click Block. Or flag from any transaction.'],['How is data protected?','AES-256 encryption at rest, TLS 1.3 in transit. Card numbers always masked. PCI-DSS Level 1 compliant.']];
  document.getElementById('pageBody').innerHTML = `
    <h5 class="fw-700 mb-1">Help Center</h5><p style="color:#64748b;font-size:.82rem;margin-bottom:20px">Find answers and documentation</p>
    <div class="glass-card mb-4 text-center p-4" style="background:linear-gradient(135deg,rgba(99,102,241,.12),rgba(168,85,247,.08))">
      <h5 class="fw-700 mb-2">How can we help?</h5>
      <div style="max-width:480px;margin:0 auto;display:flex;gap:8px">
        <input type="text" class="form-control glass-input" placeholder="Search help articles...">
        <button class="btn btn-grad" onclick="toast('Search','Searching...','info')"><i class="bi bi-search"></i></button>
      </div>
    </div>
    <div class="row g-3 mb-4">${[['bi-play-circle-fill','Getting Started','Learn the basics','#6366f1'],['bi-robot','AI Engine Guide','How fraud AI works','#a855f7'],['bi-graph-up','Analytics Guide','Understanding reports','#06b6d4'],['bi-shield-check','Security Docs','Features & best practices','#10b981'],['bi-code-slash','API Documentation','Integrate our API','#f59e0b'],['bi-headset','Contact Support','24/7 support team','#ef4444']].map(([i,t,d,c])=>`<div class="col-6 col-md-4 col-lg-2"><div class="glass-card text-center" style="cursor:pointer;transition:.3s" onmouseover="this.style.transform='translateY(-4px)'" onmouseout="this.style.transform=''" onclick="toast('${t}','Opening ${t}...','info')"><div style="width:48px;height:48px;border-radius:14px;background:${c}22;display:flex;align-items:center;justify-content:center;font-size:1.4rem;margin:0 auto 10px;color:${c}"><i class="bi ${i}"></i></div><div style="font-size:.8rem;font-weight:600">${t}</div><div style="font-size:.68rem;color:#64748b;margin-top:3px">${d}</div></div></div>`).join('')}</div>
    <h6 class="fw-700 mb-3"><i class="bi bi-question-circle me-2 text-primary"></i>Frequently Asked Questions</h6>
    <div class="accordion" id="faq" style="display:flex;flex-direction:column;gap:8px">${faqs.map((f,i)=>`<div style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:12px;overflow:hidden">
      <button onclick="const b=this.nextElementSibling;b.style.display=b.style.display==='none'?'block':'none';this.querySelector('i').className='bi bi-'+(b.style.display==='none'?'chevron-down':'chevron-up')" style="width:100%;background:none;border:none;color:#e2e8f0;padding:14px 16px;text-align:left;display:flex;justify-content:space-between;align-items:center;font-family:'Poppins',sans-serif;font-size:.84rem;font-weight:500;cursor:pointer">${f[0]}<i class="bi bi-chevron-down" style="color:#64748b;flex-shrink:0"></i></button>
      <div style="display:none;padding:0 16px 14px;font-size:.8rem;color:#94a3b8">${f[1]}</div>
    </div>`).join('')}</div>
    <div class="glass-card mt-4">
      <h6 style="font-weight:700;margin-bottom:12px"><i class="bi bi-headset me-2 text-primary"></i>Still need help?</h6>
      <p style="font-size:.82rem;color:#94a3b8;margin-bottom:12px">Our support team is available 24/7. Reach out anytime.</p>
      <div class="d-flex gap-2 flex-wrap">
        <button class="btn btn-grad"><i class="bi bi-chat-dots me-1"></i>Live Chat</button>
        <button class="btn btn-glass"><i class="bi bi-envelope me-1"></i>Email Us</button>
      </div>
    </div>
  `;
}


// Initialize
showPage('dashboard');
