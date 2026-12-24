// Illustrative video wall and operator desks for one command center type, drawn as in the page design's script:
// a 4 × 3 wall of windows (colored by content), four desks on an arc and the supervisor desk, with a dashed line
// from the position that controls the wall. Pure SVG, so it renders on the server.

export type WindowKind = "cam" | "map" | "data" | "vc" | "alarm";

// [column, row, width, height, kind, label] on the 4 × 3 wall grid
export type WallWindow = [number, number, number, number, WindowKind, string];

export interface WallLayout {
  windows: WallWindow[];
  desks: string[]; // four desk labels, left to right
  control: number; // desk index (0–3) that controls the wall; -1 or 4: the supervisor desk (4: supervisor desk filled)
  camera: boolean; // conferencing camera above the wall
}

export interface WallLabels {
  wall: string; // "Video wall · front view"
  supervisor: string;
  control: string; // "Wall control"
}

export const WINDOW_COLORS: Record<WindowKind, string> = {
  cam: "#132250",
  map: "#114A9F",
  data: "#4C8BE8",
  vc: "#7FA6E0",
  alarm: "#C2410C",
};

const X0 = 50;
const Y0 = 34;
const TW = 105; // tile width
const TH = 56; // tile height
const CX = 260;
const CY = -10;
const R = 318;
const ANGLES = [28, 9, -9, -28];
const FONT = "DM Sans, Arial, sans-serif";

const r2 = (n: number) => Math.round(n * 100) / 100;
const deskPos = (a: number): [number, number] => {
  const rad = (a * Math.PI) / 180;
  return [r2(CX - R * Math.sin(rad)), r2(CY + R * Math.cos(rad))];
};

