function formatCurrency(value, compact = false) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "INR",
    notation: compact ? "compact" : "standard",
    maximumFractionDigits: compact ? 1 : 2,
  }).format(value);
}

function formatSignedPercent(value, fractionDigits = 2) {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${Number(value).toFixed(fractionDigits)}%`;
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = value;
  }
}

function setClass(id, className) {
  const element = document.getElementById(id);
  if (element) {
    element.className = className;
  }
}

function marketTrendClass(changePercent) {
  return changePercent >= 0
    ? "text-on-tertiary-container bg-tertiary-fixed-dim/20 px-2 py-1 rounded text-xs"
    : "text-error bg-error-container/20 px-2 py-1 rounded text-xs";
}

function toPriorityClass(priority) {
  if (priority === "High Priority") {
    return "text-[10px] font-bold px-3 py-1 rounded-full bg-error-container text-on-error-container";
  }
  if (priority === "Escalated") {
    return "text-[10px] font-bold px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed";
  }
  if (priority === "Processing") {
    return "text-[10px] font-bold px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container";
  }
  return "text-[10px] font-bold px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant";
}

async function loadOverview() {
  const response = await fetch("/api/live-overview");
  if (!response.ok) {
    throw new Error("Could not load overview metrics.");
  }

  const data = await response.json();
  setText("homeAum", `$${data.aumBillions.toFixed(2)}B+`);
  setText("homeAlpha", `${data.annualizedAlphaPercent.toFixed(2)}%`);
  setText("homeRetention", `${data.retentionPercent.toFixed(1)}%`);
  setText("homeHubs", `${data.globalHubs}+`);
  setText("homeCoverage", data.conciergeCoverage);
  setText("homeLiveStatus", data.liveStatus);
}

async function loadMarkets() {
  const response = await fetch("/api/live-markets");
  if (!response.ok) {
    throw new Error("Could not load market feed.");
  }

  const data = await response.json();

  setText("marketVolatility", data.volatilityIndex.toFixed(2));
  setText("marketVolatilityDelta", formatSignedPercent(data.volatilityDeltaPercent, 2));
  setClass(
    "marketVolatilityDelta",
    data.volatilityDeltaPercent >= 0 ? "text-xs text-on-tertiary-container font-normal" : "text-xs text-error font-normal"
  );
  setText("marketSentiment", data.sentiment);

  setText("marketGold", `$${data.commodities.gold.toFixed(2)}`);
  setText("marketBrent", `$${data.commodities.brent.toFixed(2)}`);
  setText("marketEurusd", data.commodities.eurusd.toFixed(4));
  setText("marketGbpusd", data.commodities.gbpusd.toFixed(4));

  const tableBody = document.getElementById("marketTableBody");
  if (tableBody) {
    tableBody.innerHTML = data.equities
      .map((item) => {
        const positive = item.changePercent >= 0;
        return `
          <tr class="hover:bg-surface-container-low/30 transition-colors">
            <td class="px-8 py-5 font-bold text-primary">${item.symbol}</td>
            <td class="px-8 py-5 text-on-surface-variant">${item.name}</td>
            <td class="px-8 py-5 text-right font-medium">$${item.price.toFixed(2)}</td>
            <td class="px-8 py-5 text-right"><span class="${marketTrendClass(item.changePercent)}">${formatSignedPercent(item.changePercent, 2)}</span></td>
            <td class="px-8 py-5 text-right text-on-surface-variant">${item.marketCapTrillion.toFixed(2)}T</td>
            <td class="px-8 py-5 flex justify-center">
              <div class="w-16 h-4 ${positive ? "bg-tertiary-fixed-dim/10" : "bg-error-container/10"} rounded-full relative overflow-hidden">
                <div class="absolute inset-y-0 left-0 ${positive ? "bg-tertiary-fixed-dim" : "bg-error"}" style="width:${item.trend}%"></div>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  }
}

