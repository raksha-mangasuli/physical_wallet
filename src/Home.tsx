import { useEffect, useRef, useState } from 'react';
import { Coin, Note } from './Note';
import { SHOPS, ShopTile, shopById } from './shops';
import { COLORS } from './actions';
import { TINT, UNITS, fmt, isNote, metalOf, parseAmount, totalOf, unitLabel } from './money';
import type { Counts } from './money';
import { FREE } from './store';
import type { State } from './store';
import { pouchSvg } from './pouchSvg';

type PayResult = { paid: Counts; change: Counts } | string;
type Props = {
  state: State;
  onOpenWallet: () => void;
  onAddCash: () => void;
  onHistory: () => void;
  onPay: (from: string, cents: number, place: string) => PayResult;
};

const LAST = 'cashwallet.lastpay';
const BASE = ['supermarket', 'cafe', 'transport'];
const colorOf = (id: string) => COLORS[Math.max(0, SHOPS.findIndex((s) => s.id === id)) % COLORS.length];
const lastShop = () => {
  try {
    const id = (JSON.parse(localStorage.getItem(LAST) || '{}') as { shop?: string }).shop;
    return SHOPS.some((s) => s.id === id) ? (id as string) : 'supermarket';
  } catch {
    return 'supermarket';
  }
};

type Fly = { key: number; pieces: number[]; dx: number; dy: number };

let splashShown = false;

export function Home({ state, onOpenWallet, onAddCash, onHistory, onPay }: Props) {
  const [value, setValue] = useState('');
  const [shopId, setShopId] = useState(lastShop);
  const [more, setMore] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [fly, setFly] = useState<Fly | null>(null);
  const [stamped, setStamped] = useState<string | null>(null);
  const [splash] = useState(() => {
    const show = !splashShown;
    splashShown = true;
    return show;
  });
  const walletRef = useRef<HTMLButtonElement>(null);
  const tileRefs = useRef<Record<string, HTMLElement | null>>({});
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const total = totalOf(state.notes);
  const row = BASE.includes(shopId) ? BASE : [BASE[0], BASE[1], shopId];
  const rest = SHOPS.filter((s) => !row.includes(s.id));

  const choose = (id: string) => {
    setShopId(id);
    setMore(false);
    setError('');
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const cents = parseAmount(value);
    if (cents === null) return setError('Type what you are paying, like 23,50');
    const shop = shopById(shopId);
    const r = onPay(FREE, cents, shop.name);
    if (typeof r === 'string') return setError(r);
    setError('');
    setValue('');
    try {
      localStorage.setItem(LAST, JSON.stringify({ shop: shopId }));
    } catch {
      /* storage unavailable: nothing is remembered */
    }
    const changeBack = totalOf(r.change);
    setStatus(`Paid ${fmt(cents)} at ${shop.name}.${changeBack > 0 ? ` ${fmt(changeBack)} change is back in your wallet.` : ''}`);

    const units = UNITS.filter((u) => r.paid[u]).flatMap((u) => Array(r.paid[u]).fill(u) as number[]);
    const w = walletRef.current?.getBoundingClientRect();
    const t = tileRefs.current[shopId]?.getBoundingClientRect();
    const z = Math.min(1, window.innerWidth / 390);
    if (w && t) {
      setFly({ key: Date.now(), pieces: units.slice(0, 6), dx: (t.left + t.width / 2 - (w.left + w.width / 2)) / z, dy: (t.top + t.height / 2 - (w.top + w.height * 0.42)) / z });
    }
    setStamped(null);
    timers.current.push(window.setTimeout(() => setStamped(shopId), 850), window.setTimeout(() => setStamped(null), 2800), window.setTimeout(() => setFly(null), 1700));
  };

  const amt = parseAmount(value);

  return (
    <main className="screen home">
      {splash && (
        <div className="splash" aria-hidden="true">
          <div className="splash-pouch" dangerouslySetInnerHTML={{ __html: pouchSvg(fmt(total)) }} />
        </div>
      )}

      <section aria-labelledby="where-h">
        <h1 id="where-h" className="home-q">
          Where are you paying?
        </h1>
        <div className="home-shops" role="radiogroup" aria-labelledby="where-h">
          {row.map((id) => (
            <button type="button" key={id} role="radio" aria-checked={id === shopId} className={'shop-btn' + (id === shopId ? ' sel' : '')} onClick={() => choose(id)} ref={(el) => { tileRefs.current[id] = el; }}>
              <ShopTile shop={shopById(id)} color={colorOf(id)} />
              {stamped === id && <span className="paid-stamp mini">Paid</span>}
            </button>
          ))}
          <button type="button" className="shop-btn more-btn" aria-expanded={more} onClick={() => setMore(!more)}>
            <span className="shop-tile more">
              <span className="more-dots" aria-hidden="true">
                ...
              </span>
              <span className="shop-name">{more ? 'Less' : 'More'}</span>
            </span>
          </button>
        </div>
        {more && (
          <div className="home-shops more-grid rise" role="radiogroup" aria-label="More places">
            {rest.map((s) => (
              <button type="button" key={s.id} role="radio" aria-checked={false} className="shop-btn" onClick={() => choose(s.id)}>
                <ShopTile shop={s} color={colorOf(s.id)} />
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="home-wallet" aria-label="Your wallet">
        <button ref={walletRef} className="pouch" onClick={onOpenWallet} aria-label={`Look inside your wallet, ${fmt(total)}`} dangerouslySetInnerHTML={{ __html: pouchSvg(fmt(total)) }} />
        <p className="pouch-hint">Tap the wallet to look inside</p>
        {fly && (
          <div className="fly-layer" aria-hidden="true" key={fly.key}>
            {fly.pieces.map((u, i) => (
              <span key={i} className={'hfly' + (isNote(u) ? '' : ' coinfly')} style={{ ['--dx' as string]: fly.dx + (i % 2 ? 8 : -8) * (i % 3) + 'px', ['--dy' as string]: fly.dy + 'px', animationDelay: i * 0.1 + 's' }}>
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
        )}
      </section>

      <form onSubmit={submit} className="home-pay">
        <label className="slip pay-slip">
          <span className="slip-label">I am paying €</span>
          <input type="text" inputMode="decimal" autoComplete="off" enterKeyHint="done" placeholder="0,00" value={value} onChange={(e) => { setValue(e.target.value); setError(''); }} aria-label="Amount you are paying in euros" />
        </label>
        {error && (
          <p className="d-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="go wide pay-go">
          Pay{amt ? ' ' + fmt(amt) : ''}
        </button>
        <p className="home-status" role="status">
          {status}
        </p>
      </form>

      <nav className="home-links" aria-label="More">
        <button className="linkbtn" onClick={onAddCash}>
          Add cash
        </button>
        <button className="linkbtn" onClick={onHistory}>
          History
        </button>
      </nav>
    </main>
  );
}
