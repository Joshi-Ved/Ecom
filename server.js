import express from "express";
import dotenv from "dotenv";
import path from "path";
import crypto from "crypto";
import Razorpay from "razorpay";
import { fileURLToPath } from "url";
import http from "http";
import { WebSocketServer } from "ws";

dotenv.config({ path: ".env.local", override: true });

const app = express();
const port = Number(process.env.PORT || 3000);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const stitchedRoot = path.join(__dirname, "stitch", "stitch");
const paymentRecords = [];
const STATIC_USERS = [
  {
    email: "admin@finbridge.com",
    password: "admin123",
    fullName: "System Admin",
    role: "Admin",
    onboardingCompleted: true,
    defaultRoute: "/admin.html",
    stats: {
      portfolioValue: 0,
      riskProfile: "N/A"
    }
  },
  {
    email: "blankstar1233@gmail.com",
    password: "Demo@123",
    fullName: "Demo Portfolio User",
    role: "Demo",
    onboardingCompleted: false,
    defaultRoute: "/onboarding/identity",
    stats: {
      portfolioValue: 125000,
      riskProfile: "Balanced",
    },
  },
  {
    email: "test@gmail.com",
    password: "test@1",
    fullName: "Ava Thompson",
    role: "Institutional Client",
    onboardingCompleted: true,
    defaultRoute: "/home",
    stats: {
      portfolioValue: 4822150,
      riskProfile: "Growth",
    },
  },
  {
    email: "client@finbridge.com",
    password: "Client@123",
    fullName: "Michael Reid",
    role: "Private Office",
    onboardingCompleted: true,
    defaultRoute: "/home",
    stats: {
      portfolioValue: 9350400,
      riskProfile: "Conservative",
    },
  },
];

app.use(express.json());
app.use(express.static(stitchedRoot, { index: false }));

function resolvePage(relativePath) {
  return path.join(stitchedRoot, relativePath);
}

function jitter(base, percent = 0.04, precision = 2) {
  const swing = base * percent;
  const value = base + (Math.random() * swing * 2 - swing);
  return Number(value.toFixed(precision));
}

function jitterInt(base, percent = 0.04) {
  return Math.max(0, Math.round(jitter(base, percent, 0)));
}

function formatAgo() {
  const mins = Math.max(1, Math.floor(Math.random() * 50));
  return `${mins}m ago`;
}

function getRazorpayConfig() {
  const keyId = process.env.RAZORPAY_KEY_ID || "";
  const keySecret = process.env.RAZORPAY_KEY_SECRET || "";
  return { keyId, keySecret };
}

function getRazorpayClient() {
  const { keyId, keySecret } = getRazorpayConfig();
  if (!keyId || !keySecret) {
    return null;
  }

  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });
}

app.get("/", (_req, res) => {
  res.sendFile(resolvePage("index.html"));
});

app.get("/home", (_req, res) => {
  res.sendFile(resolvePage("index.html"));
});

app.get("/markets", (_req, res) => {
  res.sendFile(resolvePage(path.join("markets", "code.html")));
});

app.get("/analytics", (_req, res) => {
  res.sendFile(resolvePage(path.join("markets", "code.html")));
});

// Admin Dashboard Static Routes
app.get("/admin.html", (_req, res) => res.sendFile(path.join(__dirname, "admin.html")));
app.get("/admin_analytics.html", (_req, res) => res.sendFile(path.join(__dirname, "admin_analytics.html")));
app.get("/admin_crm.html", (_req, res) => res.sendFile(path.join(__dirname, "admin_crm.html")));
app.get("/admin_scm.html", (_req, res) => res.sendFile(path.join(__dirname, "admin_scm.html")));
app.get("/styles.css", (_req, res) => res.sendFile(path.join(__dirname, "styles.css")));
app.get("/script.js", (_req, res) => res.sendFile(path.join(__dirname, "script.js")));

app.get("/admin/revenue", (_req, res) => {
  res.sendFile(resolvePage(path.join("revenue", "code.html")));
});

app.get("/admin/crm", (_req, res) => {
  res.sendFile(resolvePage(path.join("crm", "code.html")));
});

app.get("/admin/customers", (_req, res) => {
  res.sendFile(resolvePage(path.join("crm", "code.html")));
});

app.get("/portfolio", (_req, res) => {
  res.sendFile(resolvePage(path.join("portfolio", "code.html")));
});

