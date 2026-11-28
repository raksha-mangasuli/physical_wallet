import { useCallback, useEffect, useState } from 'react';
import { Home } from './Home';
import { Wallet } from './Wallet';
import { Envelopes } from './Envelopes';
import { EnvelopeDetail } from './EnvelopeDetail';
import { Pay } from './Pay';
import { AddCash } from './AddCash';
import { History } from './History';
import { addCash, createEnvelope, deleteEnvelope, editEnvelope, moveMoney, payAmount } from './actions';
import { load, save } from './store';
import type { State } from './store';

type Screen = { name: 'pouch' } | { name: 'wallet' } | { name: 'envelopes' } | { name: 'envelope'; id: string } | { name: 'pay'; id?: string } | { name: 'addcash' } | { name: 'history' };

export default function App() {
  const [state, setState] = useState<State>(load);
  const [screen, setScreen] = useState<Screen>(() => (history.state as Screen | null) ?? { name: 'pouch' });
  const [zoom, setZoom] = useState(() => Math.min(1, window.innerWidth / 390));

  useEffect(() => save(state), [state]);
  useEffect(() => {
    history.replaceState(screen, '');
    const pop = (e: PopStateEvent) => setScreen((e.state as Screen | null) ?? { name: 'pouch' });
    const size = () => setZoom(Math.min(1, window.innerWidth / 390));
    window.addEventListener('popstate', pop);
    window.addEventListener('resize', size);
    return () => {
      window.removeEventListener('popstate', pop);
      window.removeEventListener('resize', size);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = useCallback((s: Screen) => {
    history.pushState(s, '');
    setScreen(s);
    window.scrollTo(0, 0);
  }, []);
  const back = () => history.back();

  /** Run an action on the state. Returns an error message to show, or null when it worked. */
  const run = (fn: (s: State) => State | string): string | null => {
    const r = fn(state);
    if (typeof r === 'string') return r;
    setState(r);
    return null;
  };
  const payTyped = (envelopeId: string, cents: number, place: string) => {
    const r = payAmount(state, envelopeId, cents, place);
    if (typeof r === 'string') return r;
    setState(r.state);
    return { paid: r.paid, change: r.change };
  };


  return (
    <div className="app" style={{ zoom }}>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 .23  0 0 0 0 .14  0 0 0 0 .26  0 0 0 .55 0" />
        </filter>
      </svg>
      <div key={screen.name + (screen.name === 'envelope' ? screen.id : '')} className="screen-in">
        {screen.name === 'pouch' && <Home state={state} onOpenWallet={() => go({ name: 'wallet' })} onAddCash={() => go({ name: 'addcash' })} onHistory={() => go({ name: 'history' })} onPay={payTyped} />}
        {screen.name === 'wallet' && <Wallet state={state} onClose={back} onHistory={() => go({ name: 'history' })} onPayAmount={back} onAddCash={() => go({ name: 'addcash' })} />}
        {screen.name === 'envelopes' && (
          <Envelopes state={state} onBack={back} onOpen={(id) => go({ name: 'envelope', id })} onCreate={(name, budget) => run((s) => createEnvelope(s, name, budget))} />
        )}
        {screen.name === 'envelope' && state.envelopes.some((e) => e.id === screen.id) && (
          <EnvelopeDetail
            key={screen.id}
            state={state}
            id={screen.id}
            onBack={back}
            onPayHere={() => go({ name: 'pay', id: screen.id })}
            onMove={(from, to, cents) => run((s) => moveMoney(s, from, to, cents))}
            onEdit={(id, name, budget) => run((s) => editEnvelope(s, id, name, budget))}
            onDelete={(id) => {
              const err = run((s) => deleteEnvelope(s, id));
              if (!err) back();
              return err;
            }}
          />
        )}
        {screen.name === 'history' && <History state={state} onBack={back} />}
        {screen.name === 'addcash' && <AddCash state={state} onBack={back} onAdd={(target, counts) => run((s) => addCash(s, target, counts))} />}
        {screen.name === 'pay' && <Pay key={screen.id ?? 'pay'} state={state} envelopeId={screen.id ?? state.envelopes[0].id} onBack={back} onPay={payTyped} />}
        {screen.name === 'envelope' && !state.envelopes.some((e) => e.id === screen.id) && (
          <Envelopes state={state} onBack={back} onOpen={(id) => go({ name: 'envelope', id })} onCreate={(name, budget) => run((s) => createEnvelope(s, name, budget))} />
        )}
      </div>
    </div>
  );
}