function Win({ w: [c, r, w, h, kind, label] }: { w: WallWindow }) {
  const x = X0 + c * TW + 1.5;
  const y = Y0 + r * TH + 1.5;
  const W = w * TW - 3;
  const H = h * TH - 3;
  const big = w * h > 1;
  const tagW = Math.min(label.length * 5.6 + 12, W - 10);

  return (
    <g>
      <rect x={x} y={y} width={W} height={H} rx={2} fill={WINDOW_COLORS[kind]} />
      {kind === "cam" && big && (
        <>
          {Array.from({ length: w * 2 - 1 }, (_, i) => {
            const lx = r2(x + (W * (i + 1)) / (w * 2));
            return <line key={`v${i}`} x1={lx} y1={y} x2={lx} y2={y + H} stroke="#fff" strokeOpacity={0.18} />;
          })}
          {Array.from({ length: h * 2 - 1 }, (_, i) => {
            const ly = r2(y + (H * (i + 1)) / (h * 2));
            return <line key={`h${i}`} x1={x} y1={ly} x2={x + W} y2={ly} stroke="#fff" strokeOpacity={0.18} />;
          })}
        </>
      )}
      {kind === "map" && (
        <path
          d={`M${r2(x + W * 0.1)} ${r2(y + H * 0.7)} Q${r2(x + W * 0.35)} ${r2(y + H * 0.3)} ${r2(x + W * 0.6)} ${r2(y + H * 0.55)} T${r2(x + W * 0.92)} ${r2(y + H * 0.35)}`}
          fill="none"
          stroke="#fff"
          strokeOpacity={0.35}
          strokeWidth={2}
        />
      )}
      {kind === "data" &&
        big &&
        Array.from({ length: 5 }, (_, i) => {
          const bh = r2((H - 34) * (0.3 + (0.7 * ((i * 37 + c * 11) % 10)) / 10));
          return (
            <rect
              key={i}
              x={r2(x + 12 + (i * (W - 24)) / 5)}
              y={r2(y + H - 24 - bh)}
              width={r2((W - 24) / 5 - 8)}
              height={bh}
              fill="#fff"
              fillOpacity={0.25}
            />
          );
        })}
      {kind === "alarm" && <rect x={x} y={y} width={W} height={H} rx={2} fill="none" stroke="#FDBA74" strokeWidth={2.5} />}
      <rect x={x + 5} y={y + H - 19} width={r2(tagW)} height={15} rx={3} fill="#000" fillOpacity={0.45} />
      <text x={x + 11} y={y + H - 8} fontSize={9.5} fill="#fff" fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
}

export default function WallDiagram({ layout, labels, label }: { layout: WallLayout; labels: WallLabels; label: string }) {
  const { control } = layout;
  const sup = control < 0 || control === 4;
  const sx = CX;
  const sy = 394;
  const ty = Y0 + TH * 3 + 30;
  let from: [number, number] = [sx, sy - 11];
  if (!sup) {
    const [x, y] = deskPos(ANGLES[control]);
    from = [x, r2(y - 13)];
  }

  return (
    <svg viewBox="0 0 520 420" role="img" aria-label={label} className="block h-auto w-full max-[640px]:min-w-[520px]">
      <rect x={6} y={6} width={508} height={408} rx={10} fill="#fff" stroke="#E3E6EC" />
      <rect x={X0 - 6} y={Y0 - 6} width={TW * 4 + 12} height={TH * 3 + 12} rx={4} fill="#1C1F26" />
      {layout.windows.map((w) => (
        <Win key={`${w[0]}-${w[1]}`} w={w} />
      ))}
      {[1, 2, 3].map((c) => (
        <line key={`c${c}`} x1={X0 + c * TW} y1={Y0} x2={X0 + c * TW} y2={Y0 + TH * 3} stroke="#1C1F26" strokeWidth={1.2} />
      ))}
      {[1, 2].map((r) => (
        <line key={`r${r}`} x1={X0} y1={Y0 + r * TH} x2={X0 + TW * 4} y2={Y0 + r * TH} stroke="#1C1F26" strokeWidth={1.2} />
      ))}
      <text x={CX} y={Y0 + TH * 3 + 22} textAnchor="middle" fontSize={11} fill="#525252" fontFamily={FONT}>
        {labels.wall}
      </text>
      {layout.camera && (
        <>
          <rect x={244} y={14} width={32} height={10} rx={5} fill="#132250" />
          <circle cx={260} cy={19} r={2.5} fill="#fff" />
        </>
      )}

      {layout.desks.map((name, i) => {
        const [x, y] = deskPos(ANGLES[i]);
        return (
          <g key={i}>
            <g transform={`translate(${x},${y}) rotate(${ANGLES[i]})`}>
              <rect x={-44} y={-12} width={88} height={26} rx={6} fill="#fff" stroke="#114A9F" strokeWidth={1.8} />
              {[-26, 0, 26].map((m) => (
                <rect key={m} x={m - 11} y={-9} width={22} height={5} rx={1.5} fill="#114A9F" />
              ))}
              <circle cx={0} cy={26} r={9} fill="#5B5F66" />
            </g>
            <text x={x} y={r2(y + 52)} textAnchor="middle" fontSize={10.5} fill="#114A9F" fontWeight={500} fontFamily={FONT}>
              {name}
            </text>
          </g>
        );
      })}

      <rect
        x={sx - 46}
        y={sy - 11}
        width={92}
        height={22}
        rx={6}
        fill={control === 4 ? "#114A9F" : "#fff"}
        stroke="#132250"
        strokeWidth={1.5}
      />
      <text x={sx} y={sy + 4} textAnchor="middle" fontSize={10.5} fill={control === 4 ? "#fff" : "#132250"} fontWeight={500} fontFamily={FONT}>
        {labels.supervisor}
      </text>

      <path
        d={`M${from[0]} ${from[1]} C${from[0]} ${from[1] - 30} 260 ${ty + 40} 260 ${ty}`}
        fill="none"
        stroke="#114A9F"
        strokeWidth={1.6}
        strokeDasharray="4 4"
      />
      <path d={`M254 ${ty + 8} L260 ${ty} L266 ${ty + 8}`} fill="none" stroke="#114A9F" strokeWidth={1.6} />
      {sup ? (
        <text x={sx + 54} y={sy + 4} fontSize={10} fill="#114A9F" fontWeight={500} fontFamily={FONT}>
          {labels.control}
        </text>
      ) : (
        <text x={from[0]} y={r2(from[1] + 78)} textAnchor="middle" fontSize={10} fill="#114A9F" fontWeight={500} fontFamily={FONT}>
          {labels.control}
        </text>
      )}
    </svg>
  );
}
