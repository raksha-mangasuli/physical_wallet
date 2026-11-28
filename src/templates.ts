// Generated from the design canvas components (Note.dc.html, Coin.dc.html).
export const noteTemplate = (v: Record<string, string>) => `<div style="${v.rootStyle}">
  <div style="position:absolute;left:0;top:0;right:0;bottom:0;background:linear-gradient(100deg,transparent 26%,rgba(255,190,212,.3) 38%,rgba(190,224,255,.32) 49%,rgba(212,255,204,.28) 60%,transparent 72%)"></div>
  <svg width="236" height="122" viewBox="0 0 260 134" aria-hidden="true" style="position:absolute;left:0;top:0;display:block">
    <defs>
      <pattern id="nWave" width="24" height="5" patternUnits="userSpaceOnUse"><path d="M0 2.5Q6 0 12 2.5T24 2.5" fill="none" stroke="#3B2342" stroke-width=".5"/></pattern>
      <pattern id="nHatch" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><line x1="0" y1="0" x2="0" y2="3" stroke="#3B2342" stroke-width=".7"/></pattern>
      <linearGradient id="nFoil" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#FFE3F1"/><stop offset=".3" stop-color="#D6ECFF"/><stop offset=".55" stop-color="#E6FFD9"/><stop offset=".8" stop-color="#FFF3C8"/><stop offset="1" stop-color="#F3D6FF"/>
      </linearGradient>
    </defs>

    <g fill="none" stroke="#3B2342">
      <rect x="4.5" y="4.5" width="251" height="125" rx="2" stroke-width="1.3" opacity=".65"/>
      <rect x="8.5" y="8.5" width="243" height="117" rx="1" stroke-width=".6" opacity=".5"/>
      <rect x="12" y="12" width="236" height="110" stroke-width=".4" stroke-dasharray="1 2" opacity=".45"/>
      <rect x="13" y="13" width="234" height="108" fill="url(#nWave)" stroke="none" opacity=".2"/>

      <g transform="translate(78 81)" stroke-width=".7" opacity=".34">
        <ellipse rx="35" ry="11"/><ellipse rx="35" ry="11" transform="rotate(15)"/><ellipse rx="35" ry="11" transform="rotate(30)"/><ellipse rx="35" ry="11" transform="rotate(45)"/>
        <ellipse rx="35" ry="11" transform="rotate(60)"/><ellipse rx="35" ry="11" transform="rotate(75)"/><ellipse rx="35" ry="11" transform="rotate(90)"/><ellipse rx="35" ry="11" transform="rotate(105)"/>
        <ellipse rx="35" ry="11" transform="rotate(120)"/><ellipse rx="35" ry="11" transform="rotate(135)"/><ellipse rx="35" ry="11" transform="rotate(150)"/><ellipse rx="35" ry="11" transform="rotate(165)"/>
        <circle r="37" stroke-dasharray="1.5 2"/>
      </g>
    </g>

    <g stroke="#3B2342" stroke-linejoin="round" stroke-linecap="round">
      <path d="M78 100C77 90 79 78 78 66" fill="none" stroke-width="1.4"/>
      <g stroke-width="1" fill="url(#nHatch)">
        <path d="M78 92C58 94 46 82 44 70C60 68 74 76 78 92Z"/>
        <path d="M78 86C98 88 110 76 112 64C96 62 82 70 78 86Z"/>
        <path d="M78 74C64 72 58 62 58 54C70 54 78 62 78 74Z"/>
        <path d="M78 72C92 70 98 60 98 52C86 52 78 60 78 72Z"/>
      </g>
      <g fill="none" stroke-width=".6" opacity=".7">
        <path d="M78 92C66 86 54 78 46 70"/><path d="M78 86C90 80 102 72 110 64"/><path d="M78 74C70 68 64 62 60 56"/><path d="M78 72C86 66 92 60 96 54"/>
      </g>
    </g>

    <rect x="152" y="4.5" width="14" height="125" fill="#ffffff" opacity=".42"/>
    <path d="M152 4.5V129.5M166 4.5V129.5" fill="none" stroke="#3B2342" stroke-width=".6" opacity=".45"/>
    <text transform="translate(155 14) rotate(90)" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="8" letter-spacing="1.6" fill="#3B2342" opacity=".6">${v.threadText}</text>

    <ellipse cx="218" cy="36" rx="21" ry="17" fill="#ffffff" opacity=".52"/>
    <ellipse cx="218" cy="36" rx="21" ry="17" fill="none" stroke="#3B2342" stroke-width=".7" opacity=".55"/>
    <ellipse cx="218" cy="36" rx="14" ry="11" fill="none" stroke="#3B2342" stroke-width=".5" opacity=".4"/>
    <g transform="translate(218 44) scale(.7)" fill="none" stroke="#3B2342" stroke-width="1.4" stroke-linecap="round" opacity=".3">
      <path d="M0 0V-18"/><path d="M0 -6C-9 -6 -12 -13 -12 -19C-4 -19 0 -14 0 -6Z"/><path d="M0 -9C8 -9 11 -16 11 -22C3 -22 0 -17 0 -9Z"/>
    </g>

    <rect x="174" y="58" width="40" height="28" rx="4" fill="url(#nFoil)" stroke="#3B2342" stroke-width=".7" opacity=".95"/>
    <rect x="174" y="58" width="40" height="28" rx="4" fill="none" stroke="#ffffff" stroke-width=".8" opacity=".7" transform="translate(.8 .8)"/>
    <g transform="translate(194 81) scale(.72)" fill="none" stroke="#3B2342" stroke-width="1.5" stroke-linecap="round" opacity=".75">
      <path d="M0 0V-18"/><path d="M0 -6C-9 -6 -12 -13 -12 -19C-4 -19 0 -14 0 -6Z"/><path d="M0 -9C8 -9 11 -16 11 -22C3 -22 0 -17 0 -9Z"/>
    </g>

    <text x="97" y="24" font-family="Nunito,system-ui,sans-serif" font-weight="700" font-size="6" letter-spacing=".7" fill="#3B2342" opacity=".7">ZY 4829 1037</text>
    <text x="16" y="48" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="${v.numSize}" fill="#3B2342" stroke="#ffffff" stroke-opacity=".6" stroke-width="3" paint-order="stroke">${v.label}</text>
    <text x="246" y="120" text-anchor="end" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="24" fill="#3B2342" stroke="#ffffff" stroke-opacity=".6" stroke-width="2.5" paint-order="stroke">${v.label}</text>
    <text x="14" y="123" font-family="Nunito,system-ui,sans-serif" font-weight="700" font-size="5" letter-spacing="1.1" fill="#3B2342" opacity=".65">SAMPLE NOTE · NOT LEGAL TENDER</text>
  </svg>
  <svg width="236" height="122" viewBox="0 0 236 122" aria-hidden="true" style="position:absolute;left:0;top:0;display:block;pointer-events:none;mix-blend-mode:multiply">
    <filter id="noteGrain"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .23  0 0 0 0 .14  0 0 0 0 .26  0 0 0 .5 0"/></filter>
    <rect width="236" height="122" filter="url(#noteGrain)" opacity=".32"/>
  </svg>
  <div style="position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;background:linear-gradient(to bottom,transparent 46%,rgba(59,35,66,.035) 50%,rgba(255,255,255,.1) 52%,transparent 56%)"></div>
</div>`;

