import styles from "./MeetingRoomLayout.module.css";

export type ZoneId = "1" | "2" | "3";

const RUNS: { d: string; z: ZoneId; color: string }[] = [
  { d: "M500 230V100H860V20M860 20", z: "1", color: "#1D5FD6" },
  { d: "M500 122V96H860", z: "1", color: "#1D5FD6" },
  { d: "M500 66V50H860", z: "2", color: "#1D5FD6" },
  { d: "M250 62V48H860M750 62V48", z: "2", color: "#0FA3A6" },
  { d: "M500 392V462", z: "3", color: "#1D5FD6" },
  { d: "M500 470V500H850V450", z: "3", color: "#E0940F" },
  { d: "M215 238V54H860", z: "1", color: "#1D5FD6" },
];

const PINS: { z: ZoneId; cx: number; cy: number }[] = [
  { z: "1", cx: 600, cy: 250 },
  { z: "1", cx: 590, cy: 118 },
  { z: "2", cx: 560, cy: 86 },
  { z: "2", cx: 290, cy: 96 },
  { z: "3", cx: 446, cy: 372 },
  { z: "3", cx: 548, cy: 484 },
  { z: "1", cx: 250, cy: 262 },
  { z: "3", cx: 912, cy: 300 },
];

const TRAY_TICKS = Array.from({ length: 35 }, (_, i) => 50 + i * 26);
const RACK_LEDS = Array.from({ length: 8 }, (_, i) => 781 + i * 9);
const CHAIRS = [310, 400, 560, 650];

