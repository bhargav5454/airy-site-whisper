import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import type { ReactNode, ComponentProps } from "react";

type Variant = "primary" | "ghost" | "outline";
type Size = "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-foreground text-background hover:bg-foreground/90 shadow-soft hover:shadow-glow hover:-translate-y-0.5",
  ghost:
    "text-foreground/80 hover:text-foreground hover:bg-surface",
  outline:
    "border border-border bg-surface/60 text-foreground hover:bg-surface hover:-translate-y-0.5 backdrop-blur",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
};

type Common = {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
};

type LinkProps = Common & {
  to: ComponentProps<typeof Link>["to"];
  href?: never;
  type?: never;
};

type AnchorProps = Common & {
  href: string;
  to?: never;
  type?: never;
};

type ButtonProps = Common & {
  to?: never;
  href?: never;
  type?: "button" | "submit";
  onClick?: () => void;
};

export function CtaButton(props: LinkProps | AnchorProps | ButtonProps) {
  const { variant = "primary", size = "md", withArrow, children, className } = props;
  const cls = cn(base, variants[variant], sizes[size], className);

  const inner = (
    <>
      <span>{children}</span>
      {withArrow ? (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      ) : null}
    </>
  );

  if ("to" in props && props.to) {
    return (
      <Link to={props.to} className={cls}>
        {inner}
      </Link>
    );
  }
  if ("href" in props && props.href) {
    return (
      <a href={props.href} className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <button
      type={(props as ButtonProps).type ?? "button"}
      onClick={(props as ButtonProps).onClick}
      className={cls}
    >
      {inner}
    </button>
  );
}
