import Image from "next/image";
import * as Icons from "lucide-react";
import SvgIcon from "@/app/components/common/Sections/SvgIcon";

interface LucideIconProps {
  name: string;
  className?: string;
  strokeWidth?: number;
}

export default function LucideIcon({ name, className, strokeWidth = 1 }: LucideIconProps) {
  // if it's a path (starts with / or https), render as image
  if (name.startsWith("/") || name.startsWith("http")) {
    return (
      <Image
        src={name}
        alt=""
        width={32}
        height={32}
        className={className}
      />
    );
  }

  // inner markup of a 24×24 outline SVG from a page design (starts with "<")
  if (name.startsWith("<")) return <SvgIcon markup={name} className={className} strokeWidth={strokeWidth} />;

  // otherwise treat as Lucide icon name
  const Icon = (Icons as unknown as Record<string, React.FC<{ className?: string; strokeWidth?: number }>>)[name];
  if (!Icon) return null;
  return <Icon className={className} strokeWidth={strokeWidth} />;
}