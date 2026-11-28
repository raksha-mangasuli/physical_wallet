import { Coin, Note } from './Note';
import { TINT, fmt, metalOf, totalOf, unitLabel } from './money';
import { spentAll } from './actions';
import type { State } from './store';

const NOTES = [10000, 5000, 2000, 1000, 500];
const COINS = [200, 100, 50, 20, 10, 5, 2, 1];
const TILT: Record<number, number> = { 10000: -1.5, 5000: 1.2, 2000: -1, 1000: 1.6, 500: -1.2 };

const flapSvg = `<svg width="355" height="66" viewBox="0 0 355 66" aria-hidden="true" style="display:block">
<path d="M0 30Q0 0 30 0H325Q355 0 355 30V40Q355 56 337 58L197 64Q177 66 158 64L18 58Q0 56 0 40Z" fill="#5B3A60" stroke="#2A1730" stroke-width="1.5"/>
<path d="M14 30Q14 12 32 12H323Q341 12 341 30V38Q341 47 330 49L196 54Q177 55 159 54L25 49Q14 47 14 38Z" fill="none" stroke="#E9C9A8" stroke-width="1.4" stroke-dasharray="5 5"/>
<path d="M177 46C200 60 224 52 244 36" fill="none" stroke="#F3DFC4" stroke-width="1.5" stroke-linecap="round"/>
<circle cx="177" cy="44" r="11" fill="#F3DFC4" stroke="#2A1730" stroke-width="1.5"/>
<circle cx="177" cy="44" r="5" fill="none" stroke="#B88A5E" stroke-width="1.5"/></svg>`;

const envLinkSvg = `<svg width="300" height="96" viewBox="0 0 300 96" aria-hidden="true" style="display:block;overflow:visible">
<g transform="rotate(4 175 60)"><rect x="100" y="14" width="150" height="100" rx="5" fill="#F2B8C6" stroke="#3B2342" stroke-width="1.5"/></g>
<g transform="rotate(-3 83 60)"><rect x="8" y="18" width="150" height="100" rx="5" fill="#BFD8B8" stroke="#3B2342" stroke-width="1.5"/>
<rect x="28" y="30" width="110" height="26" rx="5" fill="none" stroke="#3B2342" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="83" y="48" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="12" letter-spacing="2.4" fill="#3B2342">HISTORY</text></g></svg>`;

type Props = {
  state: State;
  onClose: () => void;
  onHistory: () => void;
  onPayAmount: () => void;
  onAddCash: () => void;
};

export function Wallet({ state, onClose, onHistory, onPayAmount, onAddCash }: Props) {
  const total = totalOf(state.notes);
  const coinTotal = COINS.reduce((a, u) => a + u * (state.notes[u] || 0), 0);
  const spent = spentAll(state);

  return (
    <main className="frame">
      <div className="wallet2">
        <div className="leather-grain" />
        <button className="flap" onClick={onClose} aria-label="Close the wallet" dangerouslySetInnerHTML={{ __html: flapSvg }} />
        <div className="total-tag">
          <span className="hole" />
          {fmt(total)}
        </div>

        <div className="pockets2">
          {NOTES.map((u) => {
            const count = state.notes[u] || 0;
            const k = Math.min(count, 3);
            return (
              <div key={u} className="pocket2" role="img" aria-label={count > 0 ? `${count} ${unitLabel(u)} euro notes` : `No ${unitLabel(u)} euro notes`}>
                <span className="p2-back" />
                {Array.from({ length: k }, (_, j) => {
                  const d = k - 1 - j;
                  const rot = d === 0 ? TILT[u] : TILT[u] + (d % 2 ? 2.4 : -2.4);
                  const left = 12 + (d % 2 ? 4 : -2);
                  const top = 34 - d * 8;
                  return d === 0 ? (
                    <span key={j} className="nl p2-top" style={{ left, top, transform: `rotate(${rot}deg) scale(.55)` }}>
                      <Note label={unitLabel(u)} tint={TINT[u]} />
                    </span>
                  ) : (
                    <span key={j} className="nl p2-card" style={{ left, top, background: TINT[u], transform: `rotate(${rot}deg)` }} />
                  );
                })}
                <span className="p2-front" style={{ opacity: count > 0 ? 1 : 0.7 }}>
                  <span className="p2-stitch" />
                  {count > 0 ? `×${count}` : 'empty'}
                </span>
              </div>
            );
          })}
          <div className="coin-card">
            <span className="p2-stitch round" />
            <span className="coin-sub">{fmt(coinTotal)} in coins</span>
            <div className="coin-grid" role="img" aria-label={`Coins: ${fmt(coinTotal)}`}>
              {COINS.map((u) => {
                const n = state.notes[u] || 0;
                return (
                  <span key={u} className={'cg' + (n === 0 ? ' none' : '')}>
                    <Coin label={unitLabel(u)} metal={metalOf(u)} size={33} />
                    <span className="cg-n">{n > 0 ? `×${n}` : '0'}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <button className="env-link" onClick={onHistory} aria-label="Open your history" dangerouslySetInnerHTML={{ __html: envLinkSvg }} />
        <div className="lip">
          <span className="p2-stitch lipstitch" />
        </div>
      </div>

      <section className="tray dock" aria-label="Your money">
        <div className="split">
          <div>
            <span className="cap dark">In your wallet</span>
            <b>{fmt(total)}</b>
          </div>
          <div>
            <span className="cap dark">Spent this month</span>
            <b>{fmt(spent)}</b>
          </div>
        </div>
        <div className="dock-btns">
          <button className="go" onClick={onPayAmount}>
            Pay
          </button>
          <button className="go ghost" onClick={onAddCash}>
            Add cash
          </button>
        </div>
      </section>
    </main>
  );
}
