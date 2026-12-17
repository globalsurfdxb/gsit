// Inline SVG illustrations from the AI agents handoff (pages/ai-agents-automation.html), animation in globals.css (.ai-glow).
// The hero art renders twice (phone + desktop), so ids carry an "ai-" prefix, gradients are the only url() references,
// and shadows use CSS drop-shadow instead of an SVG filter.
import LucideIcon from "@/app/components/common/LucideIcon";

const SHADOW = { filter: "drop-shadow(0 10px 10px rgb(17 74 159 / 0.14))" };

// Hero: an AI hub joined to finance, sales, documents, email, HR and helpdesk apps, on the design's light gradient
export function AiHeroArt() {
  return (
    <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,#f2f2f9,#f3f6ff)]">
      <svg viewBox="40 45 480 330" preserveAspectRatio="xMidYMid meet" fill="none" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="ai-hero-dark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1a2e6e" />
            <stop offset="1" stopColor="#4578ff" />
          </linearGradient>
        </defs>
        <circle cx="280" cy="210" r="150" fill="none" stroke="#c7d9fb" strokeDasharray="3 7" />
        <g stroke="#c7d9fb" strokeWidth="2">
          <path d="M280 210 L150 105M280 210 L410 105M280 210 L110 210M280 210 L450 210M280 210 L150 315M280 210 L410 315" />
        </g>
        <circle className="ai-glow" cx="280" cy="210" r="78" fill="#4578ff" opacity=".35" />
        <g style={SHADOW}>
          <circle cx="280" cy="210" r="62" fill="url(#ai-hero-dark)" />
        </g>
        <path d="M280 182c3 14 9 20 23 23-14 3-20 9-23 23-3-14-9-20-23-23 14-3 20-9 23-23z" fill="#fff" />
        <path d="M306 178c1.2 5 3 7 8 8-5 1.2-6.8 3-8 8-1.2-5-3-6.8-8-8 5-1 6.8-3 8-8z" fill="#fff" opacity=".7" />
        <g fontFamily="DM Sans, sans-serif" fontSize="13" fill="#242e37" textAnchor="middle">
          <g style={SHADOW}>
            <rect x="104" y="72" width="92" height="66" rx="14" fill="#fff" />
            <rect x="364" y="72" width="92" height="66" rx="14" fill="#fff" />
            <rect x="58" y="177" width="104" height="66" rx="14" fill="#fff" />
            <rect x="398" y="177" width="104" height="66" rx="14" fill="#fff" />
            <rect x="104" y="282" width="92" height="66" rx="14" fill="#fff" />
            <rect x="364" y="282" width="92" height="66" rx="14" fill="#fff" />
          </g>
          <g fill="none" stroke="#114a9f" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M140 86h20v22h-20zM144 94h12M144 100h8" />
            <path d="M400 104l8-9 6 5 8-10" />
            <path d="M400 86v22h24" />
            <path d="M100 188h12l6 6v18h-18zM104 200h10M104 206h6" />
            <path d="M438 190h24v16h-24zM438 190l12 9 12-9" />
            <circle cx="150" cy="297" r="6" />
            <path d="M139 316a11 11 0 0 1 22 0" />
            <path d="M398 302a12 12 0 0 1 24 0v6h-4v-8M402 308h-4v-8" />
          </g>
          <text x="150" y="128">Finance</text>
          <text x="410" y="128">Sales</text>
          <text x="110" y="233">Documents</text>
          <text x="450" y="233">Email</text>
          <text x="150" y="338">HR</text>
          <text x="410" y="338">Helpdesk</text>
        </g>
      </svg>
    </div>
  );
}

// Security card: a shield with a tick inside two rings (white on the navy card)
export function AiShieldArt() {
  return (
    <svg viewBox="0 0 200 160" aria-hidden="true" className="block h-auto w-[180px] max-w-full lg:w-[200px]">
      <g fill="none" stroke="rgb(255 255 255 / .22)">
        <circle cx="100" cy="80" r="74" />
        <circle cx="100" cy="80" r="54" />
      </g>
      <path d="M100 38 70 50v24c0 18 13 31 30 36 17-5 30-18 30-36V50z" fill="rgb(255 255 255 / .14)" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      <path d="m88 78 9 9 17-18" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <g fill="#fff">
        <circle cx="100" cy="6" r="3" />
        <circle cx="174" cy="80" r="3" />
        <circle cx="26" cy="80" r="3" />
        <circle cx="100" cy="154" r="3" />
      </g>
    </svg>
  );
}

// Integrations: "Common application categories" — eight app tiles with their icons
export const AI_APPS: { icon: string; text: string }[] = [
  { icon: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>', text: "Accounting" },
  { icon: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>', text: "ERP" },
  { icon: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 4 6"/>', text: "CRM" },
  { icon: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="2" y="14" width="4" height="6" rx="1.5"/><rect x="18" y="14" width="4" height="6" rx="1.5"/>', text: "Helpdesk" },
  { icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>', text: "Email & Calendar" },
  { icon: '<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>', text: "Document Management" },
  { icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M5.5 16a3.5 3.5 0 0 1 7 0M15 10h3M15 14h3"/>', text: "HR & Payroll" },
  { icon: '<path d="M14 9a2 2 0 0 1-2 2H6l-4 3V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-3h-6a2 2 0 0 1-2-2v-1"/>', text: "Collaboration Tools" },
];

