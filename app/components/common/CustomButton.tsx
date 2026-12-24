"use client";

import { useState, useRef, useLayoutEffect, Fragment } from "react";
import Link from "next/link";
import { ArrowRight, CornerRightDown } from "lucide-react";  
import { useLenis, type LenisContextType } from "@/app/components/common/Layout/LenisProvider";
import LucideIcon from "@/app/components/common/LucideIcon";
import { keepCaseWords, startsWithKeptCase } from "@/app/components/common/KeepCase";

interface ButtonProps {
  text?: string;
  href?: string;
  icon?: string;
  hoverScroll?: boolean;
  bgButton?: string;
  dark?: boolean;
  hoverBg?: string;
  className?:string
  boxShadow?: string;
  leadingIcon?: string; // lucide icon name shown before the text, e.g. "Phone"
  keepCase?: boolean; // keep the text exactly as given (no capital first letter), e.g. an email address
  // Optional shorter label, shown only when the full text would wrap onto a second line inside the button
  // (measured on the real width, so it works at any screen size). Left off: the button behaves as before.
  // Measures against the button's parent, so give the button a wrapper of its own (not a row shared with other buttons).
  shortText?: string;
  // Optional label for phones only (below md): shown instead of text on small screens, whether or not text fits.
  // The full text stays in the HTML for search engines and screen readers. Left off: the button behaves as before.
  mobileText?: string;
  // Same-page links only ("#section", "#enq=…", "#popup-…"): render a <button> that does the same thing, so the browser
  // shows no address at the bottom of the window on hover. The target goes in data-href. Left off: a normal link.
  hideUrl?: boolean;
  // Optional: a form submit button (<button type="submit">) instead of a link; href is ignored
  submit?: boolean;
  disabled?: boolean; // submit buttons only, e.g. while the form is sending
}

// Decides whether the full label fits on one line in the button; re-checks when the button resizes or the font loads.
// Returns false (full text) on the server, so the HTML and crawlers always get the full label.
function useFitsOneLine(enabled: boolean) {
  const linkRef = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [useShort, setUseShort] = useState(false);
  const [measured, setMeasured] = useState(false);

  useLayoutEffect(() => {
    if (!enabled) return;
    const link = linkRef.current;
    const label = labelRef.current;
    const measure = measureRef.current;
    if (!link || !label || !measure) return;

    const parent = link.parentElement;
    if (!parent) return;

    const check = () => {
      const cs = getComputedStyle(link);
      const ps = getComputedStyle(parent);
      // Width the button can grow to: its parent's content box. Not the button's own width: from md the button is
      // w-fit, so it shrinks to the short label and would never show the full one again.
      const room = parent.clientWidth - parseFloat(ps.paddingLeft) - parseFloat(ps.paddingRight);
      // width left for the label: that room minus the button's border, padding, other in-flow items (icons) and gaps
      let avail =
        room -
        (link.offsetWidth - link.clientWidth) -
        parseFloat(cs.paddingLeft) -
        parseFloat(cs.paddingRight);
      const flowItems = Array.from(link.children).filter(
        (el) => el !== measure && getComputedStyle(el).position !== "absolute" && getComputedStyle(el).display !== "none"
      );
      flowItems.forEach((el) => {
        if (el !== label) avail -= (el as HTMLElement).offsetWidth;
      });
      avail -= (parseFloat(cs.columnGap) || 0) * Math.max(flowItems.length - 1, 0);
      // 1px tolerance for sub-pixel rounding
      setUseShort(measure.getBoundingClientRect().width > avail + 1);
      setMeasured(true);
    };

    check();
    const ro = new ResizeObserver(check);
    ro.observe(parent);
    document.fonts?.ready.then(check);
    return () => ro.disconnect();
  }, [enabled]);

  return { linkRef, labelRef, measureRef, useShort: enabled && useShort, measured };
}

function parseUppercaseTags(text: string) {
  const parts = text.split(/(<uppercase>.*?<\/uppercase>)/g);

  return parts.map((part, i) => {
    const match = part.match(/^<uppercase>(.*?)<\/uppercase>$/);
    if (match) {
      return (
        <span key={i} className="uppercase">
          {match[1]}
        </span>
      );
    }
    return <Fragment key={i}>{keepCaseWords(part, { names: true })}</Fragment>; // words and names from caseWords.ts keep their case
  });
}