app.get("/profile", (_req, res) => {
  res.sendFile(resolvePage(path.join("profile", "code.html")));
});

app.get("/settings", (_req, res) => {
  res.sendFile(resolvePage(path.join("settings", "code.html")));
});

app.get("/plans", (_req, res) => {
  res.sendFile(resolvePage(path.join("plans", "code.html")));
});

app.get("/reports", (_req, res) => {
  res.sendFile(resolvePage(path.join("reports", "code.html")));
});

app.get("/alerts", (_req, res) => {
  res.sendFile(resolvePage(path.join("alerts", "code.html")));
});

app.get("/support", (_req, res) => {
  res.sendFile(resolvePage(path.join("support", "code.html")));
});

app.get("/payments", (_req, res) => {
  res.sendFile(resolvePage(path.join("payments", "code.html")));
});

app.get("/sign-in", (_req, res) => {
  res.sendFile(resolvePage(path.join("sign_in", "code.html")));
});

app.get("/onboarding/identity", (_req, res) => {
  res.sendFile(resolvePage(path.join("onboarding_identity", "code.html")));
});

app.get("/onboarding/preferences", (_req, res) => {
  res.sendFile(resolvePage(path.join("onboarding_preferences", "code.html")));
});

app.get("/onboarding/account-setup", (_req, res) => {
  res.sendFile(resolvePage(path.join("onboarding_account_setup", "code.html")));
});

app.get("/onboarding/final-review", (_req, res) => {
  res.sendFile(resolvePage(path.join("onboarding_final_review", "code.html")));
});

app.post("/api/auth/login", (req, res) => {
  const email = String(req.body?.email || "").trim().toLowerCase();
  const password = String(req.body?.password || "");

  if (!email || !password) {
    return res.status(400).json({ ok: false, message: "Email and password are required." });
  }

  const user = STATIC_USERS.find((entry) => entry.email === email && entry.password === password);
  if (!user) {
    return res.status(401).json({ ok: false, message: "Invalid email or password." });
  }

  return res.json({
    ok: true,
    message: "Login successful.",
    user: {
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      onboardingCompleted: user.onboardingCompleted,
      defaultRoute: user.defaultRoute,
      stats: user.stats,
    },
  });
});

app.get("/api/auth/static-users", (_req, res) => {
  res.json({
    ok: true,
    users: STATIC_USERS.map((entry) => ({
      email: entry.email,
      fullName: entry.fullName,
      role: entry.role,
      onboardingCompleted: entry.onboardingCompleted,
      defaultRoute: entry.defaultRoute,
    })),
  });
});

app.post("/api/payments/create-order", async (req, res) => {
  const razorpay = getRazorpayClient();
  const { keyId } = getRazorpayConfig();
  if (!razorpay || !keyId) {
    return res.status(500).json({
      ok: false,
      message: "Razorpay keys are missing. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env.local",
    });
  }

  const amountInr = Number(req.body?.amountInr || 0);
  const currency = String(req.body?.currency || "INR").toUpperCase();
  const payerName = String(req.body?.payerName || "FinBridge User").trim();
  const payerEmail = String(req.body?.payerEmail || "").trim().toLowerCase();

  if (!Number.isFinite(amountInr) || amountInr <= 0) {
    return res.status(400).json({ ok: false, message: "Amount must be a number greater than 0." });
  }

  const amountPaise = Math.round(amountInr * 100);

  try {
    const order = await razorpay.orders.create({
      amount: amountPaise,
      currency,
      receipt: `fb_${Date.now()}`,
      notes: {
        payerName,
        payerEmail,
        mode: "test",
      },
    });

    return res.json({
      ok: true,
      keyId,
      order,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: "Could not create Razorpay order.",
      error: String(error?.message || error),
    });
  }
});

