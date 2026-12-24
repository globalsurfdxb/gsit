// Signal flow diagram from the page design: sources → wall processor and touch panel → wall, operator screens and calls.
// Drawn in SVG so its text stays sharp and readable at every width; it scrolls sideways on narrow screens.
const SOURCES = ["CCTV / VMS feeds", "Ops dashboards", "Maps & GIS", "News & broadcast", "Field & drone video", "Laptops & PCs"];
const SOURCE_PATHS = [
  "M166 58 C200 58 205 160 232 180",
  "M166 110 C200 110 205 170 232 184",
  "M166 162 C200 162 210 185 232 188",
  "M166 214 C200 214 210 195 232 192",
  "M166 266 C200 266 205 205 232 196",
  "M166 318 C200 318 205 215 232 200",
];

export default function SignalFlow() {
  return (
    <svg
      viewBox="0 0 600 380"
      role="img"
      aria-label="Signal flow: CCTV, dashboards, maps, news and field video feed a video wall processor and control system, which drive the video wall, operator screens and conferencing for decision makers and remote teams."
      className="block h-auto w-full min-w-[560px]"
    >
      <g fontFamily="inherit" fontSize="13">
        <text x="16" y="24" fill="#525252" fontSize="11" letterSpacing=".8">SOURCES</text>
        <g fill="#fff" stroke="#D3D3D3">
          {SOURCES.map((_, i) => (
            <rect key={i} x="16" y={38 + i * 52} width="150" height="40" rx="8" />
          ))}
        </g>
        <g fill="#132250">
          {SOURCES.map((s, i) => (
            <text key={s} x="32" y={63 + i * 52}>{s}</text>
          ))}
        </g>
        <g stroke="#4C8BE8" strokeWidth="1.5" fill="none" strokeDasharray="4 4">
          {SOURCE_PATHS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <text x="236" y="24" fill="#525252" fontSize="11" letterSpacing=".8">PROCESS &amp; CONTROL</text>
        <rect x="232" y="128" width="136" height="124" rx="10" fill="#114A9F" />
        <text x="300" y="168" fill="#fff" textAnchor="middle" fontSize="14">Video wall</text>
        <text x="300" y="186" fill="#fff" textAnchor="middle" fontSize="14">processor</text>
        <line x1="252" y1="202" x2="348" y2="202" stroke="rgba(255,255,255,.3)" />
        <text x="300" y="224" fill="#fff" textAnchor="middle" fontSize="13">+ touch panel</text>
        <text x="300" y="240" fill="#fff" textAnchor="middle" fontSize="13">control</text>
        <g stroke="#114A9F" strokeWidth="1.6" fill="none">
          <path d="M368 170 C400 170 400 78 430 78" />
          <path d="M368 190 L430 190" />
          <path d="M368 210 C400 210 400 300 430 300" />
        </g>
        <text x="434" y="24" fill="#525252" fontSize="11" letterSpacing=".8">OUTPUTS</text>
        <rect x="430" y="40" width="154" height="76" rx="8" fill="#EEF5FF" stroke="#D6E4FA" />
        <g fill="#114A9F" fillOpacity=".35">
          <rect x="442" y="52" width="62" height="40" rx="2" />
          <rect x="508" y="52" width="30" height="19" rx="2" />
          <rect x="542" y="52" width="30" height="19" rx="2" />
          <rect x="508" y="73" width="30" height="19" rx="2" />
          <rect x="542" y="73" width="30" height="19" rx="2" />
        </g>
        <text x="442" y="108" fill="#114A9F" fontSize="13">Video wall</text>
        <rect x="430" y="168" width="154" height="44" rx="8" fill="#EEF5FF" stroke="#D6E4FA" />
        <text x="446" y="195" fill="#114A9F">Operator screens</text>
        <rect x="430" y="264" width="154" height="74" rx="8" fill="#EEF5FF" stroke="#D6E4FA" />
        <text x="446" y="292" fill="#114A9F">Video conferencing</text>
        <text x="446" y="312" fill="#525252" fontSize="12">Remote leadership,</text>
        <text x="446" y="328" fill="#525252" fontSize="12">field teams, agencies</text>
        <text x="300" y="300" fill="#525252" textAnchor="middle" fontSize="12">Secured AV network</text>
        <text x="300" y="316" fill="#525252" textAnchor="middle" fontSize="12">Fluke-tested cabling</text>
        <path d="M240 280 H360" stroke="#D3D3D3" />
      </g>
    </svg>
  );
}
