import Link from "next/link";
import type { IconName } from "@/data/types";
import { Icon } from "./Icon";

type Variant = "primary" | "secondary" | "light" | "outline" | "outline-light" | "whatsapp" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-heading font-semibold transition-colors duration-200 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary: "bg-leaf text-ink hover:bg-[#6cb84d] shadow-[0_8px_20px_-10px_rgb(91_170_60/0.8)]",
  secondary: "bg-brand text-white hover:bg-brand-700",
  light: "bg-white text-brand hover:bg-offwhite",
  outline: "border border-brand/25 text-brand hover:border-brand hover:bg-brand/5",
  "outline-light": "border border-white/35 text-white hover:border-white hover:bg-white/10",
  whatsapp: "bg-whatsapp text-[#073F20] hover:bg-[#1fbe5b]",
  ghost: "text-brand hover:text-leaf-600 px-0!",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-[0.95rem]",
  lg: "h-13 px-7 text-base",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

interface Props {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  iconRight?: IconName;
  className?: string;
  /** Opens in new tab (external links such as wa.me) */
  external?: boolean;
}

export function Button({ href, children, variant = "primary", size = "md", icon, iconRight, className = "", external }: Props) {
  const content = (
    <>
      {icon && <Icon name={icon} className="size-5 shrink-0" />}
      <span>{children}</span>
      {iconRight && <Icon name={iconRight} className="size-4 shrink-0" />}
    </>
  );
  const cls = buttonClass(variant, size, className);
  const isPlainAnchor = external || /^(https?:|tel:|mailto:)/.test(href);

  if (isPlainAnchor) {
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
