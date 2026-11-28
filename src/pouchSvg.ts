export const pouchSvg = (bal: string) => `<svg class="pouch-svg" width="320" height="360" viewBox="0 0 320 360" >
      <clipPath id="bodyclip"><rect x="8" y="112" width="304" height="170" rx="30"/></clipPath>

      <g class="pn" stroke="#3B2342" stroke-width="1.5">
        <g transform="rotate(-9 62 150)"><rect x="24" y="36" width="76" height="116" rx="8" fill="#CBB8E6"/><rect x="29" y="41" width="66" height="106" rx="5" fill="none" stroke-dasharray="4 4" opacity=".5"/><text x="62" y="77" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="26" fill="#3B2342" stroke="none">5</text></g>
        <g transform="rotate(-4 108 150)"><rect x="70" y="26" width="76" height="126" rx="8" fill="#F2B8C6"/><rect x="75" y="31" width="66" height="116" rx="5" fill="none" stroke-dasharray="4 4" opacity=".5"/><text x="108" y="67" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="26" fill="#3B2342" stroke="none">10</text></g>
        <g transform="rotate(1 156 150)"><rect x="118" y="20" width="76" height="132" rx="8" fill="#BFD8B8"/><rect x="123" y="25" width="66" height="122" rx="5" fill="none" stroke-dasharray="4 4" opacity=".5"/><text x="156" y="61" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="26" fill="#3B2342" stroke="none">20</text></g>
        <g transform="rotate(6 204 150)"><rect x="166" y="30" width="76" height="122" rx="8" fill="#F6DE8D"/><rect x="171" y="35" width="66" height="112" rx="5" fill="none" stroke-dasharray="4 4" opacity=".5"/><text x="204" y="71" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="26" fill="#3B2342" stroke="none">50</text></g>
        <g transform="rotate(10 252 150)"><rect x="214" y="44" width="76" height="108" rx="8" fill="#F7B99A"/><rect x="219" y="49" width="66" height="98" rx="5" fill="none" stroke-dasharray="4 4" opacity=".5"/><text x="252" y="85" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="22" fill="#3B2342" stroke="none">100</text></g>
      </g>

      <rect x="8" y="112" width="304" height="170" rx="30" fill="#4A2C4F" stroke="#2A1730" stroke-width="1.5"/>
      <g clip-path="url(#bodyclip)"><rect x="8" y="112" width="304" height="170" filter="url(#grain)" opacity=".7"/></g>
      <path d="M20 232V252Q20 272 40 272H280Q300 272 300 252V232" fill="none" stroke="#E9C9A8" stroke-width="1.4" stroke-dasharray="5 5" stroke-linecap="round"/>

      <path d="M8 142Q8 112 38 112H282Q312 112 312 142V176Q312 196 292 202L178 236Q160 242 142 236L28 202Q8 196 8 176Z" fill="#5B3A60" stroke="#2A1730" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M20 144Q20 124 40 124H280Q300 124 300 144V172Q300 186 288 190L176 222Q160 227 144 222L32 190Q20 186 20 172Z" fill="none" stroke="#E9C9A8" stroke-width="1.4" stroke-dasharray="5 5" stroke-linejoin="round"/>

      <circle cx="160" cy="222" r="13" fill="#F3DFC4" stroke="#2A1730" stroke-width="1.5"/>
      <circle cx="160" cy="222" r="6" fill="none" stroke="#B88A5E" stroke-width="1.5"/>

      <g class="tag">
        <path d="M160 222C150 258 172 276 202 292" fill="none" stroke="#3B2342" stroke-width="1.5" stroke-linecap="round"/>
        <g transform="rotate(8 249 292)">
          <path d="M196 268H300Q310 268 310 278V306Q310 316 300 316H196Q190 316 190 306V278Q190 268 196 268Z" fill="#FBF3E4" stroke="#3B2342" stroke-width="1.5"/>
          <circle cx="202" cy="292" r="5" fill="#E6D3B8" stroke="#3B2342" stroke-width="1.5"/>
          <text x="255" y="300" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="23" fill="#3B2342">${bal}</text>
        </g>
      </g>
    </svg>`;
