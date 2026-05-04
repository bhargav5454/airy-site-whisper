import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Minus, ChevronDown } from "lucide-react";

import { PageShell } from "@/components/layout/PageShell";
import { Section, SectionHeading } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { CtaButton } from "@/components/ui/cta-button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Nimbus" },
      {
        name: "description",
        content:
          "Simple, predictable pricing for teams of every size. Start free, upgrade when you scale.",
      },
      { property: "og:title", content: "Pricing — Nimbus" },
      {
        property: "og:description",
        content: "Simple, predictable pricing. Start free, scale when you need it.",
      },
    ],
  }),
  component: PricingPage,
});

type Tier = {
  name: string;
  monthly: number;
  yearly: number;
  desc: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

const TIERS: Tier[] = [
  {
    name: "Starter",
    monthly: 0,
    yearly: 0,
    desc: "For individuals exploring automation.",
    features: ["3 workflows", "100 runs / month", "Community support", "1 user"],
    cta: "Get started",
  },
  {
    name: "Pro",
    monthly: 24,
    yearly: 19,
    desc: "For growing teams shipping daily.",
    features: [
      "Unlimited workflows",
      "10,000 runs / month",
      "AI Copilot",
      "Priority support",
      "Up to 10 users",
    ],
    cta: "Start Pro trial",
    highlighted: true,
  },
  {
    name: "Business",
    monthly: 79,
    yearly: 64,
    desc: "Advanced control and security.",
    features: [
      "Everything in Pro",
      "Unlimited runs",
      "SSO + SCIM",
      "Audit logs & RBAC",
      "Dedicated CSM",
    ],
    cta: "Contact sales",
  },
];

const COMPARE: { feature: string; values: (boolean | string)[] }[] = [
  { feature: "Visual workflow builder", values: [true, true, true] },
  { feature: "Integrations", values: ["20", "120+", "120+ + custom"] },
  { feature: "Monthly runs", values: ["100", "10,000", "Unlimited"] },
  { feature: "AI Copilot", values: [false, true, true] },
  { feature: "Team members", values: ["1", "10", "Unlimited"] },
  { feature: "SSO + SCIM", values: [false, false, true] },
  { feature: "Audit logs", values: [false, false, true] },
  { feature: "Dedicated CSM", values: [false, false, true] },
];

const FAQ = [
  {
    q: "Can I switch plans anytime?",
    a: "Yes. Upgrade or downgrade in one click — billing is prorated automatically.",
  },
  {
    q: "What happens if I exceed my monthly runs?",
    a: "We'll notify you well in advance and let you top up usage without interrupting your workflows.",
  },
  {
    q: "Do you offer discounts for startups or non-profits?",
    a: "Yes — qualifying organizations get up to 50% off Pro. Reach out via the contact page.",
  },
  {
    q: "Is there a free trial for Pro?",
    a: "Every account gets 14 days of Pro on signup. No credit card required.",
  },
];

function PricingPage() {
  const [yearly, setYearly] = useState(true);

  return (
    <PageShell>
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 bg-warm-gradient" />
        <Section className="!pt-12 sm:!pt-16">
          <Reveal className="mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow="Pricing"
              title="One simple plan for every stage"
              description="Start free. Scale when you need to. No hidden fees, ever."
            />
            <div className="mt-8 flex justify-center">
              <BillingToggle yearly={yearly} onChange={setYearly} />
            </div>
          </Reveal>
        </Section>
      </section>

      {/* TIERS */}
      <Section className="!pt-4">
        <div className="grid gap-4 md:grid-cols-3">
          {TIERS.map((t, i) => {
            const price = yearly ? t.yearly : t.monthly;
            return (
              <Reveal key={t.name} delay={i * 0.06}>
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-3xl border p-7 transition-all duration-300",
                    t.highlighted
                      ? "border-primary/40 bg-surface shadow-glow"
                      : "border-border bg-surface hover:-translate-y-1 hover:shadow-soft",
                  )}
                >
                  {t.highlighted ? (
                    <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                      Most popular
                    </span>
                  ) : null}
                  <p className="font-display text-lg font-semibold">{t.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={price}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                        className="font-display text-5xl font-semibold tracking-tight"
                      >
                        ${price}
                      </motion.span>
                    </AnimatePresence>
                    <span className="text-sm text-muted-foreground">
                      /user / {yearly ? "mo, billed yearly" : "month"}
                    </span>
                  </div>

                  <ul className="mt-6 flex flex-1 flex-col gap-2.5 text-sm">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-primary" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <CtaButton
                    to={t.name === "Business" ? "/contact" : "/contact"}
                    variant={t.highlighted ? "primary" : "outline"}
                    className="mt-7 w-full"
                    withArrow
                  >
                    {t.cta}
                  </CtaButton>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* COMPARE */}
      <Section>
        <Reveal>
          <SectionHeading eyebrow="Compare" title="Every plan, side by side" />
        </Reveal>
        <Reveal className="mt-12 overflow-hidden rounded-3xl border border-border bg-surface">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="p-5 font-medium text-muted-foreground">Feature</th>
                  {TIERS.map((t) => (
                    <th key={t.name} className="p-5 font-display text-base font-semibold">
                      {t.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={cn(i !== COMPARE.length - 1 && "border-b border-border")}
                  >
                    <td className="p-5 text-foreground/80">{row.feature}</td>
                    {row.values.map((v, j) => (
                      <td key={j} className="p-5">
                        {typeof v === "boolean" ? (
                          v ? (
                            <Check className="h-4 w-4 text-primary" />
                          ) : (
                            <Minus className="h-4 w-4 text-muted-foreground/50" />
                          )
                        ) : (
                          <span className="text-foreground/90">{v}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Section>

      {/* FAQ */}
      <Section>
        <Reveal>
          <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        </Reveal>
        <div className="mx-auto mt-12 max-w-3xl divide-y divide-border rounded-3xl border border-border bg-surface">
          {FAQ.map((item, i) => (
            <FaqItem key={item.q} q={item.q} a={item.a} defaultOpen={i === 0} />
          ))}
        </div>
      </Section>
    </PageShell>
  );
}

function BillingToggle({
  yearly,
  onChange,
}: {
  yearly: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="relative inline-flex items-center gap-1 rounded-full border border-border bg-surface p-1 text-sm">
      {(["Monthly", "Yearly"] as const).map((label) => {
        const active = (label === "Yearly") === yearly;
        return (
          <button
            key={label}
            type="button"
            onClick={() => onChange(label === "Yearly")}
            className={cn(
              "relative z-10 rounded-full px-4 py-1.5 font-medium transition-colors",
              active ? "text-background" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {active ? (
              <motion.span
                layoutId="billing-pill"
                className="absolute inset-0 -z-10 rounded-full bg-foreground"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            ) : null}
            {label}
            {label === "Yearly" ? (
              <span
                className={cn(
                  "ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
                  active ? "bg-background/20 text-background" : "bg-accent text-primary",
                )}
              >
                -20%
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

function FaqItem({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-medium">{q}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="text-muted-foreground"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-sm text-muted-foreground">{a}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
