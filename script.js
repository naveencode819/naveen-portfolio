const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');
menuButton?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();

// GoatCounter visitor-count integration:
// Replace YOUR_GOATCOUNTER_CODE in the script tag in index.html.
// The public counter endpoint can then be queried for the total page views.
(async () => {
  const countEl = document.getElementById('visitor-count');
  const script = document.querySelector('script[data-goatcounter]');
  const endpoint = script?.getAttribute('data-goatcounter');
  const match = endpoint?.match(/https:\/\/([^/]+)\.goatcounter\.com\/count/);
  if (!match || match[1] === 'YOUR_GOATCOUNTER_CODE') return;
  try {
    const response = await fetch(`https://${match[1]}.goatcounter.com/counter/TOTAL.json`);
    if (!response.ok) return;
    const data = await response.json();
    if (data.count != null) countEl.textContent = Number(data.count).toLocaleString();
  } catch (_) { /* Keep the neutral placeholder if the counter is unavailable. */ }
})();