"use client";

import { forwardRef, useState, Fragment } from "react";
import Link from "next/link";
import { ArrowRight, CornerRightDown, Loader2 } from "lucide-react";
import { useLenis, type LenisContextType } from "@/app/components/common/Layout/LenisProvider";
import { keepCaseWords, startsWithKeptCase } from "@/app/components/common/KeepCase";

interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type" | "onClick"> {
    text?: string;
    href?: string;
    icon?: string;
    hovericon?: boolean;
    bgButton?: string;
    dark?: boolean;
    hoverBg?: string;
    type?: "button" | "submit" | "reset";
    className?: string;
    children?: React.ReactNode;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    disabled?: boolean;
    loading?: boolean;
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

const AdminCustomButton = forwardRef<HTMLButtonElement, ButtonProps>(function AdminCustomButton({
    text = "Button",
    href = "#",
    icon = "",
    hovericon = false,
    bgButton = "bg-primary",
    dark = true,
    hoverBg = "",
    type = "button",
    className = "",
    children,
    onClick,
    disabled = false,
    loading = false,
    ...rest
}: ButtonProps, ref) {
    const [isPressed, setIsPressed] = useState(false);
    const { scrollTo }: LenisContextType = useLenis();
    const IncomingIcon = hovericon ? CornerRightDown : ArrowRight;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        // Only intercept same-page hash links, e.g. "#whatwedo".
        // Any normal route or external URL falls through to next/link as usual.
        if (href.startsWith("#") && href.length > 1) {
            e.preventDefault();
            const el = document.getElementById(href.slice(1));
            if (el) {
                scrollTo(el, { offset: -100 });
            }
        }
        onClick?.(e);
    };

    return (
        <button
            ref={ref}
            {...rest}
            onClick={handleClick}
            type={type}
            disabled={disabled || loading}
            onTouchStart={() => setIsPressed(true)}
            onTouchEnd={() => setIsPressed(false)}
            onTouchCancel={() => setIsPressed(false)}
            className={`group cursor-pointer w-full md:w-fit justify-center inline-flex items-center gap-2 ${bgButton} ${dark ? "text-white" : "text-primary"
                } px-8 py-2  rounded-[50px] overflow-hidden relative transition-transform duration-150 ease-out ${isPressed ? "scale-95" : "scale-100"
                } ${disabled || loading ? "opacity-60 pointer-events-none" : ""} ${className}`}
        >
            {loading && (
                <Loader2 className="relative z-10 h-4 w-4 shrink-0 animate-spin" strokeWidth={2} />
            )}

            {/* Desktop hover bg — slides in from left */}
            <span
                className={`absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out rounded-full ${hoverBg ? hoverBg : dark ? "bg-[#152d7a]" : "bg-[#fafafa]"
                    }`}
            />

            {/* Mobile touch bg — fades/scales in from center instead of sliding */}
            <span
                className={`absolute inset-0 rounded-full md:hidden transition-all duration-300 ease-out ${hoverBg ? hoverBg : dark ? "bg-[#152d7a]" : "bg-[#fafafa]"
                    } ${isPressed ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}
            />

            {children ? (
                <span className="relative z-10 inline-flex items-center gap-2">
                    {children}
                </span>
            ) : (
              <>
            <span className={`${startsWithKeptCase(text, { names: true }) ? "lowercase" : "lowercase first-letter:uppercase"} relative z-10 transition-colors duration-300 btntext text-[18px] !leading-[1] lg:!leading-[1.445] font-[500] lg:font-light`}>
                {parseUppercaseTags(text)}
            </span>

            {icon && (
                <span className="relative z-10 min-w-6 h-6 overflow-hidden">
                    {/* Resting icon — always ArrowRight, slides out on hover */}
                    <ArrowRight
                        strokeWidth={1}
                        className={`absolute top-0 left-0 h-6 min-w-6 transition-transform duration-300 delay-200 ease-in-out group-hover:translate-x-full ${dark ? "brightness-0 invert" : ""
                            }`}
                    />

                    {/* Hover-in icon — CornerRightDown if hovericon, otherwise ArrowRight */}
                    <IncomingIcon
                        strokeWidth={1}
                        className={` ${hovericon ? "top-1" : "top-0"} absolute  left-0 h-6 min-w-6 -translate-x-full transition-transform duration-300 delay-200 ease-in-out group-hover:translate-x-0 ${dark ? "brightness-0 invert" : ""
                            }`}
                    />

                    <ArrowRight
                        strokeWidth={1}
                        className={`hidden md:hidden absolute top-0 left-0 h-6 min-w-6 transition-all duration-200 ease-out ${isPressed ? "translate-x-1 rotate-12" : "translate-x-0 rotate-0"
                            } ${dark ? "brightness-0 invert" : ""}`}
                    />
                </span>
            )}
              </>
            )}
        </button>
    );
});

export default AdminCustomButton;