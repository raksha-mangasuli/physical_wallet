import type { ReactNode } from 'react';

export type Shop = { id: string; name: string; icon: ReactNode };

const svg = (d: ReactNode) => (
  <svg width="30" height="30" viewBox="0 0 28 28" fill="none" stroke="#3B2342" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);

export const SHOPS: Shop[] = [
  { id: 'supermarket', name: 'Supermarket', icon: svg(<><path d="M4 11h20l-2.2 11H6.2z" /><path d="M9.5 11 12 5M18.5 11 16 5" /><path d="M11 15v4M14 15v4M17 15v4" /></>) },
  { id: 'cafe', name: 'Café', icon: svg(<><path d="M5 10h14v6a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5z" /><path d="M19 12h1.5a2.5 2.5 0 0 1 0 5H19" /><path d="M9 4.5c0 1.8 2 1.8 2 3.5M14 4.5c0 1.8 2 1.8 2 3.5" /></>) },
  { id: 'restaurant', name: 'Restaurant', icon: svg(<><path d="M8 4v7a2.5 2.5 0 0 0 2.5 2.5V24M5.5 4v6M10.5 4v6" /><path d="M20 4c-2.5 2-3.5 5-3.5 9H20v11" /></>) },
  { id: 'transport', name: 'Transport', icon: svg(<><rect x="6" y="4.5" width="16" height="15" rx="3.5" /><path d="M6 12.5h16M10 19.5 8 24M18 19.5l2 4.5" /><circle cx="10.5" cy="16" r=".6" fill="#3B2342" /><circle cx="17.5" cy="16" r=".6" fill="#3B2342" /></>) },
  { id: 'pharmacy', name: 'Pharmacy', icon: svg(<path d="M11 5h6v6h6v6h-6v6h-6v-6H5v-6h6z" />) },
  { id: 'clothes', name: 'Clothes', icon: svg(<path d="M10 4 3.5 8l3 4.5L9 11v13h10V11l2.5 1.5L24.5 8 18 4c-1 2-2.5 3-4 3s-3-1-4-3z" />) },
  { id: 'online', name: 'Online', icon: svg(<><path d="M4 9l10-5 10 5v11l-10 5-10-5z" /><path d="M4 9l10 5 10-5M14 14v11" /></>) },
  { id: 'other', name: 'Other', icon: svg(<><path d="M4 14V5h9l11 11-9 9z" /><circle cx="9" cy="10" r="1.3" /></>) },
];

export const shopById = (id: string) => SHOPS.find((s) => s.id === id) ?? SHOPS[SHOPS.length - 1];

/** A little storefront: striped awning, icon, name. The awning takes the envelope colour. */
export function ShopTile({ shop, color, big }: { shop: Shop; color: string; big?: boolean }) {
  return (
    <span className={'shop-tile' + (big ? ' big' : '')}>
      <span className="awning" style={{ backgroundImage: `repeating-linear-gradient(90deg, ${color} 0 11px, #fff9ee 11px 22px)` }} />
      <span className="shop-icon">{shop.icon}</span>
      <span className="shop-name">{shop.name}</span>
    </span>
  );
}
