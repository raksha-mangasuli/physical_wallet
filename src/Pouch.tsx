import { useState } from 'react';
import { pouchSvg } from './pouchSvg';

export function Pouch({ balance, onOpen }: { balance: string; onOpen: () => void }) {
  const [opening, setOpening] = useState(false);
  const open = () => {
    if (opening) return;
    setOpening(true);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(onOpen, reduce ? 0 : 420);
  };
  return (
    <main className="screen pouch-screen">
      <button
        className={'pouch' + (opening ? ' opening' : '')}
        onClick={open}
        aria-label={`Open your wallet, ${balance} left`}
        dangerouslySetInnerHTML={{ __html: pouchSvg(balance) }}
      />
      <p className="pouch-hint">Tap to open</p>
    </main>
  );
}
