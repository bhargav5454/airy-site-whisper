import { motion } from "framer-motion";
import { Activity, CheckCircle2, Sparkles, TrendingUp } from "lucide-react";

/**
 * Animated, lightweight UI mockup used in the hero.
 * Pure SVG/HTML — no images.
 */
export function HeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* Glow */}
      <div
        aria-hidden
        className="absolute -inset-10 -z-10 rounded-[3rem] opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 40%, color-mix(in oklab, var(--primary) 35%, transparent), transparent 70%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-3xl border border-border bg-surface p-4 shadow-soft"
      >
        {/* Window chrome */}
        <div className="mb-4 flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-foreground/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-foreground/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-foreground/10" />
          <div className="ml-3 h-5 flex-1 rounded-md bg-muted/70" />
        </div>

        {/* Top stat row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Active", value: "1,284", icon: Activity },
            { label: "Done", value: "92%", icon: CheckCircle2 },
            { label: "Growth", value: "+24%", icon: TrendingUp },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="rounded-xl border border-border bg-background/60 p-3"
            >
              <s.icon className="h-4 w-4 text-primary" />
              <p className="mt-2 text-xs text-muted-foreground">{s.label}</p>
              <p className="font-display text-lg font-semibold tracking-tight">{s.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Chart */}
        <div className="mt-4 rounded-xl border border-border bg-background/60 p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-medium text-foreground/80">Workflow runs</p>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </div>
          <svg viewBox="0 0 320 90" className="h-24 w-full">
            <defs>
              <linearGradient id="lg" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.35" />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.4, delay: 0.5, ease: "easeOut" }}
              d="M0 70 C 30 60, 50 40, 80 45 S 140 80, 170 50 S 240 10, 270 30 S 310 25, 320 20"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <motion.path
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              d="M0 70 C 30 60, 50 40, 80 45 S 140 80, 170 50 S 240 10, 270 30 S 310 25, 320 20 L 320 90 L 0 90 Z"
              fill="url(#lg)"
            />
          </svg>
        </div>

        {/* Task rows */}
        <div className="mt-4 space-y-2">
          {["Sync customer data", "Trigger onboarding email", "Notify Slack channel"].map(
            (label, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.7 + i * 0.1 }}
                className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-2"
              >
                <span className="h-2 w-2 rounded-full bg-primary" />
                <p className="text-sm">{label}</p>
                <span className="ml-auto text-xs text-muted-foreground">just now</span>
              </motion.div>
            ),
          )}
        </div>
      </motion.div>

      {/* Floating badge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: [0, -8, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 1 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 },
        }}
        className="absolute -left-6 top-24 hidden rounded-2xl border border-border bg-surface px-3 py-2 shadow-soft sm:flex sm:items-center sm:gap-2"
      >
        <Sparkles className="h-4 w-4 text-primary" />
        <span className="text-xs font-medium">AI suggested 3 automations</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 1.2 },
          y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 },
        }}
        className="absolute -right-4 bottom-10 hidden rounded-2xl border border-border bg-surface px-3 py-2 shadow-soft sm:flex sm:items-center sm:gap-2"
      >
        <CheckCircle2 className="h-4 w-4 text-primary" />
        <span className="text-xs font-medium">Deploy succeeded</span>
      </motion.div>
    </div>
  );
}
