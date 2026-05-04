import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { AtSign, Globe, MapPin, MessageCircle, Send } from "lucide-react";
import { toast } from "sonner";

import { PageShell } from "@/components/layout/PageShell";
import { Section, SectionHeading } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { CtaButton } from "@/components/ui/cta-button";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Nimbus" },
      {
        name: "description",
        content:
          "Talk to a real human about Nimbus — sales, support, or just to say hi. We respond within one business day.",
      },
      { property: "og:title", content: "Contact — Nimbus" },
      {
        property: "og:description",
        content: "Get in touch with the Nimbus team.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    // UI-only — simulate a request
    setTimeout(() => {
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Thanks! We'll be in touch within one business day.");
    }, 700);
  }

  return (
    <PageShell>
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 bg-warm-gradient" />
        <Section className="!pt-12 sm:!pt-16">
          <Reveal className="mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow="Contact"
              title="Let's talk"
              description="Sales, support, partnerships or just curious — drop us a line and a real human will reply."
            />
          </Reveal>
        </Section>
      </section>

      <Section className="!pt-4">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          {/* FORM */}
          <Reveal>
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-border bg-surface p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" name="name" placeholder="Ada Lovelace" required />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="ada@company.com"
                  required
                />
              </div>
              <div className="mt-5">
                <Field label="Company" name="company" placeholder="Acme Inc." />
              </div>
              <div className="mt-5">
                <label className="mb-2 block text-sm font-medium">Message</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us a little about what you're trying to automate…"
                  className="w-full resize-none rounded-2xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15"
                />
              </div>
              <div className="mt-6 flex items-center justify-between gap-4">
                <p className="text-xs text-muted-foreground">
                  By submitting, you agree to our friendly privacy policy.
                </p>
                <CtaButton type="submit" withArrow>
                  {submitting ? "Sending…" : "Send message"}
                </CtaButton>
              </div>
            </form>
          </Reveal>

          {/* INFO */}
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col gap-4">
              <div className="rounded-3xl border border-border bg-surface p-6">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  Reach us directly
                </p>
                <ul className="mt-4 space-y-3 text-sm">
                  <InfoRow icon={Send} label="hello@nimbus.app" />
                  <InfoRow icon={MessageCircle} label="@nimbushq on social" />
                  <InfoRow icon={MapPin} label="Lisbon · Berlin · Brooklyn" />
                </ul>
                <div className="mt-5 flex items-center gap-2">
                  {[MessageCircle, Globe, AtSign, Send].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      aria-label="social link"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:-translate-y-0.5 hover:border-primary/40 hover:text-foreground"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>

              {/* MAP PLACEHOLDER */}
              <MapPlaceholder />
            </div>
          </Reveal>
        </div>
      </Section>
    </PageShell>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="h-11 w-full rounded-2xl border border-input bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15"
      />
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
}: {
  icon: typeof MapPin;
  label: string;
}) {
  return (
    <li className="flex items-center gap-3">
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-accent text-primary">
        <Icon className="h-4 w-4" />
      </span>
      <span className="text-foreground/90">{label}</span>
    </li>
  );
}

function MapPlaceholder() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-surface">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in oklab, var(--foreground) 6%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--foreground) 6%, transparent) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(40% 50% at 60% 45%, color-mix(in oklab, var(--primary-glow) 25%, transparent), transparent 60%)",
        }}
      />
      {/* Roads */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" fill="none">
        <path
          d="M0 220 C 80 200, 160 240, 220 200 S 360 140, 400 160"
          stroke="color-mix(in oklab, var(--foreground) 18%, transparent)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M40 0 C 60 80, 140 100, 180 160 S 260 260, 320 300"
          stroke="color-mix(in oklab, var(--foreground) 12%, transparent)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      {/* Pin */}
      <motion.div
        initial={{ y: -8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full"
      >
        <div className="relative flex flex-col items-center">
          <div className="rounded-full bg-foreground px-3 py-1 text-xs font-medium text-background shadow-soft">
            Nimbus HQ
          </div>
          <div className="mt-1 h-3 w-3 rotate-45 rounded-sm bg-primary shadow-glow" />
          <motion.div
            animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2.4, repeat: Infinity }}
            className="absolute -bottom-1 h-3 w-3 rounded-full bg-primary"
          />
        </div>
      </motion.div>
    </div>
  );
}
