export type Counts = Record<number, number>;

// Euro notes and coins in cents, largest first.
export const UNITS = [20000, 10000, 5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5, 2, 1];

export const isNote = (u: number) => u >= 500;
export const unitLabel = (u: number) => (isNote(u) ? String(u / 100) : u >= 100 ? '€' + u / 100 : u + 'c');
export const metalOf = (u: number) => (u === 200 ? 'euro2' : u === 100 ? 'euro1' : u >= 10 ? 'brass' : 'copper');

export const TINT: Record<number, string> = {
  20000: '#B9D4E8',
  10000: '#F7B99A',
  5000: '#F6DE8D',
  2000: '#BFD8B8',
  1000: '#F2B8C6',
  500: '#CBB8E6',
};

const euro = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' });
export const fmt = (cents: number) => euro.format(cents / 100);
export const fmtShort = (cents: number) => (cents % 100 === 0 ? '€' + cents / 100 : fmt(cents));

export const totalOf = (c: Counts) => UNITS.reduce((a, u) => a + u * (c[u] || 0), 0);

export const noteUnitsOf = (c: Counts) => UNITS.filter((u) => isNote(u) && (c[u] || 0) > 0);
export const coinUnitsOf = (c: Counts) => UNITS.filter((u) => !isNote(u) && (c[u] || 0) > 0);

/** Accepts "12", "12.5", "12,50". Returns cents, or null when it is not a usable amount. */
export function parseAmount(raw: string): number | null {
  const s = raw.trim().replace(',', '.');
  if (!/^\d+(\.\d{1,2})?$/.test(s)) return null;
  const cents = Math.round(parseFloat(s) * 100);
  return cents > 0 ? cents : null;
}

export type SpendResult =
  | { ok: true; counts: Counts; paid: Counts; change: Counts }
  | { ok: false; error: string };

/**
 * Pay `amount` cents with the pieces the wallet really holds.
 * Picks the combination that overpays the least (fewest pieces on a tie),
 * then hands the difference back as change in the largest pieces possible.
 */
export function spend(counts: Counts, amount: number): SpendResult {
  const total = totalOf(counts);
  if (amount > total) return { ok: false, error: `That is more than the ${fmt(total)} available` };

  // Bounded knapsack over the pieces, split into 1, 2, 4... groups so it stays fast with many pieces.
  const limit = Math.min(total, amount + UNITS[0]);
  const items: { unit: number; n: number; value: number }[] = [];
  UNITS.forEach((u) => {
    let left = counts[u] || 0;
    for (let m = 1; left > 0; m *= 2) {
      const n = Math.min(m, left);
      items.push({ unit: u, n, value: u * n });
      left -= n;
    }
  });
  const best = new Int32Array(limit + 1).fill(-1); // fewest pieces to reach each sum, -1 = unreachable
  best[0] = 0;
  const took = items.map(() => new Uint8Array(limit + 1));
  items.forEach((it, k) => {
    for (let sum = limit; sum >= it.value; sum--) {
      const prev = best[sum - it.value];
      if (prev >= 0 && (best[sum] < 0 || prev + it.n < best[sum])) {
        best[sum] = prev + it.n;
        took[k][sum] = 1;
      }
    }
  });
  let target = -1;
  for (let sum = amount; sum <= limit; sum++) {
    if (best[sum] >= 0) {
      target = sum;
      break;
    }
  }
  if (target < 0) return { ok: false, error: 'Could not make that amount from the cash available' };

  const w: Counts = { ...counts };
  const paid: Counts = {};
  const change: Counts = {};
  let at = target;
  for (let k = items.length - 1; k >= 0; k--) {
    if (took[k][at]) {
      const it = items[k];
      paid[it.unit] = (paid[it.unit] || 0) + it.n;
      w[it.unit] -= it.n;
      at -= it.value;
    }
  }
  let back = target - amount;
  UNITS.forEach((y) => {
    while (back >= y) {
      back -= y;
      w[y] = (w[y] || 0) + 1;
      change[y] = (change[y] || 0) + 1;
    }
  });
  return { ok: true, counts: w, paid, change };
}
