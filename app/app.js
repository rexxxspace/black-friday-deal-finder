// DealHunt 2026 — rendering and the working controls.
// One job: take the deals from data.js, draw the hero stats and the
// cards, and re-draw whenever search, category, store, discount or
// sort changes. All maths comes from format.js so card numbers agree.

import { DEALS, CATEGORIES, STORES, CHECKED } from './data.js';
import { money, percentOff, saving, totalSaving, VERDICTS } from './format.js';

const state = { query: '', category: 'All', store: 'All stores', minOff: 0, sort: 'percent' };

const grid = document.getElementById('deal-grid');
const emptyState = document.getElementById('empty-state');
const resultCount = document.getElementById('result-count');

function initials(name) {
  return name.replace(/^(Apple|Sony|LG|Samsung|Nintendo|Meta|Dyson|LEGO|Amazon|Ring|Beats|Hisense|Insignia|KitchenAid|Instant|Keurig|T-Fal|Sharpie|PlayStation)\s+/i, '').split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
}

function visibleDeals() {
  const q = state.query.trim().toLowerCase();
  const list = DEALS.filter((deal) => {
    if (state.category !== 'All' && deal.category !== state.category) return false;
    if (state.store !== 'All stores' && deal.store !== state.store) return false;
    if (percentOff(deal) < state.minOff) return false;
    if (q && !(deal.name + ' ' + deal.store + ' ' + deal.category).toLowerCase().includes(q)) return false;
    return true;
  });
  const by = {
    percent: (a, b) => percentOff(b) - percentOff(a),
    saving: (a, b) => saving(b) - saving(a),
    low: (a, b) => a.now - b.now,
    high: (a, b) => b.now - a.now,
  }[state.sort];
  return list.sort(by);
}

function cardHtml(deal) {
  const off = percentOff(deal);
  const verdict = VERDICTS[deal.verdict];
  return `<article class="card">
    <div class="tile tile-${deal.category.toLowerCase()}"><span class="tile-initials">${initials(deal.name)}</span><span class="off-badge">-${off}%</span></div>
    <div class="card-body">
      <p class="card-meta">${deal.category} · ${deal.store}</p>
      <h2 class="card-name">${deal.name}</h2>
      <p class="prices"><span class="now">${money(deal.now)}</span> <span class="was">${money(deal.was)}</span></p>
      <p class="save-line">Save ${money(saving(deal))} (${off}% off)</p>
      <p class="verdict ${verdict.cls}">${verdict.label}</p>
      <p class="note">${deal.note}</p>
      <p class="checked">${CHECKED} · Source: ${deal.source}</p>
      <a class="store-link" href="${deal.url}" target="_blank" rel="noopener">See it at ${deal.store} →</a>
    </div>
  </article>`;
}

function render() {
  const list = visibleDeals();
  grid.innerHTML = list.map(cardHtml).join('');
  emptyState.hidden = list.length !== 0;
  resultCount.textContent = `Showing ${list.length} of ${DEALS.length} checked deals`;
}

function renderHero() {
  const best = Math.max(...DEALS.map(percentOff));
  document.getElementById('hero-stats').innerHTML =
    `<div class="stat"><strong>${DEALS.length}</strong><span>checked deals</span></div>` +
    `<div class="stat"><strong>${money(totalSaving(DEALS))}</strong><span>total savings vs usual prices</span></div>` +
    `<div class="stat"><strong>${best}%</strong><span>biggest discount</span></div>` +
    `<div class="stat"><strong>${STORES.length - 1}</strong><span>stores covered</span></div>`;
}

function renderChips() {
  const wrap = document.getElementById('category-chips');
  wrap.innerHTML = CATEGORIES.map((cat) =>
    `<button type="button" class="chip${cat === state.category ? ' chip-on' : ''}" data-category="${cat}">${cat}</button>`).join('');
  wrap.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => { state.category = chip.dataset.category; renderChips(); render(); });
  });
}

function wireControls() {
  document.getElementById('search').addEventListener('input', (event) => { state.query = event.target.value; render(); });
  const storeSelect = document.getElementById('store-filter');
  storeSelect.innerHTML = STORES.map((store) => `<option>${store}</option>`).join('');
  storeSelect.addEventListener('change', () => { state.store = storeSelect.value; render(); });
  const discountSelect = document.getElementById('discount-filter');
  discountSelect.addEventListener('change', () => { state.minOff = Number(discountSelect.value); render(); });
  const sortSelect = document.getElementById('sort-order');
  sortSelect.addEventListener('change', () => { state.sort = sortSelect.value; render(); });
}

// Screenshot helpers: ?shot=tech opens the Tech filter already
// applied, ?shot=grid scrolls straight to the deals grid, so the
// maker's screenshots can show the filters visibly working.
const shotMode = new URLSearchParams(location.search).get('shot');
if (shotMode === 'tech') state.category = 'Tech';

renderHero();
renderChips();
wireControls();
render();
if (shotMode === 'grid') document.getElementById('deal-grid').scrollIntoView();
window.__shotReady = true;
