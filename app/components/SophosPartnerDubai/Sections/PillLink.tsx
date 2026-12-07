// Rounded button link from the Sophos partner handoff: primary (blue), outline (on navy) or light (blue text).
// The hover fill slides in from the left; the arrow nudges right.
const kinds = {
  primary: "border-primary bg-primary text-white before:bg-[#152d7a]",
  outline: "border-white/70 bg-transparent text-white before:bg-white/12",
  light: "border-primary bg-transparent text-primary hover:bg-[#eef5ff]",
};

export default function PillLink({
  href,
  text,
  kind = "primary",
  arrow,
  className = "",
}: {
  href: string;
  text: string;
  kind?: keyof typeof kinds;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-[50px] border px-8 py-4 text-[16px] font-normal leading-6 transition-[transform,background-color] duration-150 ease-out before:absolute before:inset-0 before:-z-10 before:-translate-x-[101%] before:rounded-[inherit] before:transition-transform before:duration-500 before:ease-in-out before:content-[''] hover:before:translate-x-0 active:scale-[0.97] ${kinds[kind]} ${className}`}
    >
      {text}
      {arrow && (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          aria-hidden="true"
          className="size-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[3px]"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      )}
    </a>
  );
}
