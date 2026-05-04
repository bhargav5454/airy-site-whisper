import { Link } from "@tanstack/react-router";

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={`group inline-flex items-center gap-2 ${className ?? ""}`}>
      <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-glow shadow-glow transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 text-primary-foreground"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 17a4 4 0 0 1 0-8 6 6 0 0 1 11.6-1A5 5 0 0 1 18 17H4Z" />
        </svg>
      </span>
      <span className="font-display text-lg font-semibold tracking-tight">Nimbus</span>
    </Link>
  );
}
