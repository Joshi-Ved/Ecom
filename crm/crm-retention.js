async function fetchRetentionData() {
  const response = await fetch('/api/crm-retention');
  if (!response.ok) {
    throw new Error('Unable to load CRM retention data.');
  }
  return response.json();
}

function appendListItems(container, items, formatter) {
  if (!container) return;
  container.innerHTML = '';
  items.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'flex items-center justify-between text-xs py-2 border-b border-slate-200 last:border-b-0';
    li.innerHTML = formatter(item);
    container.appendChild(li);
  });
}

window.addEventListener('DOMContentLoaded', async () => {
  try {
    const data = await fetchRetentionData();

    const retentionRate = document.getElementById('retentionRate');
    const churnRate = document.getElementById('churnRate');
    const saveRate = document.getElementById('saveRate');

    if (retentionRate) retentionRate.textContent = `${data.monthlyRetentionRate}%`;
    if (churnRate) churnRate.textContent = `${data.churnRate}%`;
    if (saveRate) saveRate.textContent = `${data.saveRateAfterIntervention}%`;

    appendListItems(
      document.getElementById('riskDriversList'),
      data.topRiskDrivers || [],
      (item) => `<span class="font-semibold text-slate-700">${item.label}</span><span class="font-bold text-slate-900">${item.weight}%</span>`
    );

    appendListItems(
      document.getElementById('retentionProgramsList'),
      data.retentionPrograms || [],
      (item) => `<span class="font-semibold text-slate-700">${item}</span>`
    );
  } catch (error) {
    const status = document.getElementById('retentionStatus');
    if (status) {
      status.textContent = error.message;
      status.className = 'text-xs text-red-700 mt-3';
    }
  }
});