app.post("/api/payments/verify", (req, res) => {
  const { keySecret } = getRazorpayConfig();
  if (!keySecret) {
    return res.status(500).json({ ok: false, message: "Missing RAZORPAY_KEY_SECRET for verification." });
  }

  const orderId = String(req.body?.razorpay_order_id || "").trim();
  const paymentId = String(req.body?.razorpay_payment_id || "").trim();
  const signature = String(req.body?.razorpay_signature || "").trim();

  if (!orderId || !paymentId || !signature) {
    return res.status(400).json({ ok: false, message: "Payment verification payload is incomplete." });
  }

  const expected = crypto
    .createHmac("sha256", keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  const isValid = expected.length === signature.length
    && crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));

  if (!isValid) {
    return res.status(400).json({ ok: false, message: "Invalid payment signature." });
  }

  paymentRecords.push({
    orderId,
    paymentId,
    verifiedAt: new Date().toISOString(),
  });

  return res.json({
    ok: true,
    verified: true,
    orderId,
    paymentId,
  });
});

app.get("/api/payments/history", (_req, res) => {
  return res.json({
    ok: true,
    records: paymentRecords.slice(-20).reverse(),
  });
});
app.get("/api/live-overview", (_req, res) => {
  const retention = jitter(98, 0.012, 1);

  res.json({
    aumBillions: jitter(4.2, 0.08, 2),
    annualizedAlphaPercent: jitter(12.4, 0.07, 2),
    retentionPercent: retention,
    globalHubs: jitterInt(15, 0.06),
    conciergeCoverage: Math.random() > 0.5 ? "24/7" : "24/6",
    securityBreaches: 0,
    liveStatus: retention > 97 ? "Excellent" : "Stable",
    updatedAt: new Date().toISOString(),
  });
});

app.get("/api/live-markets", (_req, res) => {
  const seed = [
    {
      symbol: "AAPL",
      name: "Apple Inc.",
      price: 181.42,
      changePercent: 1.24,
      marketCapTrillion: 2.82,
    },
    {
      symbol: "MSFT",
      name: "Microsoft Corp.",
      price: 415.5,
      changePercent: 0.88,
      marketCapTrillion: 3.09,
    },
    {
      symbol: "NVDA",
      name: "NVIDIA Corporation",
      price: 822.79,
      changePercent: 4.02,
      marketCapTrillion: 2.06,
    },
    {
      symbol: "TSLA",
      name: "Tesla, Inc.",
      price: 202.64,
      changePercent: -2.15,
      marketCapTrillion: 0.65,
    },
  ];

  const equities = seed.map((item) => {
    const change = jitter(item.changePercent, 0.35, 2);
    return {
      ...item,
      price: jitter(item.price, 0.015, 2),
      changePercent: change,
      trend: Math.max(8, Math.min(96, Math.round(50 + change * 10))),
    };
  });

  res.json({
    volatilityIndex: jitter(14.22, 0.12, 2),
    volatilityDeltaPercent: jitter(-1.2, 0.45, 2),
    sentiment: Math.random() > 0.4 ? "Bullish" : "Balanced",
    commodities: {
      gold: jitter(2114.1, 0.018, 2),
      brent: jitter(82.14, 0.03, 2),
      eurusd: jitter(1.0832, 0.002, 4),
      gbpusd: jitter(1.2654, 0.002, 4),
    },
    equities,
    updatedAt: new Date().toISOString(),
  });
});

app.get("/api/live-revenue", (_req, res) => {
  const totalRevenue = jitterInt(12842000, 0.05);
  const grossMargin = jitter(64.8, 0.04, 1);
  const arpu = jitterInt(2410, 0.08);

  res.json({
    totalRevenue,
    totalRevenueDeltaPercent: jitter(14.2, 0.2, 1),
    grossMarginPercent: grossMargin,
    grossMarginDeltaPercent: jitter(-0.4, 0.6, 1),
    arpu,
    arpuDeltaPercent: jitter(8.1, 0.24, 1),
    channels: [
      {
        channel: "Institutional Referrals",
        conversions: jitterInt(1240, 0.18),
        cac: jitter(450, 0.15, 2),
        ratio: jitter(12.4, 0.18, 1),
        contribution: jitterInt(5200000, 0.15),
      },
      {
        channel: "Direct Search",
        conversions: jitterInt(3850, 0.16),
        cac: jitter(1200, 0.14, 2),
        ratio: jitter(4.2, 0.2, 1),
        contribution: jitterInt(3100000, 0.15),
      },
      {
        channel: "Executive Outreach",
        conversions: jitterInt(840, 0.2),
        cac: jitter(2800, 0.12, 2),
        ratio: jitter(8.9, 0.2, 1),
        contribution: jitterInt(2800000, 0.18),
      },
      {
        channel: "Industry Events",
        conversions: jitterInt(420, 0.25),
        cac: jitter(8400, 0.1, 2),
        ratio: jitter(1.8, 0.26, 1),
        contribution: jitterInt(1200000, 0.2),
      },
    ],
    updatedAt: new Date().toISOString(),
  });
});

