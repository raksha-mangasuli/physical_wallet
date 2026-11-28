# Physical Wallet

Your money shown as real euro notes and coins, so spending feels like handling cash.
MVP: euro only, sample data only, everything saved in the browser (localStorage). No bank connection, no backend.

## Run it

    npm install
    npm run dev        # http://localhost:5173, open it on your phone via the Network URL
    npm run build      # production build into dist/

## Put it online (GitHub Pages)

The build uses relative paths, so `dist/` works from a sub-path. Push the repo, then either upload `dist/`
to a `gh-pages` branch or add a Pages workflow that runs `npm ci && npm run build` and publishes `dist/`.
On iPhone: open the link in Safari, Share, Zum Home-Bildschirm.

## Where things live

- `src/money.ts`   euro units and formatting (also a tested "least overpayment" spend helper, not used by the screens yet)
- `src/store.ts`   wallet notes, coins, tray and envelope data, sample seed, localStorage load/save
- `src/Note.tsx`   note and coin components (markup generated into `src/templates.ts` from the design canvas)
- `src/Pouch.tsx`, `Wallet.tsx`, `Envelopes.tsx`   the three screens of the physical wallet design
- `src/styles.css` all styling and the few animations

## Known limits

- Paying uses the notes you take out, so there is no change handling: take out exactly what you paid.
- Coins are display only for now.
- No way yet to add or edit envelopes, top them up, or roll over to a new month.
- Notes use SVG filters for the paper grain, which can be heavy on older phones.
- Fonts load from Google Fonts on first visit, then fall back to the system font offline.
- The note and coin designs are our own samples, not legal tender. Get a legal check before any public release.
