import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Bot, Workflow, ShieldCheck, BarChart3, Plug, Check } from "lucide-react";

import { PageShell } from "@/components/layout/PageShell";
import { Section, SectionHeading } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { CtaButton } from "@/components/ui/cta-button";

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: "Features — Nimbus" },
      {
        name: "description",
        content:
          "Visual workflows, AI copilot, 120+ integrations, real-time insights and enterprise-grade security — all in one calm platform.",
      },
      { property: "og:title", content: "Features — Nimbus" },
      {
        property: "og:description",
        content: "Everything Nimbus does to give your team back its time.",
      },
    ],
  }),
  component: FeaturesPage,
});

const ROWS: {
  icon: typeof Bot;
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
}[] = [
  {
    icon: Workflow,
    eyebrow: "Builder",
    title: "Design workflows visually, ship them like code",
    body: "A canvas as gentle as a whiteboard, but every block is production-ready. Branch, loop, retry, schedule — all without context switching.",
    bullets: ["Versioned workflows", "Inline run history", "Reusable sub-flows"],
  },
  {
    icon: Bot,
    eyebrow: "AI Copilot",
    title: "Describe it. We'll wire it.",
    body: "Tell Nimbus what you want — “When a deal closes in Hubspot, kick off onboarding” — and the copilot drafts the workflow, picks integrations and validates everything.",
    bullets: ["Natural-language drafts", "Smart error recovery", "Suggested optimizations"],
  },
  {
    icon: Plug,
    eyebrow: "Integrations",
    title: "120+ integrations. One source of truth.",
    body: "Connect Slack, Linear, Stripe, Postgres, Notion, Salesforce and more in seconds. Map fields visually and never write glue code again.",
    bullets: ["OAuth & API key auth", "Custom HTTP & webhooks", "Bring-your-own connector"],
  },
  {
    icon: BarChart3,
    eyebrow: "Insights",
    title: "Watch every run, in real time",
    body: "A clean, calm dashboard surfaces what's running, what failed, and what's costing you. Dive into a single run with full step-by-step traces.",
    bullets: ["Live execution traces", "Slack & email alerts", "Cost & usage analytics"],
  },
  {
    icon: ShieldCheck,
    eyebrow: "Security",
    title: "Enterprise-grade, by default",
    body: "From SOC 2 Type II and SSO to granular role-based access and full audit logs — Nimbus is the choice for teams that take trust seriously.",
    bullets: ["SOC 2 Type II", "SSO / SCIM", "Audit logs & RBAC"],
  },
];

const STATS = [
  { value: "10M+", label: "workflows run / month" },
  { value: "99.99%", label: "uptime SLA" },
  { value: "<120ms", label: "median trigger latency" },
  { value: "120+", label: "native integrations" },
];

function FeaturesPage() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 bg-warm-gradient" />
        <Section className="!pt-12 sm:!pt-16">
          <Reveal className="mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow="Features"
              title="Everything your team needs, nothing it doesn't"
              description="A focused toolkit for the workflows that move the business forward — designed to feel calm, not crowded."
            />
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <CtaButton to="/pricing" size="lg" withArrow>
                Start free
              </CtaButton>
              <CtaButton to="/contact" size="lg" variant="outline">
                Book a demo
              </CtaButton>
            </div>
          </Reveal>
        </Section>
      </section>

      {/* STATS */}
      <Section className="!py-12">
        <Reveal>
          <div className="grid grid-cols-2 gap-4 rounded-3xl border border-border bg-surface p-6 sm:grid-cols-4 sm:p-8">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* ALTERNATING ROWS */}
      <Section>
        <div className="flex flex-col gap-24 sm:gap-32">
          {ROWS.map((row, i) => {
            const reverse = i % 2 === 1;
            return (
              <div
                key={row.title}
                className="grid items-center gap-10 md:grid-cols-2 md:gap-16"
              >
                <Reveal
                  className={reverse ? "md:order-2" : ""}
                  y={20}
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    <row.icon className="h-3.5 w-3.5 text-primary" />
                    {row.eyebrow}
                  </div>
                  <h3 className="mt-4 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                    {row.title}
                  </h3>
                  <p className="mt-3 text-pretty text-muted-foreground">{row.body}</p>
                  <ul className="mt-5 flex flex-col gap-2 text-sm">
                    {row.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-primary" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal
                  className={reverse ? "md:order-1" : ""}
                  delay={0.1}
                >
                  <FeatureMockup index={i} icon={row.icon} />
                </Reveal>
              </div>
            );
          })}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <Reveal>
          <div className="rounded-[2rem] border border-border bg-surface p-10 text-center sm:p-14">
            <h2 className="text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              See Nimbus in your stack in 5 minutes.
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <CtaButton to="/pricing" size="lg" withArrow>
                Start free
              </CtaButton>
              <CtaButton to="/contact" size="lg" variant="outline">
                Talk to sales
              </CtaButton>
            </div>
          </div>
        </Reveal>
      </Section>
    </PageShell>
  );
}

function FeatureMockup({
  index,
  icon: Icon,
}: {
  index: number;
  icon: typeof Bot;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-soft"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-70"
        style={{
          background:
            "radial-gradient(50% 60% at 70% 20%, color-mix(in oklab, var(--primary) 18%, transparent), transparent 60%)",
        }}
      />
      <div className="flex items-center gap-2">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-accent text-primary">
          <Icon className="h-4 w-4" />
        </span>
        <span className="h-2 w-24 rounded-full bg-muted" />
      </div>
      <div className="mt-6 grid grid-cols-3 gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
            className="h-16 rounded-xl border border-border bg-background/70"
          />
        ))}
      </div>
      <div className="mt-4 space-y-2">
        {[80, 60, 40].map((w) => (
          <div key={w} className="h-2 rounded-full bg-muted" style={{ width: `${w}%` }} />
        ))}
      </div>
      <div
        aria-hidden
        className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full opacity-50 blur-3xl"
        style={{ background: "var(--primary)" }}
      />
      <span className="sr-only">Feature illustration {index + 1}</span>
    </motion.div>
  );
}
