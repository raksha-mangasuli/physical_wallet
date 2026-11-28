import { useState } from 'react';
import { Note } from './Note';
import { TINT, fmt, unitLabel } from './money';
import type { Counts } from './money';
import { freeOf, nameOf } from './actions';
import { FREE } from './store';
import { ENVELOPES_ENABLED } from './config';
import type { State } from './store';

const UNITS_IN = [500, 1000, 2000, 5000, 10000];
export const FREE_COLOR = '#F3DFC4';

type Props = { state: State; onBack: () => void; onAdd: (target: string, counts: Counts) => string | null };

/** New cash from outside: it goes into the wallet, as Free money or straight into an envelope. */
export function AddCash({ state, onBack, onAdd }: Props) {
  const [counts, setCounts] = useState<Counts>({});
  const [target, setTarget] = useState(FREE);
  const [error, setError] = useState('');
  const [added, setAdded] = useState<number | null>(null);
  const sum = UNITS_IN.reduce((a, u) => a + u * (counts[u] || 0), 0);

  const submit = () => {
    const err = onAdd(target, counts);
    if (err) return setError(err);
    setAdded(sum);
    setCounts({});
    setError('');
  };

  return (
    <main className="screen detail">
      <button className="back" onClick={onBack} aria-label="Back to the wallet">
        <span className="back-stitch" />
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M16 10H4M9 5l-5 5 5 5" fill="none" stroke="#F3DFC4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <header className="d-head">
        <span className="stamp">Add cash</span>
        <div className="big small">{fmt(freeOf(state))}</div>
        <div className="sub">in your wallet now</div>
      </header>

      <section className="sheet-card" aria-label="Notes you are adding">
        <p className="card-title">Which notes are you putting in?</p>
        {UNITS_IN.map((u) => (
          <div key={u} className="add-row">
            <span className="add-note">
              <span className="add-note-inner">
                <Note label={unitLabel(u)} tint={TINT[u]} />
              </span>
            </span>
            <button className="step" aria-label={`One less ${unitLabel(u)} euro note`} onClick={() => setCounts({ ...counts, [u]: Math.max(0, (counts[u] || 0) - 1) })}>
              -
            </button>
            <span className="step-n">{counts[u] || 0}</span>
            <button className="step" aria-label={`One more ${unitLabel(u)} euro note`} onClick={() => setCounts({ ...counts, [u]: (counts[u] || 0) + 1 })}>
              +
            </button>
          </div>
        ))}
        {ENVELOPES_ENABLED && (
          <>
        <p className="card-title spaced" id="where-in">
          Where does it go?
        </p>
        <div className="to-row" role="group" aria-labelledby="where-in">
          {[{ id: FREE, color: FREE_COLOR }, ...state.envelopes].map((e) => (
            <button key={e.id} className={'from-chip' + (e.id === target ? ' sel' : '')} style={{ background: e.color }} aria-pressed={e.id === target} onClick={() => setTarget(e.id)}>
              {nameOf(state, e.id)}
            </button>
          ))}
        </div>
        <p className="card-note">{target === FREE ? 'Free money is not set aside for anything yet. You can move it into an envelope later.' : `All of it goes into ${nameOf(state, target)}.`}</p>
          </>
        )}
        {error && (
          <p className="d-error inline" role="alert">
            {error}
          </p>
        )}
        <div className="card-foot">
          <span className="card-total">{fmt(sum)}</span>
          <button className="go" disabled={sum === 0} onClick={submit}>
            Put in wallet
          </button>
        </div>
        {added !== null && (
          <p className="card-note" role="status">
            Added {fmt(added)}.
          </p>
        )}
      </section>
    </main>
  );
}
