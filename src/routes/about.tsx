import { createFileRoute } from "@tanstack/react-router";
import { Compass, Heart, Sparkles, Target } from "lucide-react";

import { PageShell } from "@/components/layout/PageShell";
import { Section, SectionHeading } from "@/components/layout/Section";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { CtaButton } from "@/components/ui/cta-button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Nimbus" },
      {
        name: "description",
        content:
          "We're a small, opinionated team building the calmest workflow automation tool on the internet.",
      },
      { property: "og:title", content: "About — Nimbus" },
      {
        property: "og:description",
        content: "Meet the team behind Nimbus and the principles that guide our work.",
      },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  {
    icon: Heart,
    title: "Craft over speed",
    body: "We obsess over the small details — the spacing, the wording, the edge cases. They add up.",
  },
  {
    icon: Compass,
    title: "Calm by default",
    body: "Software should reduce noise, not add to it. Every screen we ship has to feel quieter than the one it replaces.",
  },
  {
    icon: Target,
    title: "Outcomes, not output",
    body: "We measure ourselves on the time we give back to teams — not the features we ship.",
  },
  {
    icon: Sparkles,
    title: "Surprise and delight",
    body: "Joy is a feature. Animation, copy, sound — used sparingly, they make products people love.",
  },
];

const TEAM = [
  { name: "Mira Okafor", role: "Co-founder & CEO" },
  { name: "Theo Lindqvist", role: "Co-founder & CTO" },
  { name: "Aiko Tanaka", role: "Head of Design" },
  { name: "Daniel Asher", role: "Engineering" },
  { name: "Sana Mehta", role: "Product" },
  { name: "Luca Rossi", role: "Customer Success" },
];

const TIMELINE = [
  { year: "2022", text: "Mira & Theo sketch Nimbus on a napkin in Lisbon." },
  { year: "2023", text: "Private beta with 80 design partners. First $1M ARR." },
  { year: "2024", text: "Public launch. AI Copilot ships." },
  { year: "2025", text: "Series A. Team of 18, customers in 42 countries." },
];

function AboutPage() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 bg-warm-gradient" />
        <Section className="!pt-12 sm:!pt-16">
          <Reveal className="mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow="About"
              title="A small team building a calmer kind of software"
              description="Nimbus exists because the tools that run modern teams have grown chaotic. We're here to make them feel light again."
            />
          </Reveal>
        </Section>
      </section>

      {/* MISSION & VISION */}
      <Section className="!pt-4">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            {
              tag: "Mission",
              title: "Give every team back its time.",
              body: "We believe the most valuable resource a company has is the focused attention of its people. Nimbus removes the busywork that gets in the way.",
            },
            {
              tag: "Vision",
              title: "A workplace where the tools quietly cooperate.",
              body: "One day, your stack will feel like one tool — context flowing automatically, decisions surfaced, drudgery gone. We're building toward that future.",
            },
          ].map((card, i) => (
            <Reveal key={card.tag} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-border bg-surface p-8">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary">
                  {card.tag}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                  {card.title}
                </h3>
                <p className="mt-3 text-muted-foreground">{card.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* VALUES */}
      <Section>
        <Reveal>
          <SectionHeading eyebrow="Values" title="The principles that guide us" />
        </Reveal>
        <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2">
          {VALUES.map((v) => (
            <StaggerItem key={v.title}>
              <div className="flex h-full gap-4 rounded-3xl border border-border bg-surface p-6">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary">
                  <v.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-tight">
                    {v.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{v.body}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* TEAM */}
      <Section>
        <Reveal>
          <SectionHeading
            eyebrow="Team"
            title="Designers, engineers and operators"
            description="Six humans (so far) building from Lisbon, Berlin and Brooklyn."
          />
        </Reveal>
        <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((m, i) => (
            <StaggerItem key={m.name}>
              <div className="group flex items-center gap-4 rounded-3xl border border-border bg-surface p-5 transition hover:-translate-y-1 hover:shadow-soft">
                <div
                  aria-hidden
                  className="h-14 w-14 shrink-0 rounded-2xl"
                  style={{
                    background: `linear-gradient(135deg, color-mix(in oklab, var(--primary) ${
                      30 + i * 8
                    }%, transparent), color-mix(in oklab, var(--primary-glow) ${
                      40 + i * 6
                    }%, transparent))`,
                  }}
                />
                <div>
                  <p className="font-display text-base font-semibold tracking-tight">
                    {m.name}
                  </p>
                  <p className="text-sm text-muted-foreground">{m.role}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* TIMELINE */}
      <Section className="bg-surface/50">
        <Reveal>
          <SectionHeading eyebrow="Story" title="A short timeline" />
        </Reveal>
        <div className="mx-auto mt-12 max-w-2xl">
          <ol className="relative border-l border-border pl-6">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.05}>
                <li className="mb-8 last:mb-0">
                  <span className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
                  <p className="font-display text-sm font-semibold tracking-[0.14em] text-primary">
                    {t.year}
                  </p>
                  <p className="mt-1 text-foreground/90">{t.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <Reveal>
          <div className="rounded-[2rem] border border-border bg-surface p-10 text-center sm:p-14">
            <h2 className="text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              We're hiring thoughtful people.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              If calm software, careful craft and curious teammates sound like you, we'd love to
              say hi.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <CtaButton to="/contact" size="lg" withArrow>
                Get in touch
              </CtaButton>
              <CtaButton to="/features" size="lg" variant="outline">
                See the product
              </CtaButton>
            </div>
          </div>
        </Reveal>
      </Section>
    </PageShell>
  );
}
