import express from "express";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config({ path: ".env.local", override: true });

const app = express();
const port = Number(process.env.PORT || 3000);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const stitchedRoot = path.join(__dirname, "stitch", "stitch");
const verificationStore = new Map();

app.use(express.json());
app.use(express.static(stitchedRoot));

function resolvePage(relativePath) {
  return path.join(stitchedRoot, relativePath);
}

function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function createVerificationCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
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

function getTransporter() {
  const host = process.env.SMTP_HOST;
  const portValue = Number(process.env.SMTP_PORT || 587);
  const secure = String(process.env.SMTP_SECURE || "false").toLowerCase() === "true";
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass || pass === "replace-with-app-password") {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port: portValue,
    secure,
    auth: {
      user,
      pass,
    },
  });
}

app.get("/", (_req, res) => {
  res.sendFile(resolvePage(path.join("home", "code.html")));
});

app.get("/home", (_req, res) => {
  res.sendFile(resolvePage(path.join("home", "code.html")));
});

app.get("/markets", (_req, res) => {
  res.sendFile(resolvePage(path.join("markets", "code.html")));
});

app.get("/analytics", (_req, res) => {
  res.sendFile(resolvePage(path.join("markets", "code.html")));
});

app.get("/revenue", (_req, res) => {
  res.sendFile(resolvePage(path.join("revenue", "code.html")));
});

app.get("/crm", (_req, res) => {
  res.sendFile(resolvePage(path.join("crm", "code.html")));
});

app.get("/customers", (_req, res) => {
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

app.get("/api/clerk-status", (_req, res) => {
  const publishable = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || "";
  const secret = process.env.CLERK_SECRET_KEY || "";

  res.json({
    publishableConfigured: Boolean(publishable),
    secretConfigured: Boolean(secret),
    publishableKeyPreview: publishable ? `${publishable.slice(0, 14)}...` : "missing",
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

app.post("/api/send-verification", async (req, res) => {
  const email = String(req.body?.email || "").trim().toLowerCase();
  if (!validEmail(email)) {
    return res.status(400).json({ ok: false, message: "Provide a valid email address." });
  }

  const code = createVerificationCode();
  verificationStore.set(email, {
    code,
    expiresAt: Date.now() + 10 * 60 * 1000,
  });

  const from = process.env.MAIL_FROM || "2023.ved.joshi@ves.ac.in";
  const appBaseUrl = process.env.APP_BASE_URL || `http://localhost:${port}`;

  const mailHtml = `
    <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #102724;">
      <h2>FinBridge Verification Code</h2>
      <p>Your one-time verification code is:</p>
      <p style="font-size: 28px; font-weight: 700; letter-spacing: 3px;">${code}</p>
      <p>This code expires in 10 minutes.</p>
      <p>Requested from: ${appBaseUrl}</p>
    </div>
  `;

  const transporter = getTransporter();
  if (!transporter) {
    console.log(`[demo-mail] Verification email requested for ${email}. Code: ${code}`);
    return res.json({
      ok: true,
      message: "SMTP not configured yet. Demo mode logged the verification code on the server.",
      demoMode: true,
    });
  }

  try {
    await transporter.sendMail({
      from,
      to: email,
      subject: "FinBridge Account Verification",
      html: mailHtml,
    });

    return res.json({
      ok: true,
      message: `Verification email sent from ${from} to ${email}.`,
      demoMode: false,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: "Unable to send verification email. Check SMTP credentials.",
      error: String(error?.message || error),
    });
  }
});

app.post("/api/verify-code", (req, res) => {
  const email = String(req.body?.email || "").trim().toLowerCase();
  const code = String(req.body?.code || "").trim();

  if (!validEmail(email) || !/^\d{6}$/.test(code)) {
    return res.status(400).json({ ok: false, message: "Email or code format is invalid." });
  }

  const saved = verificationStore.get(email);
  if (!saved) {
    return res.status(404).json({ ok: false, message: "No verification request found for this email." });
  }

  if (Date.now() > saved.expiresAt) {
    verificationStore.delete(email);
    return res.status(410).json({ ok: false, message: "Code expired. Request a new one." });
  }

  if (saved.code !== code) {
    return res.status(401).json({ ok: false, message: "Incorrect verification code." });
  }

  verificationStore.delete(email);
  return res.json({ ok: true, message: "Email verification successful." });
});

app.listen(port, () => {
  console.log(`FinBridge stitched site running at http://localhost:${port}`);
});
