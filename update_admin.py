import os

html_content = """<!DOCTYPE html>
<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Admin Hub | FinBridge</title>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700;900&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
  tailwind.config={darkMode:"class",theme:{extend:{"colors":{"surface":"#f6fafe","surface-container":"#eaeef2","surface-container-low":"#f0f4f8","surface-container-lowest":"#ffffff","surface-container-high":"#e4e9ed","surface-container-highest":"#dfe3e7","outline":"#717786","outline-variant":"#c1c6d7","on-surface":"#171c1f","on-surface-variant":"#414754","primary":"#0059bb","primary-container":"#0070ea","primary-fixed":"#d8e2ff","primary-fixed-dim":"#adc7ff","on-primary":"#ffffff","on-primary-container":"#fefcff","on-primary-fixed":"#001a41","on-primary-fixed-variant":"#004493","secondary":"#545f73","secondary-container":"#d5e0f8","on-secondary":"#ffffff","error":"#ba1a1a","error-container":"#ffdad6"},"borderRadius":{"DEFAULT":"0.25rem","lg":"0.5rem","xl":"0.75rem","full":"9999px"},"fontFamily":{"headline":["Space Grotesk"],"body":["Inter"]}}}}
</script>
<script>
  if (sessionStorage.getItem('finbridgeAdmin') !== 'true') {
    window.location.replace('login.html');
  }
  function handleLogout() {
    sessionStorage.removeItem('finbridgeAdmin');
    window.location.replace('login.html');
  }
</script>
<style>
  .material-symbols-outlined{font-variation-settings:'FILL' 0,'wght' 400,'GRAD' 0,'opsz' 24;display:inline-block;line-height:1;}
  body{font-family:'Inter',sans-serif;}
  h1,h2,h3,.font-headline{font-family:'Space Grotesk',sans-serif;}

  /* Sidebar */
  #sidebar a.active{background:rgba(0,89,187,.12);color:#0059bb;font-weight:700;}

  /* Tab system */
  .tab-btn.active{border-bottom:2px solid #0059bb;color:#0059bb;font-weight:700;}
  .tab-content{display:none;} .tab-content.active{display:block;}

  /* Live feed */
  @keyframes slideDown{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:none}}
  .tx-row{animation:slideDown .3s ease both;}

  /* Chart bars */
  .bar-fill{transition:height 1s cubic-bezier(.4,0,.2,1);}

  /* KYC card flip */
  .kyc-card{transition:all .25s;}
  .kyc-card:hover{transform:translateY(-2px);box-shadow:0 12px 32px -8px rgba(23,28,31,.1);}

  /* Pulse wifidot */
  @keyframes wifipulse{0%,100%{opacity:1}50%{opacity:.3}}
  .live-dot{animation:wifipulse 1.2s ease-in-out infinite;}

  /* Scrollbar */
  #tx-feed::-webkit-scrollbar{width:4px;}
  #tx-feed::-webkit-scrollbar-thumb{background:#c1c6d7;border-radius:4px;}

  /* Gauge ring */
  .gauge-ring{transform:rotate(-90deg);}
  @keyframes dashAnim{from{stroke-dashoffset:283}to{stroke-dashoffset:var(--final)}}
  .dash-anim{animation:dashAnim 1.6s cubic-bezier(.4,0,.2,1) forwards;}
</style>
</head>
<body class="bg-surface-container-low text-on-surface min-h-screen flex">

<!-- ── Sidebar ────────────────────────────────────────────── -->
<aside class="w-64 shrink-0 hidden lg:flex flex-col bg-surface-container-lowest border-r border-outline-variant/20 min-h-screen fixed z-30">
  <div class="p-6 border-b border-outline-variant/15 flex items-center justify-between">
    <a href="index.html" class="font-headline font-bold text-2xl text-on-surface tracking-tight">FinBridge</a>
    <span class="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-black rounded-full uppercase">Admin</span>
  </div>
  <nav class="flex-1 p-4 space-y-1 overflow-y-auto" id="sidebar">
    <a href="#" onclick="return switchSection('overview',this)" class="active flex items-center gap-3 px-4 py-3 rounded-xl text-sm hover:bg-surface-container transition-colors">
      <span class="material-symbols-outlined text-lg">dashboard</span>Overview
    </a>
    <a href="#" onclick="return switchSection('analytics',this)" class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-on-surface-variant hover:bg-surface-container transition-colors">
      <span class="material-symbols-outlined text-lg">bar_chart</span>Analytics & Revenue
    </a>
    <a href="#" onclick="return switchSection('crm',this)" class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-on-surface-variant hover:bg-surface-container transition-colors">
      <span class="material-symbols-outlined text-lg">support_agent</span>CRM Intelligence
    </a>
    <a href="#" onclick="return switchSection('scm',this)" class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-on-surface-variant hover:bg-surface-container transition-colors">
      <span class="material-symbols-outlined text-lg">local_shipping</span>SCM & Operations
    </a>
    <a href="#" onclick="return switchSection('kyc',this)" class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-on-surface-variant hover:bg-surface-container transition-colors">
      <span class="material-symbols-outlined text-lg">verified_user</span>KYC/KYB Approvals
    </a>
    <a href="#" onclick="return switchSection('settings',this)" class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-on-surface-variant hover:bg-surface-container transition-colors">
      <span class="material-symbols-outlined text-lg">security</span>Security & Settings
    </a>
  </nav>
  <div class="p-4 border-t border-outline-variant/15">
    <div class="flex items-center gap-3 px-2">
      <div class="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">FA</div>
      <div><p class="font-bold text-sm">Super Admin</p><p class="text-xs text-outline">admin@finbridge.com</p></div>
    </div>
    <a href="#" onclick="handleLogout()" class="mt-3 flex items-center gap-2 px-4 py-2 text-xs font-bold text-error hover:bg-error-container/20 rounded-xl transition-colors">
      <span class="material-symbols-outlined text-sm">logout</span>Sign Out
    </a>
  </div>
</aside>

<!-- ── Main Content ─────────────────────────────────────────── -->
<div class="lg:ml-64 flex-1 flex flex-col min-h-screen">

  <!-- Top Bar -->
  <div class="sticky top-0 z-20 bg-surface-container-lowest/80 backdrop-blur-xl border-b border-outline-variant/15 px-8 py-4 flex items-center justify-between">
    <div class="flex items-center gap-3">
      <h1 class="font-headline font-bold text-xl" id="section-title">System Overview</h1>
      <div class="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold">
        <span class="w-2 h-2 bg-emerald-500 rounded-full live-dot"></span>
        Live · Enterprise
      </div>
    </div>
    <div class="flex items-center gap-4">
      <span class="text-xs text-outline" id="last-updated">Last updated: just now</span>
      <a href="index.html" class="text-on-surface-variant hover:text-primary transition-colors" title="Launch Client App">
        <span class="material-symbols-outlined">launch</span>
      </a>
    </div>
  </div>

  <!-- ═══════════════════════════════════════════
       SECTION: OVERVIEW
  ═══════════════════════════════════════════ -->
  <div id="section-overview" class="section-block p-8 space-y-8 flex-1">
    <!-- KPI Row -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
      <div class="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/10 shadow-sm">
        <p class="text-xs font-bold uppercase tracking-wider text-outline mb-2">Total AUM</p>
        <p class="font-headline font-bold text-3xl">$4.2B</p>
        <p class="text-xs text-emerald-600 font-bold mt-2 flex items-center gap-1"><span class="material-symbols-outlined text-sm">trending_up</span><span>+2.4%</span> this month</p>
      </div>
      <div class="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/10 shadow-sm">
        <p class="text-xs font-bold uppercase tracking-wider text-outline mb-2">Total Revenue</p>
        <p class="font-headline font-bold text-3xl">$482k</p>
        <p class="text-xs text-emerald-600 font-bold mt-2 flex items-center gap-1"><span class="material-symbols-outlined text-sm">trending_up</span><span>+14.8%</span> YTD</p>
      </div>
      <div class="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/10 shadow-sm">
        <p class="text-xs font-bold uppercase tracking-wider text-outline mb-2">Active Accounts</p>
        <p class="font-headline font-bold text-3xl">12,450</p>
        <p class="text-xs text-amber-600 font-bold mt-2">142 pending KYC</p>
      </div>
      <div class="bg-gradient-to-br from-primary to-primary-container rounded-xl p-6">
        <p class="text-xs font-bold uppercase tracking-wider text-white/60 mb-2">System Health</p>
        <p class="font-headline font-bold text-3xl text-white">99.98%</p>
        <p class="text-xs text-white/70 mt-2">API Uptime over 30d</p>
      </div>
    </div>

    <!-- Live Feed  -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2 bg-surface-container-lowest rounded-xl p-8 border border-outline-variant/10 shadow-sm flex flex-col">
        <h2 class="font-headline font-bold text-lg mb-6">Recent Platform Events</h2>
        <div class="flex-1 overflow-y-auto max-h-[380px] divide-y divide-outline-variant/10" id="overview-feed">
          <!-- feed -->
        </div>
      </div>
      <div class="bg-surface-container-lowest rounded-xl border border-outline-variant/10 shadow-sm flex flex-col p-6">
        <h2 class="font-headline font-bold text-lg mb-4">Quick Actions</h2>
        <div class="flex flex-col gap-3">
          <button onclick="switchSection('crm', document.querySelectorAll('#sidebar a')[2])" class="w-full text-left px-4 py-3 bg-surface-container-low hover:bg-surface-container rounded-xl text-sm font-bold flex items-center gap-3 transition">
            <span class="material-symbols-outlined text-primary">support_agent</span> View Open CRM Tickets
          </button>
          <button onclick="switchSection('kyc', document.querySelectorAll('#sidebar a')[4])" class="w-full text-left px-4 py-3 bg-surface-container-low hover:bg-surface-container rounded-xl text-sm font-bold flex items-center gap-3 transition">
            <span class="material-symbols-outlined text-emerald-600">verified_user</span> Approve Pending KYB
          </button>
          <button onclick="switchSection('scm', document.querySelectorAll('#sidebar a')[3])" class="w-full text-left px-4 py-3 bg-surface-container-low hover:bg-surface-container rounded-xl text-sm font-bold flex items-center gap-3 transition">
            <span class="material-symbols-outlined text-amber-600">credit_card</span> Dispatch Pending Cards
          </button>
        </div>
        <div class="mt-8 border-t border-outline-variant/15 pt-6 text-center">
            <svg class="gauge-ring w-24 h-24 mx-auto mb-3" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="#eaeef2" stroke-width="8"/>
              <circle cx="50" cy="50" r="45" fill="none" stroke="#0059bb" stroke-width="8" stroke-dasharray="283" stroke-dashoffset="283" stroke-linecap="round" id="gauge-uptime" class="dash-anim" style="--final:18;transition:stroke-dashoffset 1s ease"/>
            </svg>
            <p class="font-headline font-bold text-2xl">99.98%</p>
            <p class="text-xs text-outline mt-1 uppercase tracking-wider">Gateway Reliability</p>
        </div>
      </div>
    </div>
  </div>

  <!-- ═══════════════════════════════════════════
       SECTION: ANALYTICS
  ═══════════════════════════════════════════ -->
  <div id="section-analytics" class="section-block p-8 space-y-8 hidden">
    <!-- Bar Chart + Live Feed  -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Revenue Bar Chart -->
      <div class="lg:col-span-2 bg-surface-container-lowest rounded-xl p-8 border border-outline-variant/10 shadow-sm">
        <div class="flex justify-between items-center mb-8">
          <h2 class="font-headline font-bold text-lg">Revenue by Stream</h2>
        </div>
        <!-- Stream bars -->
        <div class="space-y-5" id="stream-bars">
          <div>
            <div class="flex justify-between text-sm mb-1.5"><span class="font-medium">Advisory Fees</span><span class="font-headline font-bold text-primary">$180,000</span></div>
            <div class="w-full bg-surface-container rounded-full h-3 overflow-hidden">
              <div class="h-full bg-primary rounded-full bar-fill" style="width:85%"></div>
            </div>
          </div>
          <div>
            <div class="flex justify-between text-sm mb-1.5"><span class="font-medium">Card Interchange</span><span class="font-headline font-bold text-emerald-600">$125,000</span></div>
            <div class="w-full bg-surface-container rounded-full h-3 overflow-hidden">
              <div class="h-full bg-emerald-500 rounded-full bar-fill" style="width:60%"></div>
            </div>
          </div>
          <div>
            <div class="flex justify-between text-sm mb-1.5"><span class="font-medium">Premium Subs</span><span class="font-headline font-bold text-amber-600">$95,000</span></div>
            <div class="w-full bg-surface-container rounded-full h-3 overflow-hidden">
              <div class="h-full bg-amber-500 rounded-full bar-fill" style="width:45%"></div>
            </div>
          </div>
          <div>
            <div class="flex justify-between text-sm mb-1.5"><span class="font-medium">FX Margins</span><span class="font-headline font-bold text-purple-600">$82,000</span></div>
            <div class="w-full bg-surface-container rounded-full h-3 overflow-hidden">
              <div class="h-full bg-purple-500 rounded-full bar-fill" style="width:38%"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-surface-container-lowest rounded-xl border border-outline-variant/10 shadow-sm flex flex-col p-6 text-center justify-center">
        <h2 class="font-headline font-bold text-lg mb-6">CAC vs LTV</h2>
        <div class="flex justify-center gap-12 mb-6">
            <div>
                <p class="text-xs font-bold uppercase text-outline mb-1">CAC</p>
                <p class="font-headline font-bold text-2xl text-error">$142</p>
            </div>
            <div>
                <p class="text-xs font-bold uppercase text-outline mb-1">LTV</p>
                <p class="font-headline font-bold text-2xl text-emerald-600">$3,450</p>
            </div>
        </div>
        <p class="text-sm text-on-surface-variant bg-surface-container-low p-4 rounded-xl">Strong LTV/CAC ratio of ~24:1 indicating highly profitable channel conversions.</p>
      </div>
    </div>
  </div>

  <!-- ═══════════════════════════════════════════
       SECTION: CRM
  ═══════════════════════════════════════════ -->
  <div id="section-crm" class="section-block p-8 hidden">
    <div class="flex justify-between items-center mb-6">
      <h2 class="font-headline font-bold text-2xl">CRM Intelligence</h2>
      <span class="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-[11px] font-black uppercase tracking-wider">3 High Priority</span>
    </div>
    <div class="bg-surface-container-lowest rounded-xl border border-outline-variant/10 shadow-sm overflow-hidden">
      <div class="p-4 border-b border-outline-variant/15 flex items-center gap-4">
        <input type="text" placeholder="Search signals..." class="flex-1 bg-surface-container-low border-none rounded-xl px-4 py-2.5 text-sm"/>
      </div>
      <table class="w-full text-left text-sm">
        <thead><tr class="border-b border-outline-variant/15 bg-surface-container-low">
          <th class="p-4 font-bold text-xs uppercase tracking-wider text-outline">Client</th>
          <th class="p-4 font-bold text-xs uppercase tracking-wider text-outline">Sentiment</th>
          <th class="p-4 font-bold text-xs uppercase tracking-wider text-outline">Cluster / Issue</th>
          <th class="p-4 font-bold text-xs uppercase tracking-wider text-outline">Action</th>
        </tr></thead>
        <tbody class="divide-y divide-outline-variant/10">
          <tr><td class="p-4"><p class="font-bold">TechVentures Ltd</p><p class="text-xs text-outline">corp@techventures.io</p></td><td class="p-4"><span class="px-2 py-1 bg-red-50 text-error rounded-full text-[10px] font-black uppercase">Frustrated</span></td><td class="p-4 text-on-surface-variant">API Rate Limit exceeding repeatedly</td><td class="p-4"><button class="text-primary text-xs font-bold hover:underline">Escalate to Dev</button></td></tr>
          <tr><td class="p-4"><p class="font-bold">Elena Rodriguez</p><p class="text-xs text-outline">elena@wealth.co</p></td><td class="p-4"><span class="px-2 py-1 bg-amber-50 text-amber-700 rounded-full text-[10px] font-black uppercase">Neutral</span></td><td class="p-4 text-on-surface-variant">Card delivery delayed by 2 days</td><td class="p-4"><button class="text-primary text-xs font-bold hover:underline">Track Shipment</button></td></tr>
          <tr><td class="p-4"><p class="font-bold">Stellar Inc</p><p class="text-xs text-outline">finance@stellar.inc</p></td><td class="p-4"><span class="px-2 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-black uppercase">Positive</span></td><td class="p-4 text-on-surface-variant">Inquired about Wealth Tier upgrade</td><td class="p-4"><button class="text-primary text-xs font-bold hover:underline">Assign Sales</button></td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- ═══════════════════════════════════════════
       SECTION: SCM & OPS
  ═══════════════════════════════════════════ -->
  <div id="section-scm" class="section-block p-8 hidden">
    <h2 class="font-headline font-bold text-2xl mb-6">SCM & Operations</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/10 shadow-sm">
            <h3 class="font-bold mb-4">Card Fulfillment Queue</h3>
            <div class="space-y-4">
                <div class="flex justify-between items-center border-b pb-2">
                    <div><p class="font-bold text-sm">FinBridge Black Metal (Corp)</p><p class="text-xs text-outline">14 units pending emboss</p></div>
                    <button class="bg-primary/10 text-primary px-3 py-1 rounded text-xs font-bold">Approve Run</button>
                </div>
                <div class="flex justify-between items-center border-b pb-2">
                    <div><p class="font-bold text-sm">FinBridge Signature (Retail)</p><p class="text-xs text-outline">42 units ready to ship</p></div>
                    <button class="bg-primary/10 text-primary px-3 py-1 rounded text-xs font-bold">Dispatch</button>
                </div>
            </div>
        </div>
        <div class="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/10 shadow-sm">
            <h3 class="font-bold mb-4">API Gateway Status</h3>
            <div class="space-y-3">
                <div class="flex justify-between items-center"><span class="text-sm font-medium">Core Banking (REST)</span><span class="text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded">Operational</span></div>
                <div class="flex justify-between items-center"><span class="text-sm font-medium">Market Data (WebSocket)</span><span class="text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded">Operational</span></div>
                <div class="flex justify-between items-center"><span class="text-sm font-medium">Card Issuance Hook</span><span class="text-xs text-amber-600 font-bold bg-amber-50 px-2 py-1 rounded">High Latency (240ms)</span></div>
            </div>
        </div>
    </div>
  </div>

  <!-- ═══════════════════════════════════════════
       SECTION: KYC
  ═══════════════════════════════════════════ -->
  <div id="section-kyc" class="section-block p-8 hidden">
    <h2 class="font-headline font-bold text-2xl mb-6">KYC/KYB Verification Queue</h2>
    <div class="bg-surface-container-lowest rounded-xl border border-outline-variant/10 shadow-sm overflow-hidden">
        <table class="w-full text-left text-sm">
        <thead><tr class="border-b border-outline-variant/15 bg-surface-container-low">
          <th class="p-4 font-bold text-xs uppercase tracking-wider text-outline">Entity / User</th>
          <th class="p-4 font-bold text-xs uppercase tracking-wider text-outline">Type</th>
          <th class="p-4 font-bold text-xs uppercase tracking-wider text-outline">Docs Submitted</th>
          <th class="p-4 font-bold text-xs uppercase tracking-wider text-outline">Action</th>
        </tr></thead>
        <tbody class="divide-y divide-outline-variant/10">
          <tr><td class="p-4"><p class="font-bold">NextGen Robotics Inc</p><p class="text-xs text-outline">US Reg: C882910</p></td><td class="p-4">Corporate</td><td class="p-4 text-xs text-on-surface-variant">Cert of Inc., UBO list</td><td class="p-4"><button class="text-primary text-xs font-bold hover:underline">Verify KB</button></td></tr>
          <tr><td class="p-4"><p class="font-bold">Jason Hughes</p><p class="text-xs text-outline">ID: 881203</p></td><td class="p-4">Retail</td><td class="p-4 text-xs text-on-surface-variant">Passport, Liveness Check</td><td class="p-4"><button class="text-emerald-600 text-xs font-bold hover:underline">Auto-Approve</button></td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- ═══════════════════════════════════════════
       SECTION: SETTINGS
  ═══════════════════════════════════════════ -->
  <div id="section-settings" class="section-block p-8 hidden">
    <h2 class="font-headline font-bold text-2xl mb-6">Security Setup</h2>
    <div class="bg-surface-container-lowest rounded-xl p-8 border border-outline-variant/10 space-y-6">
      <div class="flex items-center justify-between border-b pb-4">
        <div><p class="font-bold">AES-256-GCM Encryption</p><p class="text-sm text-outline">Hardware-level encryption for data at rest.</p></div>
        <div class="w-12 h-6 bg-primary rounded-full relative"><div class="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div></div>
      </div>
      <div class="flex items-center justify-between border-b pb-4">
        <div><p class="font-bold">Argon2id Hashing</p><p class="text-sm text-outline">Modern password hashing with daily salt rotation.</p></div>
        <div class="w-12 h-6 bg-primary rounded-full relative"><div class="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div></div>
      </div>
      <div class="flex items-center justify-between">
        <div><p class="font-bold">SIEM-ready logs</p><p class="text-sm text-outline">Automated anomaly triggers enabled.</p></div>
        <div class="w-12 h-6 bg-primary rounded-full relative"><div class="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div></div>
      </div>
      <button class="px-8 py-3 bg-primary text-white rounded-full font-headline font-bold hover:bg-primary-container transition-colors mt-4">Generate Audit Report</button>
    </div>
  </div>

</div><!-- /main -->

<script>
const titles = {overview:'System Overview',analytics:'Analytics & Revenue',crm:'CRM Intelligence',scm:'SCM & Operations',kyc:'KYC Verification',settings:'Security Setup'};
function switchSection(name, link) {
  document.querySelectorAll('.section-block').forEach(s => s.classList.add('hidden'));
  document.querySelectorAll('#sidebar a').forEach(a => a.classList.remove('active'));
  document.getElementById('section-' + name).classList.remove('hidden');
  document.getElementById('section-title').textContent = titles[name] || 'Admin';
  if (link) link.classList.add('active');
  return false;
}

// Feed simulation
const txTypes = [
  { icon:'payments', label:'Large Transfer', color:'text-primary' },
  { icon:'account_balance', label:'Account Open', color:'text-emerald-600' },
  { icon:'security_update_warning', label:'Login Anomaly', color:'text-amber-600' },
  { icon:'credit_card', label:'Card Swiped', color:'text-purple-600' }
];
const evts = ['ACH Settlement: $14k','New Institutional Acct','Failed Auth Attempt (IP: 192.168.x)','Corp Expense: $3,200 (NY)'];

function addFeed() {
  const t = txTypes[Math.floor(Math.random() * txTypes.length)];
  const e = evts[txTypes.indexOf(t)];
  const feed = document.getElementById('overview-feed');
  const row = document.createElement('div');
  row.className = 'tx-row flex items-center gap-4 px-5 py-3 hover:bg-surface-container-low transition-colors';
  row.innerHTML = `
    <span class="material-symbols-outlined ${t.color} text-lg shrink-0" style="font-variation-settings:'FILL' 1;">${t.icon}</span>
    <div class="flex-1 min-w-0">
      <p class="font-bold text-sm truncate">${e}</p>
      <p class="text-[10px] text-outline">${t.label}</p>
    </div>
    <div class="text-right shrink-0">
      <p class="text-[10px] text-outline">${new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit'})}</p>
    </div>`;
  feed.prepend(row);
  while (feed.children.length > 20) feed.removeChild(feed.lastChild);
}
setInterval(addFeed, 3500);
setTimeout(addFeed, 500);
setTimeout(addFeed, 1500);

// Gauge animation
setTimeout(() => {
  const el = document.getElementById('gauge-uptime');
  if(el) el.style.strokeDashoffset = 283 - Math.round(283 * 0.9998);
}, 500);

</script>
</body>
</html>"""

with open("c:\\Users\\heram\\Desktop\\ecom\\admin.html", 'w', encoding='utf-8') as f:
    f.write(html_content)