app.get("/api/live-crm-queue", (_req, res) => {
  res.json({
    confidenceScore: jitter(98.4, 0.02, 1),
    activeQueue: [
      {
        client: "Vanguard Institutional",
        ref: "#8812-TX",
        issue: "Transaction Lock: Liquidity Audit",
        priority: "High Priority",
        signal: formatAgo(),
      },
      {
        client: "Blackstone Private Equity",
        ref: "#9041-KYC",
        issue: "Passport Renewal Dependency",
        priority: "Processing",
        signal: formatAgo(),
      },
      {
        client: "Sovereign Wealth Fund X",
        ref: "#4421-MK",
        issue: "Margin Call Clarification",
        priority: "Under Review",
        signal: formatAgo(),
      },
      {
        client: "Helios Strategic Capital",
        ref: "#3319-SC",
        issue: "Security Policy Exception",
        priority: "Escalated",
        signal: formatAgo(),
      },
    ],
    updatedAt: new Date().toISOString(),
  });
});

app.get("/api/crm-retention", (_req, res) => {
  res.json({
    monthlyRetentionRate: 97.3,
    churnRate: 2.7,
    saveRateAfterIntervention: 44.1,
    topRiskDrivers: [
      { label: "Slow KYC completion", weight: 37 },
      { label: "Unresolved payment disputes", weight: 31 },
      { label: "Low first-week product adoption", weight: 22 },
      { label: "Support response delays", weight: 10 }
    ],
    retentionPrograms: [
      "Automated 7-day onboarding coaching",
      "Priority callback lane for high-value account issues",
      "Fee-waiver recovery offers for churn-risk cohorts"
    ]
  });
});

app.use("/api", (_req, res) => {
  return res.status(404).json({ ok: false, message: "API endpoint not found." });
});

app.use((_req, res) => {
  return res.status(404).sendFile(resolvePage("404.html"));
});

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  console.log('WS Client connected');
  
  // Broadcast live events every few seconds to connected clients
  const interval = setInterval(() => {
    const events = [
      { type: 'KYC_AUTH', user: 'USR-' + Math.floor(Math.random()*9000+1000), method: 'DigiLocker API', status: 'Approved', timestamp: new Date().toLocaleTimeString() },
      { type: 'REVENUE', source: 'Premium Subscription Upgrade', amount: '₹4,999', timestamp: new Date().toLocaleTimeString() },
      { type: 'REVENUE', source: 'Convenience Fee (UPI)', amount: '₹12.50', timestamp: new Date().toLocaleTimeString() },
      { type: 'REVENUE', source: 'API Payout (BankBazaar)', amount: '₹500', timestamp: new Date().toLocaleTimeString() },
      { type: 'KYC_AUTH', user: 'USR-' + Math.floor(Math.random()*9000+1000), method: 'DigiLocker API', status: 'Pending', timestamp: new Date().toLocaleTimeString() },
      { type: 'INTERACTION', user: 'USR-' + Math.floor(Math.random()*9000+1000), action: 'Clicked Ad (Google AdExchange)', timestamp: new Date().toLocaleTimeString(), val: '₹180' },
      { type: 'INTERACTION', user: 'anon_' + Math.floor(Math.random()*900), action: 'Initiated UPI Transfer', timestamp: new Date().toLocaleTimeString() },
      { type: 'INTERACTION', user: 'USR-' + Math.floor(Math.random()*9000+1000), action: 'Clicked Sponsor Link (Outbrain)', timestamp: new Date().toLocaleTimeString(), val: '₹45' },
      { type: 'INTERACTION', user: 'anon_' + Math.floor(Math.random()*900), action: 'Requested 6-Bank Sync via Aggregator', timestamp: new Date().toLocaleTimeString() }
    ];
    const trigger = events[Math.floor(Math.random() * events.length)];
    ws.send(JSON.stringify(trigger));
  }, 3000);

  ws.on('close', () => clearInterval(interval));
});

server.listen(port, () => {
  console.log(`FinBridge stitched site running at http://localhost:${port} with WS`);
});
