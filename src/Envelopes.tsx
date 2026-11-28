import { useState } from 'react';
import { fmt, parseAmount, TINT, unitLabel } from './money';
import { freeOf, spentThisMonth } from './actions';
import type { State } from './store';

const ROT = [-1.1, 1, -0.8, 1.3];
const NOTE_UNITS = [10000, 5000, 2000, 1000, 500];

/** Which notes make up an envelope's money, largest first, at most five. Matches the sample amounts. */
function stripsFor(cents: number) {
  const out: number[] = [];
  let rem = cents;
  for (const u of NOTE_UNITS) {
    while (rem >= u && out.length < 5) {
      out.push(u);
      rem -= u;
    }
  }
  return out;
}

type Props = { state: State; onBack: () => void; onOpen: (id: string) => void; onCreate: (name: string, budget: number | null) => string | null };

export function Envelopes({ state, onBack, onOpen, onCreate }: Props) {
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [budget, setBudget] = useState('');
  const [error, setError] = useState('');
  const n = state.envelopes.length;
  const btnTop = 84 + (n - 1) * 150 + 196 + 28;
  const height = btnTop + (adding ? 330 : 100);

  const create = () => {
    const b = budget.trim() === '' ? null : parseAmount(budget);
    if (budget.trim() !== '' && b === null) return setError('Type the budget like 300 or 300.50');
    const err = onCreate(name, b);
    if (err) return setError(err);
    setAdding(false);
    setName('');
    setBudget('');
    setError('');
  };

  return (
    <main className="frame" style={{ height: `max(${height}px, 100dvh)` }}>
      {state.envelopes.map((e, i) => (
        <div key={e.id} className="env2" style={{ top: 84 + i * 150, zIndex: i + 1, transform: `rotate(${ROT[i % 4]}deg)` }}>
          {stripsFor(e.cents).map((u, j) => (
            <div key={j} className="strip" style={{ left: 34 + j * 52, background: TINT[u], transform: `rotate(${(j % 2 ? 4 : -4) + j}deg)` }}>
              {unitLabel(u)}
            </div>
          ))}
          <button className="env2-paper" onClick={() => onOpen(e.id)} aria-label={`${e.name}, ${fmt(e.cents)} left. Open envelope`} style={{ background: e.color, borderStyle: e.budget ? 'solid' : 'dashed' }}>
            <svg width="330" height="76" viewBox="0 0 330 76" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, display: 'block', overflow: 'visible' }}>
              <path d="M1 1L165 68L329 1" fill="none" stroke="#3B2342" strokeWidth="1.5" strokeLinejoin="round" opacity=".4" />
              <circle cx="165" cy="68" r="9" fill="#F3DFC4" stroke="#3B2342" strokeWidth="1.5" />
            </svg>
            <span className="env2-name">{e.name}</span>
            <span className="env2-amt">{fmt(e.cents)}</span>
            <svg width="120" height="8" viewBox="0 0 120 8" aria-hidden="true" style={{ position: 'absolute', right: 18, top: 122, display: 'block' }}>
              <path d="M2 5Q14 1 26 4T50 4T74 3T98 5T118 3" fill="none" stroke="#3B2342" strokeWidth="2" strokeLinecap="round" opacity=".5" />
            </svg>
            <span className="env2-meta">{e.budget ? `${fmt(spentThisMonth(state, e.id))} spent of ${fmt(e.budget)}` : 'Set aside'}</span>
          </button>
        </div>
      ))}
      <div className="new-env" style={{ top: btnTop }}>
        {!adding && (
          <button className="d-btn wide" onClick={() => setAdding(true)}>
            <span className="p2-stitch pill-stitch" />
            + New envelope
          </button>
        )}
        {adding && (
          <section className="sheet-card rise" aria-label="New envelope">
            <label className="field">
              <span>Name</span>
              <input type="text" value={name} maxLength={20} placeholder="Holiday, Gifts, Rent" onChange={(e) => setName(e.target.value)} />
            </label>
            <label className="field">
              <span>Monthly budget in euro, empty for none</span>
              <input type="text" inputMode="decimal" autoComplete="off" placeholder="No budget" value={budget} onChange={(e) => setBudget(e.target.value)} />
            </label>
            {error && <p className="d-error inline">{error}</p>}
            <div className="card-foot">
              <button className="danger" onClick={() => { setAdding(false); setError(''); }}>
                Cancel
              </button>
              <button className="go" onClick={create}>
                Create
              </button>
            </div>
          </section>
        )}
      </div>
      <div className="free-note">
        <b>{fmt(freeOf(state))}</b> free
        <span>not in an envelope</span>
      </div>
      <button className="back" onClick={onBack} aria-label="Back to the wallet">
        <span className="back-stitch" />
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M16 10H4M9 5l-5 5 5 5" fill="none" stroke="#F3DFC4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </main>
  );
}