async function loadRevenue() {
  const response = await fetch("/api/live-revenue");
  if (!response.ok) {
    throw new Error("Could not load revenue metrics.");
  }

  const data = await response.json();

  setText("revTotalRevenue", formatCurrency(data.totalRevenue));
  setText("revTotalDelta", `${data.totalRevenueDeltaPercent.toFixed(1)}%`);
  setText("revGrossMargin", `${data.grossMarginPercent.toFixed(1)}%`);
  setText("revGrossDelta", `${Math.abs(data.grossMarginDeltaPercent).toFixed(1)}%`);
  setText("revArpu", formatCurrency(data.arpu, false));
  setText("revArpuDelta", `${data.arpuDeltaPercent.toFixed(1)}%`);

  const channelTable = document.getElementById("revenueChannelBody");
  if (channelTable) {
    channelTable.innerHTML = data.channels
      .map((channel) => {
        const trendUp = channel.ratio >= 5;
        return `
          <tr class="hover:bg-surface-container-low/50 transition-colors">
            <td class="px-8 py-6"><span class="font-bold text-sm">${channel.channel}</span></td>
            <td class="px-8 py-6 font-medium text-sm">${channel.conversions.toLocaleString("en-US")}</td>
            <td class="px-8 py-6 font-medium text-sm">${formatCurrency(channel.cac, false)}</td>
            <td class="px-8 py-6"><span class="${trendUp ? "bg-tertiary-fixed/30 text-on-tertiary-fixed-variant" : "bg-error-container text-on-error-container"} px-3 py-1 rounded-full text-xs font-bold">${channel.ratio.toFixed(1)}x</span></td>
            <td class="px-8 py-6 font-bold text-sm">${formatCurrency(channel.contribution, true)}</td>
            <td class="px-8 py-6"><span class="material-symbols-outlined ${trendUp ? "text-on-tertiary-container" : "text-on-error"}">${trendUp ? "trending_up" : "trending_down"}</span></td>
          </tr>
        `;
      })
      .join("");
  }
}

async function loadCrmQueue() {
  const response = await fetch("/api/live-crm-queue");
  if (!response.ok) {
    throw new Error("Could not load CRM queue.");
  }

  const data = await response.json();
  setText("crmConfidence", `${data.confidenceScore.toFixed(1)}%`);

  const queue = document.getElementById("crmQueue");
  if (queue) {
    queue.innerHTML = data.activeQueue
      .map((item) => {
        return `
          <div class="group px-8 py-6 hover:bg-surface-container-low transition-colors duration-200 cursor-pointer grid grid-cols-12 items-center">
            <div class="col-span-4 flex items-center gap-4">
              <div class="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center">
                <span class="material-symbols-outlined text-primary-container">account_balance_wallet</span>
              </div>
              <div>
                <div class="text-sm font-bold">${item.client}</div>
                <div class="text-[10px] text-outline uppercase font-semibold">Ref: ${item.ref}</div>
              </div>
            </div>
            <div class="col-span-3">
              <span class="text-xs font-medium text-on-surface-variant">${item.issue}</span>
            </div>
            <div class="col-span-2">
              <span class="${toPriorityClass(item.priority)}">${item.priority}</span>
            </div>
            <div class="col-span-2 text-right">
              <span class="text-xs font-bold text-outline">Last signal: ${item.signal}</span>
            </div>
            <div class="col-span-1 text-right">
              <button class="material-symbols-outlined text-outline group-hover:text-primary transition-colors">more_vert</button>
            </div>
          </div>
        `;
      })
      .join("");
  }
}

window.addEventListener("DOMContentLoaded", async () => {
  const path = window.location.pathname;
  const tasks = [];

  if (path === "/" || path === "/home") {
    tasks.push(loadOverview());
  }
  if (path === "/analytics" || path === "/markets") {
    tasks.push(loadMarkets());
  }
  if (path === "/revenue") {
    tasks.push(loadRevenue());
  }
  if (path === "/crm" || path === "/customers") {
    tasks.push(loadCrmQueue());
  }

  if (tasks.length === 0) {
    return;
  }

  try {
    await Promise.all(tasks);
  } catch (error) {
    console.error(error);
  }
});
