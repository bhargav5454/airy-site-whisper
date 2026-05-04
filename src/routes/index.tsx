import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Layers,
  Plug,
  ShieldCheck,
  Sparkles,
  Workflow,
  Check,
  Star,
} from "lucide-react";

import { PageShell } from "@/components/layout/PageShell";
import { Section, SectionHeading } from "@/components/layout/Section";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { CtaButton } from "@/components/ui/cta-button";
import { HeroMockup } from "@/components/marketing/HeroMockup";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nimbus — Workflow automation for modern teams" },
      {
        name: "description",
        content:
          "Automate the busywork, connect every tool, and ship faster with Nimbus — the effortless workflow platform.",
      },
      { property: "og:title", content: "Nimbus — Workflow automation for modern teams" },
      {
        property: "og:description",
        content: "Automate the busywork, connect every tool, and ship faster with Nimbus.",
      },
    ],
  }),
  component: HomePage,
});

const FEATURES = [
  {
    icon: Workflow,
    title: "Visual workflows",
    body: "Drag, drop, done. Build production-grade automations without writing a single line of glue code.",
  },
  {
    icon: Plug,
    title: "120+ integrations",
    body: "Connect the tools your team already loves — from Slack and Linear to Stripe and Postgres.",
  },
  {
    icon: Bot,
    title: "AI copilot",
    body: "Describe what you want and let our copilot suggest steps, fix errors, and optimize runs.",
  },
  {
    icon: BarChart3,
    title: "Real-time insights",
    body: "Watch every run, every step, every metric. Spot issues before your customers do.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-grade",
    body: "SOC 2 Type II, SSO, audit logs and granular roles — security baked in from day one.",
  },
  {
    icon: Layers,
    title: "Composable building blocks",
    body: "Reusable steps, shared variables and team templates keep every workflow consistent.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Connect your stack",
    body: "Authenticate the tools you use in seconds — no IT ticket required.",
  },
  {
    n: "02",
    title: "Design your workflow",
    body: "Compose triggers, conditions and actions on a clean visual canvas.",
  },
  {
    n: "03",
    title: "Ship & scale",
    body: "Run on our reliable infrastructure with monitoring, retries and alerts built-in.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Nimbus replaced four internal tools and shaved 12 hours off our week. The team is obsessed.",
    name: "Maya Chen",
    role: "Head of Ops, Lattice",
  },
  {
    quote:
      "Finally an automation tool that designers actually want to open. Beautiful and surprisingly powerful.",
    name: "Jonas Park",
    role: "Product Lead, Northbeam",
  },
  {
    quote:
      "We migrated 80 workflows in a weekend. Reliability and visibility are night and day.",
    name: "Priya Raman",
    role: "Engineering Manager, Polymath",
  },
];

const PRICING_PREVIEW = [
  {
    name: "Starter",
    price: "$0",
    desc: "For individuals testing the waters.",
    features: ["3 workflows", "100 runs / mo", "Community support"],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$24",
    desc: "For growing teams that ship daily.",
    features: ["Unlimited workflows", "10k runs / mo", "AI copilot", "Priority support"],
    highlighted: true,
  },
  {
    name: "Business",
    price: "$79",
    desc: "Advanced control & security.",
    features: ["Unlimited everything", "SSO + audit logs", "Dedicated CSM"],
    highlighted: false,
  },
];

