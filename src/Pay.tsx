import { useState } from 'react';
import { Coin, Note } from './Note';
import { SHOPS, ShopTile, shopById } from './shops';
import { TINT, fmt, isNote, metalOf, parseAmount, unitLabel, UNITS } from './money';
import type { Counts } from './money';
import { FREE } from './store';
import type { State } from './store';
import { availableIn } from './actions';
import { ENVELOPES_ENABLED } from './config';
import { FREE_COLOR } from './AddCash';

type Done = { paid: Counts; change: Counts; cents: number; shopId: string; envId: string };
type Props = {
  state: State;
  envelopeId: string;
  onBack: () => void;
  onPay: (envelopeId: string, cents: number, place: string) => { paid: Counts; change: Counts } | string;
};

const pieces = (map: Counts) => {
  const us = UNITS.filter((u) => map[u]);
  return { notes: us.filter(isNote), coins: us.filter((u) => !isNote(u)) };
};
const LAST = 'cashwallet.lastpay';
const lastPay = (): { env?: string; shop?: string } => {
  try {
    return JSON.parse(localStorage.getItem(LAST) || '{}');
  } catch {
    return {};
  }
};
const spread = [-70, 20, -25, 60, -50, 35];

export function Pay({ state, envelopeId, onBack, onPay }: Props) {
  const [value, setValue] = useState('');
  const last = lastPay();
  const exists = (id?: string) => !!id && (id === FREE || state.envelopes.some((e) => e.id === id));
  const [shopId, setShopId] = useState(SHOPS.some((x) => x.id === last.shop) ? (last.shop as string) : 'supermarket');
  const [envId, setEnvId] = useState(!ENVELOPES_ENABLED ? FREE : exists(envelopeId) ? envelopeId : exists(last.env) ? (last.env as string) : state.envelopes[0].id);
  const [error, setError] = useState('');
  const [done, setDone] = useState<Done | null>(null);
  const wallet = { id: FREE, name: ENVELOPES_ENABLED ? 'Free' : 'Wallet', color: FREE_COLOR };
  const sources = ENVELOPES_ENABLED ? [...state.envelopes.map((e) => ({ id: e.id, name: e.name, color: e.color })), wallet] : [wallet];
  const env = sources.find((e) => e.id === envId) ?? sources[0];
  const left = availableIn(state, env.id);

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const cents = parseAmount(value);
    if (cents === null) return setError('Type what you are paying, like 23,50');
    const r = onPay(env.id, cents, shopById(shopId).name);
    if (typeof r === 'string') return setError(r);
    setError('');
    try {
      localStorage.setItem(LAST, JSON.stringify({ env: env.id, shop: shopId }));
    } catch {
      /* storage unavailable: nothing is remembered */
    }
    setDone({ ...r, cents, shopId, envId: env.id });
  };

  const back = (
    <button className="back" onClick={onBack} aria-label="Back">
      <span className="back-stitch" />
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M16 10H4M9 5l-5 5 5 5" fill="none" stroke="#F3DFC4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );

  if (done) {
    const shop = shopById(done.shopId);
    const from = sources.find((e) => e.id === done.envId) ?? env;
    const p = pieces(done.paid);
    const c = pieces(done.change);
    const fly = [...p.notes.flatMap((u) => Array(done.paid[u]).fill(u) as number[]), ...p.coins.flatMap((u) => Array(done.paid[u]).fill(u) as number[])].slice(0, 6);
    const hasChange = c.notes.length + c.coins.length > 0;
    return (
      <main className="screen detail pay-screen">
        {back}
        <header className="d-head">
          <span className="stamp">Paid</span>
          <div className="big small">{fmt(done.cents)}</div>
          <div className="sub">
            at {shop.name}{!ENVELOPES_ENABLED ? '' : from.id === FREE ? ', from free money' : `, from ${from.name}`}
          </div>
        </header>

        <div className="stage" aria-hidden="true">
          <div className="stage-shop">
            <ShopTile shop={shop} color={from.color} big />
            <span className="paid-stamp">Paid</span>
          </div>
          {fly.map((u, i) => (
            <span key={i} className={'flyer' + (isNote(u) ? '' : ' coinfly')} style={{ ['--x' as string]: spread[i % spread.length] + 'px', animationDelay: i * 0.13 + 's' }}>
              {isNote(u) ? (
                <span className="flyer-note">
                  <Note label={unitLabel(u)} tint={TINT[u]} />
                </span>
              ) : (
                <Coin label={unitLabel(u)} metal={metalOf(u)} size={36} />
              )}
            </span>
          ))}
        </div>

        <div aria-live="polite" className="sr-only">
          Paid {fmt(done.cents)} at {shop.name}
        </div>

        {hasChange && (
          <section className="change-card pop-in" style={{ animationDelay: fly.length * 0.13 + 0.7 + 's' }}>
            <div className="cap dark">Change back in your wallet</div>
            <div className="chips tall">
              {c.notes.map((u, i) => (
                <span key={u} className="chip-note big" style={{ marginLeft: i ? -40 : 0 }}>
                  <span className="chip-note-inner big">
                    <Note label={unitLabel(u)} tint={TINT[u]} />
                  </span>
                  {done.change[u] > 1 && <span className="pill-count">×{done.change[u]}</span>}
                </span>
              ))}
              {c.coins.map((u, i) => (
                <span key={u} className="chip-coin big" style={{ marginLeft: i || c.notes.length ? -6 : 0 }}>
                  <Coin label={unitLabel(u)} metal={metalOf(u)} size={38} />
                  {done.change[u] > 1 && <span className="pill-count coin">×{done.change[u]}</span>}
                </span>
              ))}
            </div>
          </section>
        )}

        <button className="go wide" onClick={onBack}>
          Done
        </button>
      </main>
    );
  }

  return (
    <main className="screen detail pay-screen">
      {back}
      <header className="d-head">
        <span className="stamp">Pay</span>
        <div className="big small">{fmt(left)}</div>
        <div className="sub">{!ENVELOPES_ENABLED ? 'in your wallet' : env.id === FREE ? 'free to spend, not in an envelope' : `left in ${env.name}`}</div>
      </header>

      <form onSubmit={submit}>
        <label className="slip pay-slip">
          <span className="slip-label">I am paying €</span>
          <input type="text" inputMode="decimal" autoComplete="off" placeholder="0,00" value={value} onChange={(e) => setValue(e.target.value)} aria-label="Amount you are paying in euros" />
        </label>

        <p className="card-title spaced" id="where">
          Where is it going?
        </p>
        <div className="shops" role="radiogroup" aria-labelledby="where">
          {SHOPS.map((s) => (
            <button type="button" key={s.id} role="radio" aria-checked={s.id === shopId} className={'shop-btn' + (s.id === shopId ? ' sel' : '')} onClick={() => setShopId(s.id)}>
              <ShopTile shop={s} color={env.color} />
            </button>
          ))}
        </div>

        {ENVELOPES_ENABLED && (
          <>
        <p className="card-title spaced" id="from">
          Paying from
        </p>
        <div className="to-row" role="group" aria-labelledby="from">
          {sources.map((e) => (
            <button type="button" key={e.id} className={'from-chip' + (e.id === env.id ? ' sel' : '')} style={{ background: e.color }} aria-pressed={e.id === env.id} onClick={() => { setEnvId(e.id); setError(''); }}>
              {e.name}
            </button>
          ))}
        </div>
          </>
        )}

        {error && (
          <p className="d-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="go wide pay-go">
          Pay{parseAmount(value) ? ' ' + fmt(parseAmount(value)!) : ''}
        </button>
      </form>
    </main>
  );
}
