import type { Counts } from './money';

export type Envelope = {
  id: string;
  name: string;
  color: string;
  /** Monthly budget in cents. null means money set aside, not part of the monthly budget. */
  budget: number | null;
  cents: number;
};

/** One line of envelope history. cents is positive for money in, negative for money out. */
export type Entry = { id: string; at: number; envelopeId: string; cents: number; label: string };

export type State = {
  /** Notes and coins in the wallet (unit in cents -> count). Coins are real pieces. */
  notes: Counts;
  envelopes: Envelope[];
  log: Entry[];
};

/** Id used for money that is in the wallet but not in any envelope. */
export const FREE = 'free';

const KEY = 'cashwallet.v4';

// Sample data only. Wallet total is €642.50: €600.50 sits in envelopes and €42.00 is free.
export const seed = (): State => ({
  notes: { 10000: 4, 5000: 3, 2000: 3, 1000: 2, 500: 1, 200: 2, 100: 2, 50: 2, 20: 1, 10: 2, 5: 1, 2: 2, 1: 1 },
  envelopes: [
    { id: 'groceries', name: 'Groceries', color: '#BFD8B8', budget: 30000, cents: 18620 },
    { id: 'going-out', name: 'Going out', color: '#F2B8C6', budget: 15000, cents: 6400 },
    { id: 'transport', name: 'Transport', color: '#CBB8E6', budget: 10000, cents: 4130 },
    { id: 'safety-net', name: 'Safety net', color: '#F7B99A', budget: null, cents: 30900 },
  ],
  log: [],
});

export function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw) as State;
      if (s && s.notes && Array.isArray(s.envelopes) && s.envelopes.length > 0) {
        if (!Array.isArray(s.log)) s.log = [];
        return s;
      }
    }
  } catch {
    /* private mode or bad data: fall back to the sample */
  }
  return seed();
}

export function save(s: State) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* storage unavailable: the app keeps working for this visit */
  }
}
