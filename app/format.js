// DealHunt 2026 — money and discount maths, kept apart from rendering
// so the numbers on every card come from one place and always agree:
// the % off badge is computed from was/now, never typed by hand.

export function money(value) {
  const fixed = Number(value).toFixed(2);
  const trimmed = fixed.endsWith('.00') ? fixed.slice(0, -3) : fixed;
  const parts = trimmed.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return '$' + parts.join('.');
}

export function percentOff(deal) {
  return Math.round((1 - deal.now / deal.was) * 100);
}

export function saving(deal) {
  return deal.was - deal.now;
}

export const VERDICTS = {
  low: { label: 'REAL DEAL — new low', cls: 'v-low' },
  strong: { label: 'REAL DEAL — strong price', cls: 'v-strong' },
  routine: { label: 'OK SALE — routine price', cls: 'v-routine' },
  watch: { label: 'SMALL CUT — read the note', cls: 'v-watch' },
};

export function totalSaving(deals) {
  return deals.reduce((sum, deal) => sum + saving(deal), 0);
}