function HomePage() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 bg-warm-gradient" />
        <div className="mx-auto w-full max-w-6xl px-6 pt-10 pb-20 sm:pt-16 sm:pb-28">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
            <div className="flex flex-col gap-6">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur"
              >
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                New — AI Copilot is here
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl"
              >
                Effortless workflow automation for{" "}
                <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  modern teams
                </span>
                .
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="max-w-xl text-balance text-base text-muted-foreground sm:text-lg"
              >
                Nimbus connects your tools, automates the busywork and gives your team a clear,
                beautiful view of everything in motion.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="flex flex-wrap items-center gap-3"
              >
                <CtaButton to="/pricing" size="lg" withArrow>
                  Start free
                </CtaButton>
                <CtaButton to="/features" size="lg" variant="outline">
                  See how it works
                </CtaButton>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="flex items-center gap-3 pt-2 text-sm text-muted-foreground"
              >
                <div className="flex -space-x-2">
                  {[0, 1, 2, 3].map((i) => (
                    <span
                      key={i}
                      className="h-7 w-7 rounded-full border-2 border-background bg-gradient-to-br from-primary/60 to-primary-glow"
                    />
                  ))}
                </div>
                <span>Loved by 4,200+ teams worldwide</span>
              </motion.div>
            </div>

            <div>
              <HeroMockup />
            </div>
          </div>
        </div>
      </section>

      {/* LOGO STRIP */}
      <Section className="!py-10">
        <Reveal className="flex flex-col items-center gap-6">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Trusted by teams at
          </p>
          <div className="grid w-full grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-3 md:grid-cols-6">
            {["Lattice", "Northbeam", "Polymath", "Ravel", "Quanta", "Halo"].map((name) => (
              <span
                key={name}
                className="text-center font-display text-xl font-semibold tracking-tight text-foreground/40 transition hover:text-foreground/70"
              >
                {name}
              </span>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* FEATURES */}
      <Section id="features">
        <Reveal>
          <SectionHeading
            eyebrow="Features"
            title="A calmer way to run your operations"
            description="Everything you need to automate workflows end-to-end — without the spaghetti."
          />
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <StaggerItem key={f.title}>
              <article className="group h-full rounded-3xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-soft">
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-primary transition-transform duration-300 group-hover:scale-110">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold tracking-tight">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* HOW IT WORKS */}
      <Section className="bg-surface/50">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="From zero to automated in three steps"
          />
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div className="relative h-full rounded-3xl border border-border bg-background p-6">
                <div className="font-display text-5xl font-semibold tracking-tight text-primary/30">
                  {s.n}
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section>
        <Reveal>
          <SectionHeading
            eyebrow="Loved by teams"
            title="Words from people who ship faster with Nimbus"
          />
        </Reveal>
        <StaggerGroup className="mt-14 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <StaggerItem key={t.name}>
              <figure className="flex h-full flex-col gap-5 rounded-3xl border border-border bg-surface p-6">
                <div className="flex items-center gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="text-pretty text-base text-foreground/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3">
                  <span className="h-9 w-9 rounded-full bg-gradient-to-br from-primary/60 to-primary-glow" />
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* PRICING PREVIEW */}
      <Section>
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title="Simple, predictable, fair"
            description="Start free, scale when you need it. No surprise invoices, ever."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {PRICING_PREVIEW.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                className={
                  "relative flex h-full flex-col rounded-3xl border p-6 transition-all duration-300 " +
                  (p.highlighted
                    ? "border-primary/40 bg-surface shadow-glow"
                    : "border-border bg-surface hover:-translate-y-1 hover:shadow-soft")
                }
              >
                {p.highlighted ? (
                  <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    Most popular
                  </span>
                ) : null}
                <p className="font-display text-lg font-semibold">{p.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                <p className="mt-5 font-display text-4xl font-semibold tracking-tight">
                  {p.price}
                  <span className="text-base font-medium text-muted-foreground">/mo</span>
                </p>
                <ul className="mt-5 flex flex-1 flex-col gap-2 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <CtaButton
                  to="/pricing"
                  variant={p.highlighted ? "primary" : "outline"}
                  className="mt-6 w-full"
                >
                  Choose {p.name}
                </CtaButton>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 text-center">
          <Link
            to="/pricing"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            Compare all plans <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </Section>

      {/* CTA BAND */}
      <Section>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface p-10 sm:p-14">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 opacity-70"
              style={{
                background:
                  "radial-gradient(60% 80% at 90% 30%, color-mix(in oklab, var(--primary) 25%, transparent), transparent 60%), radial-gradient(60% 80% at 10% 70%, color-mix(in oklab, var(--primary-glow) 25%, transparent), transparent 60%)",
              }}
            />
            <div className="grid items-center gap-6 md:grid-cols-[1.4fr_1fr]">
              <div>
                <h2 className="text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  Ready to give your team back its time?
                </h2>
                <p className="mt-3 max-w-xl text-muted-foreground">
                  Set up your first automation in under five minutes. No credit card needed.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <CtaButton to="/pricing" size="lg" withArrow>
                  Start free
                </CtaButton>
                <CtaButton to="/contact" size="lg" variant="outline">
                  Talk to sales
                </CtaButton>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>
    </PageShell>
  );
}