export default function CustomButton({
  text = "Button",
  href = "#",
  icon = "",
  leadingIcon,
  keepCase = false,
  hoverScroll = false,
  bgButton = "bg-primary",
  dark = false,
  hoverBg = "",
  className,
  boxShadow,
  shortText,
  mobileText,
  hideUrl = false,
  submit = false,
  disabled = false,
}: ButtonProps) {
  const [isPressed, setIsPressed] = useState(false);
  const { linkRef, labelRef, measureRef, useShort, measured } = useFitsOneLine(!!shortText);
  // type only (size, weight, leading): shared by the label and its invisible measuring copy
  // A label that opens with an email/web address or a word like macOS keeps its first letter as written
  const caseFor = (t: string) =>
    keepCase ? "" : startsWithKeptCase(t, { names: true }) ? "lowercase" : "lowercase first-letter:uppercase";
  const typeOnly = "btntext text-18 !leading-[1] lg:!leading-[1.445] font-[500] lg:font-light";
  const labelType = `${caseFor(text)} ${typeOnly}`;
  const labelText = `${labelType} relative z-10 transition-colors duration-300`;
  const shownText = shortText && useShort ? shortText : text;
  const shownLabelText = `${caseFor(shownText)} ${typeOnly} relative z-10 transition-colors duration-300`;
  const { scrollTo }: LenisContextType = useLenis();
  const IncomingIcon = hoverScroll ? CornerRightDown : ArrowRight;

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    // Only intercept same-page hash links, e.g. "#whatwedo".
    // Any normal route or external URL falls through to next/link as usual.
    if (href.startsWith("#") && href.length > 1) {
      e.preventDefault();
      const el = document.getElementById(href.slice(1));
      if (el) {
        // offset: 0 is now the provider's default — the header hides
        // itself for the duration of the scroll instead of reserving space
        scrollTo(el);
      }
    }
  };

  const asButton = hideUrl && href.startsWith("#") && href.length > 1;
  // Props shared by the link and the button form
  const shared = {
    ref: linkRef,
    onClick: handleClick,
    onTouchStart: () => setIsPressed(true),
    onTouchEnd: () => setIsPressed(false),
    onTouchCancel: () => setIsPressed(false),
    className: `group w-full md:w-fit justify-center inline-flex items-center gap-2 border border-primary ${bgButton} ${
      dark ? "text-white" : "text-primary"
    } px-5 xl:px-8 py-3 md:py-[16px] lg:py-4 rounded-[50px] overflow-hidden relative transition-transform duration-150 ease-out ${
      isPressed ? "scale-95" : "scale-100"
    } ${asButton || submit ? "cursor-pointer" : ""} ${className}`,
    style: (
      boxShadow
        ? { boxShadow }
        : dark
          ? { boxShadow: "0px 0px 4px 0px #0000000A" }
          : { boxShadow: "none" }
    ),
  };

  const content = (
    <>
      {/* Desktop hover bg — slides in from left */}
      <span
        className={`absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out rounded-full ${
          hoverBg ? hoverBg : dark ? "bg-[#152d7a]" : "bg-[#fafafa]"
        }`}
      />

      {/* Mobile touch bg — fades/scales in from center instead of sliding */}
      <span
        className={`absolute inset-0 rounded-full md:hidden transition-all duration-300 ease-out ${
          hoverBg ? hoverBg : dark ? "bg-[#152d7a]" : "bg-[#fafafa]"
        } ${isPressed ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}
      />

      {leadingIcon && <LucideIcon name={leadingIcon} className="relative z-10 size-5 shrink-0" strokeWidth={1} />}
      {shortText ? (
        <>
          {/* Invisible copy of the full label on one line: its width tells whether the full label fits */}
          <span ref={measureRef} aria-hidden="true" className={`${labelType} invisible pointer-events-none absolute left-0 top-0 whitespace-nowrap`}>
            {parseUppercaseTags(text)}
          </span>
          {/* Until measured: one line, clipped (no two-line button that then jumps, so no layout shift).
              Short label shown: screen readers still get the full text. */}
          <span
            ref={labelRef}
            className={`${shownLabelText} min-w-0 ${measured ? "" : "overflow-hidden text-ellipsis whitespace-nowrap"}`}
          >
            {useShort ? (
              <>
                <span aria-hidden="true">{parseUppercaseTags(shortText)}</span>
                <span className="sr-only">{text.replace(/<\/?uppercase>/g, "")}</span>
              </>
            ) : (
              parseUppercaseTags(text)
            )}
          </span>
        </>
      ) : mobileText ? (
        <span className={`${typeOnly} relative z-10 transition-colors duration-300`}>
          <span aria-hidden="true" className={`md:hidden block ${caseFor(mobileText)}`}>{parseUppercaseTags(mobileText)}</span>
          <span className={`max-md:sr-only md:block ${caseFor(text)}`}>{parseUppercaseTags(text)}</span>
        </span>
      ) : (
        <span className={labelText}>
          {parseUppercaseTags(text)}
        </span>
      )}

      {icon && (
        <span className="relative z-10 min-w-6 h-6 overflow-hidden">
          {/* Resting icon — always ArrowRight, slides out on hover */}
          <ArrowRight
            strokeWidth={1}
            className={`absolute top-0 left-0 h-6 min-w-6 transition-transform duration-300 delay-200 ease-in-out group-hover:translate-x-full ${
              dark ? "brightness-0 invert" : ""
            }`}
          />

          {/* Hover-in icon — CornerRightDown if hoverScroll, otherwise ArrowRight */}
          <IncomingIcon
            strokeWidth={1}
            className={` ${hoverScroll ? "top-1":"top-0"} absolute  left-0 h-6 min-w-6 -translate-x-full transition-transform duration-300 delay-200 ease-in-out group-hover:translate-x-0 ${
              dark ? "brightness-0 invert" : ""
            }`}
          />

          <ArrowRight
            strokeWidth={1}
            className={`hidden md:hidden absolute top-0 left-0 h-6 min-w-6 transition-all duration-200 ease-out ${
              isPressed ? "translate-x-1 rotate-12" : "translate-x-0 rotate-0"
            } ${dark ? "brightness-0 invert" : ""}`}
          />
        </span>
      )}
    </>
  );

  // A button needs no href (no address shown on hover); the page-wide enquiry and popup handlers read data-href instead
  if (submit)
    return (
      <button type="submit" disabled={disabled} {...shared} onClick={undefined} className={`${shared.className} disabled:cursor-wait disabled:opacity-60`}>
        {content}
      </button>
    );
  return asButton ? (
    <button type="button" data-href={href} {...shared}>
      {content}
    </button>
  ) : (
    <Link href={href} {...shared}>
      {content}
    </Link>
  );
}