export const coinTemplate = (v: Record<string, string>) => `<div style="${v.rootStyle}">
  <svg width="100%" height="100%" viewBox="0 0 100 100" aria-hidden="true" style="display:block">
    <defs>
      <linearGradient id="cuRim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE3D0"/><stop offset=".5" stop-color="#E3A47C"/><stop offset="1" stop-color="#A8694B"/></linearGradient>
      <linearGradient id="cuFld" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D8946C"/><stop offset=".55" stop-color="#EDB48F"/><stop offset="1" stop-color="#F8D2B5"/></linearGradient>
      <linearGradient id="brRim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF4C8"/><stop offset=".5" stop-color="#EBCB6B"/><stop offset="1" stop-color="#B08A36"/></linearGradient>
      <linearGradient id="brFld" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D9B24F"/><stop offset=".55" stop-color="#EFD27A"/><stop offset="1" stop-color="#FFF0B0"/></linearGradient>
      <linearGradient id="siRim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#DCDCE6"/><stop offset="1" stop-color="#9D9DB0"/></linearGradient>
      <linearGradient id="siFld" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C3C3D0"/><stop offset=".55" stop-color="#E3E3EC"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>
      <radialGradient id="cSpec" cx=".3" cy=".24" r=".7"><stop offset="0" stop-color="#ffffff" stop-opacity=".6"/><stop offset=".45" stop-color="#ffffff" stop-opacity=".08"/><stop offset="1" stop-color="#3B2342" stop-opacity=".16"/></radialGradient>
      <clipPath id="cClip"><circle cx="50" cy="50" r="49"/></clipPath>
      <filter id="cGrain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .23  0 0 0 0 .14  0 0 0 0 .26  0 0 0 .6 0"/></filter>
    </defs>

    <circle cx="50" cy="50" r="49" fill="${v.rimFill}" stroke="#3B2342" stroke-width="1.3"/>
    <circle cx="50" cy="50" r="46.6" fill="none" stroke="#3B2342" stroke-width="2.2" stroke-dasharray="1 1.3" opacity=".3"/>
    <circle cx="50" cy="50" r="43.2" fill="none" stroke="#3B2342" stroke-width=".6" opacity=".35"/>

    <circle cx="50" cy="50" r="41" fill="${v.fieldFill}"/>
    <circle cx="49.5" cy="49.5" r="41" fill="none" stroke="#ffffff" stroke-width="1.1" opacity=".55"/>
    <circle cx="50.6" cy="50.6" r="41" fill="none" stroke="#3B2342" stroke-width=".9" opacity=".3"/>

    <g fill="#3B2342" opacity=".34">
      <circle cx="85.5" cy="50" r="1.4"/><circle cx="80.74" cy="67.75" r="1.4"/><circle cx="67.75" cy="80.74" r="1.4"/><circle cx="50" cy="85.5" r="1.4"/>
      <circle cx="32.25" cy="80.74" r="1.4"/><circle cx="19.26" cy="67.75" r="1.4"/><circle cx="14.5" cy="50" r="1.4"/><circle cx="19.26" cy="32.25" r="1.4"/>
      <circle cx="32.25" cy="19.26" r="1.4"/><circle cx="50" cy="14.5" r="1.4"/><circle cx="67.75" cy="19.26" r="1.4"/><circle cx="80.74" cy="32.25" r="1.4"/>
    </g>

    <circle cx="50" cy="50" r="${v.discR}" fill="${v.discFill}" stroke="#3B2342" stroke-width="1.2"/>
    <circle cx="49.4" cy="49.4" r="${v.discR}" fill="none" stroke="#ffffff" stroke-width="1" opacity=".55"/>
    <circle cx="50" cy="50" r="${v.discDots}" fill="none" stroke="#3B2342" stroke-width=".5" stroke-dasharray=".8 1.4" opacity=".3"/>

    <g transform="${v.sproutT}" fill="none" stroke-linecap="round">
      <g transform="translate(.7 .9)" stroke="#ffffff" stroke-width="2.2" opacity=".6"><path d="M0 0V-22"/><path d="M0 -7C-11 -7 -15 -15 -15 -23C-5 -23 0 -17 0 -7Z"/><path d="M0 -11C10 -11 14 -19 14 -27C4 -27 0 -21 0 -11Z"/></g>
      <g stroke="${v.ink}" stroke-width="1.9" opacity=".85"><path d="M0 0V-22"/><path d="M0 -7C-11 -7 -15 -15 -15 -23C-5 -23 0 -17 0 -7Z"/><path d="M0 -11C10 -11 14 -19 14 -27C4 -27 0 -21 0 -11Z"/></g>
    </g>

    <text x="50" y="${v.numY}" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="${v.numSize}" fill="${v.ink}" stroke="#ffffff" stroke-opacity=".6" stroke-width="2" paint-order="stroke">${v.num}</text>
    <text x="50" y="${v.subY}" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="6.4" letter-spacing="1.6" fill="${v.ink}" opacity=".75">${v.sub}</text>

    <g clip-path="url(#cClip)">
      <circle cx="50" cy="50" r="49" fill="url(#cSpec)"/>
      <path d="M14 66A38 38 0 0 1 40 13" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity=".5"/>
      <path d="M62 90A38 38 0 0 0 88 62" fill="none" stroke="#3B2342" stroke-width="1" stroke-linecap="round" opacity=".14"/>
      <rect width="100" height="100" filter="url(#cGrain)" opacity=".3" style="mix-blend-mode:multiply"/>
    </g>
  </svg>
</div>`;
