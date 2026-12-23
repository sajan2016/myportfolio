import Link from "next/link";
import { cn, isExternalHref } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "light";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  disabled?: boolean;
  download?: boolean | string;
  title?: string;
  type?: "button" | "submit";
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white shadow-glow hover:bg-accent-strong border border-transparent",
  secondary:
    "border border-hairline bg-overlay text-ink hover:border-accent/50 hover:bg-overlay",
  ghost: "border border-transparent text-muted hover:text-ink hover:bg-overlay",
  light: "bg-ink text-navy-950 hover:bg-ink/90 border border-transparent",
};

export function Button({
  children,
  href,
  variant = "primary",
  className,
  disabled = false,
  download = false,
  title,
  type = "button",
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium tracking-wide transition-[color,background-color,border-color,box-shadow,transform] duration-200 hover:-translate-y-px",
    variantClasses[variant],
    disabled && "pointer-events-none cursor-not-allowed opacity-50",
    className,
  );

  if (href && !disabled) {
    if (isExternalHref(href) || download) {
      return (
        <a
          href={href}
          className={classes}
          download={download || undefined}
          title={title}
          rel={isExternalHref(href) ? "noreferrer noopener" : undefined}
          target={isExternalHref(href) ? "_blank" : undefined}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} title={title}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} title={title}>
      {children}
    </button>
  );
}
