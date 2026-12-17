// Inline SVG illustrations from the IoT handoff (pages/iot-solutions-dubai.html), animations in globals.css (.iot-ring, .iot-flow)

// Hero: a multi-floor building whose sensors pulse and report to a dashboard card. Fills its box (slice, kept to the right so the dashboard card stays whole), on the
// design's soft blue gradient
export function IotHeroArt() {
  return (
    <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(160deg,#eef3fb,#dfe8f6_60%,#cfdcf0)]">
      <svg viewBox="0 0 600 620" preserveAspectRatio="xMaxYMid slice" fill="none" className="absolute inset-0 h-full w-full">
      <rect x="0" y="520" width="600" height="100" fill="#c9d8ee"/>
      <rect x="150" y="120" width="230" height="402" fill="#fff" stroke="#114A9F" strokeOpacity=".18"/>
      <path d="M150 120h230v-14H150z" fill="#1a3fa0"/>
      <g stroke="#114A9F" strokeOpacity=".12">
      <path d="M150 220h230M150 320h230M150 420h230"/>
      </g>
      <g fill="#E8EDF6" stroke="#114A9F" strokeOpacity=".22">
      <rect x="170" y="140" width="56" height="60"/>
      <rect x="238" y="140" width="56" height="60"/>
      <rect x="306" y="140" width="56" height="60"/>
      <rect x="170" y="240" width="56" height="60"/>
      <rect x="238" y="240" width="56" height="60"/>
      <rect x="306" y="240" width="56" height="60"/>
      <rect x="170" y="340" width="56" height="60"/>
      <rect x="238" y="340" width="56" height="60"/>
      <rect x="306" y="340" width="56" height="60"/>
      <rect x="170" y="440" width="56" height="60"/>
      <rect x="306" y="440" width="56" height="60"/>
      </g>
      <rect x="244" y="440" width="44" height="82" fill="#114A9F"/>
      <g fill="#114A9F">
      <circle cx="198" cy="170" r="7"/>
      <circle cx="334" cy="270" r="7"/>
      <circle cx="198" cy="370" r="7"/>
      <circle cx="334" cy="470" r="7"/>
      </g>
      <g stroke="#114A9F" strokeWidth="2">
      <circle className="iot-ring" cx="198" cy="170" r="34"/>
      <circle className="iot-ring [animation-delay:1.1s]" cx="334" cy="270" r="34"/>
      <circle className="iot-ring [animation-delay:2.2s]" cx="198" cy="370" r="34"/>
      <circle className="iot-ring [animation-delay:1.1s]" cx="334" cy="470" r="34"/>
      </g>
      <g stroke="#4578ff" strokeWidth="2" strokeDasharray="5 7" className="iot-flow">
      <path d="M205 170 C 300 130, 380 150, 440 200"/>
      <path d="M341 270 C 400 270, 420 250, 440 240"/>
      <path d="M205 370 C 330 400, 400 330, 452 290"/>
      <path d="M341 470 C 420 470, 460 400, 470 300"/>
      </g>
      <g style={{ filter: "drop-shadow(0 10px 10px rgb(17 74 159 / 0.18))" }}>
      <rect x="420" y="190" width="150" height="116" rx="12" fill="#fff"/>
      </g>
      <rect x="420" y="190" width="150" height="24" rx="12" fill="#1a3fa0"/>
      <rect x="420" y="202" width="150" height="12" fill="#1a3fa0"/>
      <rect x="434" y="228" width="56" height="30" rx="5" fill="#eef5ff"/>
      <rect x="500" y="228" width="56" height="30" rx="5" fill="#eef5ff"/>
      <path d="M436 292l16-12 14 8 18-16 16 10 14-12 18 6" stroke="#114A9F" strokeWidth="2"/>
      <rect x="444" y="238" width="16" height="10" rx="2" fill="#114A9F"/>
      <rect x="510" y="238" width="24" height="10" rx="2" fill="#4578ff"/>
      </svg>
    </div>
  );
}

// Overview: cooling, lighting, access, fire and occupancy linked to one BMS hub
export function IotOverviewDiagram() {
  return (
    <svg viewBox="0 0 420 340" fill="none" aria-hidden="true" className="block h-auto max-h-[440px] w-full">
      <g stroke="#4578ff" strokeWidth="2" strokeDasharray="5 7" className="iot-flow">
      <path d="M210 170L210 52"/>
      <path d="M210 170L328 110"/>
      <path d="M210 170L328 250"/>
      <path d="M210 170L92 250"/>
      <path d="M210 170L92 110"/>
      </g>
      <circle cx="210" cy="170" r="58" fill="#114A9F" fillOpacity=".08"/>
      <circle cx="210" cy="170" r="40" fill="url(#iot-hg)"/>
      <defs>
      <linearGradient id="iot-hg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#1a2e6e"/>
      <stop offset="1" stopColor="#1a3fa0"/>
      </linearGradient>
      </defs>
      <g stroke="#fff" strokeWidth="2" strokeLinecap="round">
      <rect x="199" y="159" width="22" height="22" rx="3"/>
      <path d="M210 146v13M210 181v13M186 170h13M221 170h13"/>
      </g>
      <g>
      <circle cx="210" cy="52" r="30" fill="#fff" stroke="#c7d9fb" strokeWidth="1.5"/>
      <g transform="translate(197 39) scale(1.08)" stroke="#114A9F" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M14 14.8V5a2 2 0 1 0-4 0v9.8a4 4 0 1 0 4 0z"/>
      <path d="M12 9v7"/>
      </g>
      </g>
      <g>
      <circle cx="328" cy="110" r="30" fill="#fff" stroke="#c7d9fb" strokeWidth="1.5"/>
      <g transform="translate(315 97) scale(1.08)" stroke="#114A9F" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M9 18h6M10 21h4"/>
      <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>
      </g>
      </g>
      <g>
      <circle cx="328" cy="250" r="30" fill="#fff" stroke="#c7d9fb" strokeWidth="1.5"/>
      <g transform="translate(315 237) scale(1.08)" stroke="#114A9F" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <rect x="5" y="11" width="14" height="10" rx="2"/>
      <path d="M8 11V8a4 4 0 0 1 8 0v3"/>
      <circle cx="12" cy="16" r="1.2"/>
      </g>
      </g>
      <g>
      <circle cx="92" cy="250" r="30" fill="#fff" stroke="#c7d9fb" strokeWidth="1.5"/>
      <g transform="translate(79 237) scale(1.08)" stroke="#114A9F" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M12 3s5 4.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 0 2 1 3 2 3 0-3 .5-5.5.5-8z"/>
      </g>
      </g>
      <g>
      <circle cx="92" cy="110" r="30" fill="#fff" stroke="#c7d9fb" strokeWidth="1.5"/>
      <g transform="translate(79 97) scale(1.08)" stroke="#114A9F" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <circle cx="9" cy="8" r="3"/>
      <circle cx="17" cy="9" r="2.4"/>
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.6c3 0 6 2 6 5.4"/>
      </g>
      </g>
    </svg>
  );
}
