import { fmt, totalOf } from './money';
import { walletHistory } from './actions';
import type { State } from './store';

const when = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });

export function History({ state, onBack }: { state: State; onBack: () => void }) {
  const rows = walletHistory(state).slice(0, 40);
  return (
    <main className="screen detail">
      <button className="back" onClick={onBack} aria-label="Back to the wallet">
        <span className="back-stitch" />
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M16 10H4M9 5l-5 5 5 5" fill="none" stroke="#F3DFC4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <header className="d-head">
        <span className="stamp">History</span>
        <div className="big small">{fmt(totalOf(state.notes))}</div>
        <div className="sub">in your wallet now</div>
      </header>
      <section className="history" aria-label="Payments and cash added">
        {rows.length === 0 && <p className="history-empty">Nothing yet. When you pay or add cash, it shows up here.</p>}
        {rows.map((h) => (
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