const lineProps = {
  fill: "none",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

interface Props {
  active: ZoneId | null;
  onHover: (zone: ZoneId | null) => void;
  onSelect: (zone: ZoneId) => void;
}

export default function MeetingRoomDiagram({ active, onHover, onSelect }: Props) {
  return (
    <svg
      className={styles.iso}
      viewBox="0 0 1000 540"
      data-active={active ?? undefined}
      role="img"
      aria-label="Front view of a cabled video meeting room. Cables run behind the wall and through the ceiling void from the display, camera, ceiling microphone, ceiling speakers and touch panel to the AV rack in the credenza. The table box connects to a floor box, and a duct under the floor runs to the credenza."
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="avrScreen" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#2E5FB8" />
          <stop offset="1" stopColor="#0C296F" />
        </linearGradient>
      </defs>

      {/* Room shell */}
      <rect x="0" y="0" width="1000" height="58" fill="#EEF2F7" />
      <rect x="0" y="58" width="1000" height="10" fill="#DCE3EC" />
      <rect x="0" y="68" width="1000" height="382" fill="#F8FAFD" />
      <path d="M0 450H1000V540H0Z" fill="#EBEFF5" />
      <path d="M0 450H1000" stroke="#C9D3E0" strokeWidth="2" />
      <text x="18" y="24" className={styles.lbl}>CEILING VOID</text>
      <text x="18" y="530" className={styles.lbl}>RAISED FLOOR / SCREED</text>

      {/* Ceiling cable tray */}
      <path d="M40 30H960" stroke="#8FA3BD" strokeWidth="1.4" />
      <path d="M40 42H960" stroke="#8FA3BD" strokeWidth="1.4" />
      {TRAY_TICKS.map((x) => (
        <path key={x} d={`M${x} 30V42`} stroke="#B4C2D3" strokeWidth="1" />
      ))}

      {/* Cable runs: halo, dashed run, animated flow */}
      {RUNS.map((run, i) => (
        <g key={i}>
          <path className={styles.halo} data-z={run.z} d={run.d} {...lineProps} stroke="#A9C8FF" strokeWidth="7" opacity=".45" />
          <path className={styles.run} data-z={run.z} d={run.d} {...lineProps} stroke={run.color} strokeWidth="2.4" strokeDasharray="7 6" />
          <path className={styles.flow} data-z={run.z} d={run.d} {...lineProps} stroke="#fff" strokeWidth="1.4" strokeDasharray="3 14" />
        </g>
      ))}

      {/* Riser down to the rack */}
      <path d="M860 20V330" fill="none" stroke="#A9C8FF" strokeWidth="7" opacity=".45" />
      <path d="M860 20V330" fill="none" stroke="#1D5FD6" strokeWidth="2.4" strokeDasharray="7 6" className={styles.trunkFlow} />

      {/* Door */}
      <rect x="58" y="170" width="118" height="280" fill="#E9EEF4" stroke="#C3CEDC" strokeWidth="2" />
      <circle cx="160" cy="320" r="5" fill="#9AA8BA" />

      {/* Touch panel */}
      <g className={styles.zobj} data-z="1">
        <rect x="200" y="238" width="30" height="40" rx="4" fill="#1B2333" />
        <rect x="204" y="242" width="22" height="30" rx="2" fill="#3D7BD9" />
      </g>

      {/* Display, backbox and camera */}
      <g className={styles.zobj} data-z="1">
        <rect x="452" y="230" width="96" height="64" fill="none" stroke="#9AA8BA" strokeWidth="1.5" strokeDasharray="4 4" />
        <rect x="360" y="150" width="280" height="160" rx="6" fill="#1B2333" />
        <rect x="368" y="158" width="264" height="144" rx="3" fill="url(#avrScreen)" />
        <rect x="440" y="122" width="120" height="20" rx="10" fill="#2A3446" />
        <circle cx="500" cy="132" r="6" fill="#0A0F18" />
        <circle cx="500" cy="132" r="2.5" fill="#6FA8FF" />
      </g>

      {/* Ceiling speakers and microphone */}
      <g className={styles.zobj} data-z="2">
        <ellipse cx="250" cy="68" rx="34" ry="7" fill="#fff" stroke="#9AA8BA" strokeWidth="1.5" />
        <ellipse cx="250" cy="68" rx="20" ry="4" fill="#D5DCE6" />
        <ellipse cx="750" cy="68" rx="34" ry="7" fill="#fff" stroke="#9AA8BA" strokeWidth="1.5" />
        <ellipse cx="750" cy="68" rx="20" ry="4" fill="#D5DCE6" />
        <rect x="460" y="66" width="80" height="8" rx="2" fill="#fff" stroke="#9AA8BA" strokeWidth="1.5" />
        <path d="M470 70h60" stroke="#C6CFDB" strokeWidth="2" strokeDasharray="2 3" />
      </g>

      {/* AV rack in the credenza */}
      <g className={`${styles.zobj} ${styles.rack}`} data-z="3">
        <rect x="760" y="330" width="190" height="120" rx="4" fill="#E3E9F1" stroke="#B9C6D6" strokeWidth="2" />
        <rect x="772" y="342" width="86" height="96" rx="2" fill="#1B2333" />
        <rect x="777" y="348" width="76" height="16" rx="1" fill="#E9EDF3" />
        <rect x="777" y="370" width="76" height="16" rx="1" fill="#203A6E" />
        <rect x="777" y="392" width="76" height="16" rx="1" fill="#3A4458" />
        <rect x="777" y="414" width="76" height="16" rx="1" fill="#2B3546" />
        {RACK_LEDS.map((x) => (
          <g key={x}>
            <rect x={x} y="354" width="5" height="4" fill="#1D5FD6" />
            <rect x={x} y="376" width="5" height="4" fill="#F2B233" />
          </g>
        ))}
        <path d="M868 342h70v96h-70z" fill="none" stroke="#B9C6D6" />
        <circle cx="874" cy="390" r="3" fill="#9AA8BA" />
        <rect x="842" y="350" width="12" height="6" rx="1" fill="#FED78A" stroke="#C99A2E" strokeWidth=".6" />
      </g>

      {/* Table */}
      <path d="M300 392H700L740 410H260Z" fill="#fff" stroke="#B9C6D6" strokeWidth="2" />
      <path d="M300 410V450M700 410V450" stroke="#B9C6D6" strokeWidth="6" />
      <g className={styles.zobj} data-z="3">
        <rect x="478" y="384" width="44" height="9" rx="2" fill="#2A3446" />
        <rect x="484" y="386" width="32" height="4" rx="1" fill="#6B7A90" />
      </g>
      {CHAIRS.map((x) => (
        <g key={x}>
          <path d={`M${x + 2} 428h36l-4 22h-28z`} fill="#3B4659" />
          <rect x={x} y="392" width="40" height="34" rx="6" fill="#2A3446" opacity=".9" />
        </g>
      ))}

      {/* Floor box */}
      <g className={styles.zobj} data-z="3">
        <rect x="480" y="452" width="40" height="10" rx="2" fill="#C6CFDB" stroke="#8C99AB" strokeWidth="1.2" />
      </g>

      {/* Numbered pins */}
      {PINS.map((pin, i) => (
        <g
          key={i}
          className={`${styles.pin} ${active === pin.z ? styles.pinOn : ""}`}
          onMouseEnter={() => onHover(pin.z)}
          onMouseLeave={() => onHover(null)}
          onClick={() => onSelect(pin.z)}
        >
          <circle className={styles.pinC} cx={pin.cx} cy={pin.cy} r="15" fill="#0C296F" stroke="#fff" strokeWidth="3" />
          <text className={styles.pinT} x={pin.cx} y={pin.cy + 5} textAnchor="middle">
            {pin.z}
          </text>
        </g>
      ))}
    </svg>
  );
}
