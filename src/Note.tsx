import { useMemo } from 'react';
import { noteTemplate, coinTemplate } from './templates';

export function Note({ label, tint }: { label: string; tint: string }) {
  const html = useMemo(() => {
    const reps = label.length >= 3 ? 4 : label.length === 2 ? 5 : 7;
    return noteTemplate({
      label,
      threadText: new Array(reps).fill(label).join('  '),
      numSize: label.length >= 3 ? '35' : '42',
      rootStyle:
        'position:relative;width:236px;height:122px;box-sizing:border-box;overflow:hidden;border-radius:4px;border:1.2px solid #3B2342;box-shadow:inset 0 0 18px rgba(59,35,66,.18);background:linear-gradient(118deg,color-mix(in srgb,' +
        tint + ' 62%,#ffffff) 0%,' + tint + ' 48%,color-mix(in srgb,' + tint + ' 80%,#d8c4a4) 100%)',
    });
  }, [label, tint]);
  return <div className="note" aria-label={`${label} euro note`} role="img" dangerouslySetInnerHTML={{ __html: html }} />;
}

const INKS: Record<string, string> = { cu: '#5A2E22', br: '#5B4313', si: '#3B3550' };

export function Coin({ label, metal, size }: { label: string; metal: string; size: number }) {
  const html = useMemo(() => {
    const isEuro = label.charAt(0) === '€';
    const num = isEuro ? label.slice(1) : label.replace('c', '');
    const two = metal === 'euro1' || metal === 'euro2';
    const ring = metal === 'copper' ? 'cu' : metal === 'euro2' ? 'si' : 'br';
    const disc = metal === 'euro1' ? 'si' : metal === 'euro2' ? 'br' : null;
    const d = Math.max(2, size * 0.04);
    return coinTemplate({
      num,
      sub: isEuro ? 'EURO' : 'CENT',
      ink: INKS[disc || ring],
      rimFill: `url(#${ring}Rim)`,
      fieldFill: `url(#${ring}Fld)`,
      discFill: disc ? `url(#${disc}Fld)` : 'none',
      discR: two ? '29' : '0',
      discDots: two ? '25.5' : '0',
      sproutT: two ? 'translate(50 41) scale(.5)' : 'translate(50 40) scale(.62)',
      numSize: two ? '27' : num.length === 1 ? '36' : '31',
      numY: two ? '64' : '68',
      subY: two ? '73' : '79',
      rootStyle: `position:relative;width:${size}px;height:${size}px;filter:drop-shadow(${d * 0.5}px ${d}px ${d * 0.9}px rgba(59,35,66,.32))`,
    });
  }, [label, metal, size]);
  return <span className="coin" role="img" aria-label={`${label} coin`} style={{ width: size, height: size }} dangerouslySetInnerHTML={{ __html: html }} />;
}
