import { UNITS, fmt, spend, totalOf } from './money';
import type { Counts } from './money';
import { FREE } from './store';
import { ENVELOPES_ENABLED } from './config';
import type { Entry, State } from './store';

const uid = () => Math.random().toString(36).slice(2, 9);
const entry = (envelopeId: string, cents: number, label: string): Entry => ({ id: uid(), at: Date.now(), envelopeId, cents, label });

export const COLORS = ['#BFD8B8', '#F2B8C6', '#CBB8E6', '#F7B99A', '#F6DE8D', '#B9D4E8'];

const sameMonth = (a: number, b: number) => {
  const x = new Date(a);
  const y = new Date(b);
  return x.getFullYear() === y.getFullYear() && x.getMonth() === y.getMonth();
};

/** Money paid out of an envelope so far this month. */
export const spentThisMonth = (s: State, envelopeId: string) =>
  s.log.filter((e) => e.envelopeId === envelopeId && e.label.startsWith('Paid') && sameMonth(e.at, Date.now())).reduce((a, e) => a - e.cents, 0);

export const historyOf = (s: State, envelopeId: string) => s.log.filter((e) => e.envelopeId === envelopeId).sort((a, b) => b.at - a.at);

/** Cash in the wallet that is not in any envelope. */
export const freeOf = (s: State) => totalOf(s.notes) - (ENVELOPES_ENABLED ? s.envelopes.reduce((a, e) => a + e.cents, 0) : 0);

/** How much a source can give: an envelope's money, or the free money. */
export const availableIn = (s: State, id: string) => (id === FREE ? freeOf(s) : (s.envelopes.find((e) => e.id === id)?.cents ?? 0));
export const nameOf = (s: State, id: string) => (id === FREE ? (ENVELOPES_ENABLED ? 'Free' : 'your wallet') : (s.envelopes.find((e) => e.id === id)?.name ?? ''));

/** New cash goes into the wallet pockets. It starts as Free, or goes straight into one envelope. */
export function addCash(s: State, envelopeId: string, add: Counts): State | string {
  const sum = totalOf(add);
  if (sum <= 0) return 'Pick at least one note';
  const notes: Counts = { ...s.notes };
  UNITS.forEach((u) => {
    if (add[u]) notes[u] = (notes[u] || 0) + add[u];
  });
  return {
    ...s,
    notes,
    envelopes: s.envelopes.map((x) => (x.id === envelopeId ? { ...x, cents: x.cents + sum } : x)),
    log: [...s.log, entry(envelopeId, sum, 'Cash added')],
  };
}

/** Move money between envelopes, or to and from Free. The cash in the wallet does not change. */
export function moveMoney(s: State, fromId: string, toId: string, cents: number): State | string {
  const known = (id: string) => id === FREE || s.envelopes.some((x) => x.id === id);
  if (!known(fromId) || !known(toId) || fromId === toId) return 'Pick another place to move it';
  if (cents <= 0) return 'Type an amount, like 12,50';
  const have = availableIn(s, fromId);
  if (cents > have) return `More than the ${fmt(have)} in ${nameOf(s, fromId)}`;
  return {
    ...s,
    envelopes: s.envelopes.map((x) => (x.id === fromId ? { ...x, cents: x.cents - cents } : x.id === toId ? { ...x, cents: x.cents + cents } : x)),
    log: [...s.log, entry(fromId, -cents, `Moved to ${nameOf(s, toId)}`), entry(toId, cents, `Moved from ${nameOf(s, fromId)}`)],
  };
}

export function editEnvelope(s: State, id: string, name: string, budget: number | null): State | string {
  const n = name.trim();
  if (!n) return 'Give the envelope a name';
  if (s.envelopes.some((x) => x.id !== id && x.name.toLowerCase() === n.toLowerCase())) return 'You already have an envelope with that name';
  return { ...s, envelopes: s.envelopes.map((x) => (x.id === id ? { ...x, name: n, budget } : x)) };
}

export function deleteEnvelope(s: State, id: string): State | string {
  const e = s.envelopes.find((x) => x.id === id);
  if (!e) return 'Envelope not found';
  if (s.envelopes.length <= 1) return 'Keep at least one envelope';
  if (e.cents > 0) return 'Move the money out first';
  return { ...s, envelopes: s.envelopes.filter((x) => x.id !== id), log: s.log.filter((x) => x.envelopeId !== id) };
}

export function createEnvelope(s: State, name: string, budget: number | null): State | string {
  const n = name.trim();
  if (!n) return 'Give the envelope a name';
  if (s.envelopes.some((x) => x.name.toLowerCase() === n.toLowerCase())) return 'You already have an envelope with that name';
  const color = COLORS[s.envelopes.length % COLORS.length];
  return { ...s, envelopes: [...s.envelopes, { id: uid(), name: n, color, budget, cents: 0 }] };
}

export type PayResult = { state: State; paid: Counts; change: Counts };

/** Pay a typed amount at a place. The wallet picks the notes and coins and hands back any change. */
export function payAmount(s: State, envelopeId: string, cents: number, place: string): PayResult | string {
  if (envelopeId !== FREE && !s.envelopes.some((x) => x.id === envelopeId)) return 'Pick where it comes from';
  if (cents <= 0) return 'Type an amount, like 23,50';
  const have = availableIn(s, envelopeId);
  if (cents > have) return `More than the ${fmt(have)} left in ${nameOf(s, envelopeId)}`;

  const r = spend({ ...s.notes }, cents);
  if (!r.ok) return r.error;

  const notes: Counts = {};
  UNITS.forEach((u) => {
    if ((r.counts[u] || 0) > 0) notes[u] = r.counts[u];
  });
  return {
    paid: r.paid,
    change: r.change,
    state: {
      ...s,
      notes,
      envelopes: s.envelopes.map((x) => (x.id === envelopeId ? { ...x, cents: x.cents - cents } : x)),
      log: [...s.log, entry(envelopeId, -cents, `Paid at ${place}`)],
    },
  };
}

/** Everything paid out this month, whatever it was paid from. */
export const spentAll = (s: State) => s.log.filter((e) => e.label.startsWith('Paid') && sameMonth(e.at, Date.now())).reduce((t, e) => t - e.cents, 0);

/** The wallet's own history: payments and cash added, newest first. */
export const walletHistory = (s: State) => s.log.filter((e) => e.envelopeId === FREE && (e.label.startsWith('Paid') || e.label === 'Cash added')).sort((x, y) => y.at - x.at);
