import { useState } from 'react';
import { fmt, parseAmount } from './money';
import { availableIn, freeOf, historyOf, nameOf, spentThisMonth } from './actions';
import { FREE } from './store';
import type { State } from './store';
import { FREE_COLOR } from './AddCash';
type Panel = 'add' | 'move' | 'edit' | null;

type Props = {
  state: State;
  id: string;
  onBack: () => void;
  onPayHere: () => void;
  onMove: (from: string, to: string, cents: number) => string | null;
  onEdit: (id: string, name: string, budget: number | null) => string | null;
  onDelete: (id: string) => string | null;
};

const when = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });

export function EnvelopeDetail({ state, id, onBack, onPayHere, onMove, onEdit, onDelete }: Props) {
  const env = state.envelopes.find((e) => e.id === id)!;
  const others = [{ id: FREE, color: FREE_COLOR }, ...state.envelopes.filter((e) => e.id !== id)];
  const [panel, setPanel] = useState<Panel>(null);
  const [error, setError] = useState('');
  const [amount, setAmount] = useState('');
  const [to, setTo] = useState(FREE);
  const [name, setName] = useState(env.name);
  const [budget, setBudget] = useState(env.budget === null ? '' : String(env.budget / 100));

  const spent = spentThisMonth(state, id);
  const pct = env.budget ? Math.min(100, Math.round((spent / env.budget) * 100)) : 0;
  const free = freeOf(state);
  const history = historyOf(state, id).slice(0, 8);

  const open = (p: Panel) => {
    setError('');
    setPanel(panel === p ? null : p);
  };
  const done = (err: string | null) => {
    if (err) {
      setError(err);
      return false;
    }
    setError('');
    setPanel(null);
    return true;
  };

  return (
    <main className="screen detail">
      <button className="back" onClick={onBack} aria-label="Back to the envelopes">
        <span className="back-stitch" />
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M16 10H4M9 5l-5 5 5 5" fill="none" stroke="#F3DFC4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <header className="d-head">
        <span className="stamp">{env.name}</span>
        <div className="big small">{fmt(env.cents)}</div>
        <div className="sub">{env.budget ? `${fmt(spent)} spent of ${fmt(env.budget)} this month` : 'Set aside, no monthly budget'}</div>
        {env.budget ? (
          <div className="meter" role="img" aria-label={`${pct} percent of the monthly budget spent`}>
            <span className="meter-fill" style={{ width: pct + '%', background: env.color }} />
          </div>
        ) : null}
      </header>

      <div className="d-actions">
        <button className="d-btn primary" onClick={onPayHere} disabled={env.cents === 0}>
          <span className="p2-stitch pill-stitch" />
          Pay
        </button>
        <button className={'d-btn' + (panel === 'add' ? ' on' : '')} onClick={() => open('add')} aria-expanded={panel === 'add'} disabled={free === 0 && state.envelopes.length < 2}>
          <span className="p2-stitch pill-stitch" />
          Add
        </button>
        <button className={'d-btn' + (panel === 'move' ? ' on' : '')} onClick={() => open('move')} aria-expanded={panel === 'move'} disabled={env.cents === 0}>
          <span className="p2-stitch pill-stitch" />
          Move
        </button>
        <button className={'d-btn' + (panel === 'edit' ? ' on' : '')} onClick={() => open('edit')} aria-expanded={panel === 'edit'}>
          <span className="p2-stitch pill-stitch" />
          Edit
        </button>
      </div>

      {panel === 'add' && (
        <section className="sheet-card rise" aria-label="Add money to this envelope">
          <label className="field">
            <span>Amount to put in {env.name}</span>
            <input type="text" inputMode="decimal" autoComplete="off" placeholder="0,00" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </label>
          <p className="card-title">Take it from</p>
          <div className="to-row" role="group" aria-label="Take from">
            {others.map((o) => (
              <button key={o.id} className={'from-chip' + (o.id === to ? ' sel' : '')} style={{ background: o.color }} aria-pressed={o.id === to} onClick={() => setTo(o.id)}>
                {nameOf(state, o.id)} {fmt(availableIn(state, o.id))}
              </button>
            ))}
          </div>
          <p className="card-note">This uses cash that is already in your wallet. To bring in new cash, use Add cash on the wallet.</p>
          <div className="card-foot">
            <span />
            <button
              className="go"
              onClick={() => {
                const c = parseAmount(amount);
                if (c === null) return setError('Type an amount, like 12,50');
                if (done(onMove(to, id, c))) setAmount('');
              }}
            >
              Put in
            </button>
          </div>
        </section>
      )}

      {panel === 'move' && (
        <section className="sheet-card rise" aria-label="Move money">
          <label className="field">
            <span>Amount to move</span>
            <input type="text" inputMode="decimal" autoComplete="off" placeholder="0,00" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </label>
          <p className="card-title">Move it to</p>
          <div className="to-row" role="group" aria-label="Move to">
            {others.map((o) => (
              <button key={o.id} className={'from-chip' + (o.id === to ? ' sel' : '')} style={{ background: o.color }} aria-pressed={o.id === to} onClick={() => setTo(o.id)}>
                {nameOf(state, o.id)}
              </button>
            ))}
          </div>
          <p className="card-note">Cash in your wallet stays where it is. Only how it is split changes.</p>
          <div className="card-foot">
            <span />
            <button
              className="go"
              onClick={() => {
                const c = parseAmount(amount);
                if (c === null) return setError('Type an amount, like 12,50');
                if (done(onMove(id, to, c))) setAmount('');
              }}
            >
              Move
            </button>
          </div>
        </section>
      )}

      {panel === 'edit' && (
        <section className="sheet-card rise" aria-label="Edit envelope">
          <label className="field">
            <span>Name</span>
            <input type="text" value={name} maxLength={20} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="field">
            <span>Monthly budget in euro, empty for none</span>
            <input type="text" inputMode="decimal" autoComplete="off" placeholder="No budget" value={budget} onChange={(e) => setBudget(e.target.value)} />
          </label>
          <div className="card-foot">
            <button className="danger" onClick={() => done(onDelete(id))}>
              Delete envelope
            </button>
            <button
              className="go"
              onClick={() => {
                const b = budget.trim() === '' ? null : parseAmount(budget);
                if (budget.trim() !== '' && b === null) return setError('Type the budget like 300 or 300.50');
                done(onEdit(id, name, b));
              }}
            >
              Save
            </button>
          </div>
        </section>
      )}

      {error && (
        <p className="d-error" role="alert">
          {error}
        </p>
      )}

      <section className="history" aria-label="History">
        <h2>History</h2>
        {history.length === 0 && <p className="history-empty">Nothing yet. Payments and moves show up here.</p>}
        {history.map((h) => (
          <div key={h.id} className="h-row">
            <span className="h-date">{when.format(h.at)}</span>
            <span className="h-label">{h.label}</span>
            <span className={'h-amt' + (h.cents > 0 ? ' in' : '')}>
              {h.cents > 0 ? '+' : '-'}
              {fmt(Math.abs(h.cents))}
            </span>
          </div>
        ))}
      </section>
    </main>
  );
}
