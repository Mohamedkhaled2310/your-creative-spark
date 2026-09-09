import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Section, SectionHeading } from "@/components/site/Section";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Devaura — DevOps Partner for MENA Engineering Teams" },
      {
        name: "description",
        content:
          "Meet Devaura: senior DevOps and cloud infrastructure engineers helping startups and SMEs across MENA ship faster and stay online.",
      },
      { property: "og:title", content: "About Devaura" },
      {
        property: "og:description",
        content:
          "Senior DevOps and cloud engineers serving startups and SMEs across MENA.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const values = [
  {
    title: "Our Mission",
    body: "To give engineering teams in MENA the infrastructure foundation they need to ship fast, scale safely, and stay up — without building a platform team from scratch.",
  },
  {
    title: "Our Vision",
    body: "To be the infrastructure partner that MENA's best engineering teams grow with — from their first production deployment to their largest traffic day.",
  },
];

const principles = [
  {
    title: "Ownership, not tickets",
    body: "We take responsibility for outcomes: uptime, deploy frequency, and cost — not a queue of tasks.",
  },
  {
    title: "Everything as code",
    body: "If it can't be reproduced from a repository, it doesn't exist. No snowflake servers, ever.",
  },
  {
    title: "Boring where it counts",
    body: "Proven tools in production, experiments in staging. Reliability beats novelty.",
  },
  {
    title: "Handover by default",
    body: "We document and train as we go, so your team can run everything without us.",
  },
];

function About() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main>
        <section className="hero-glow relative overflow-hidden px-6 pt-20 pb-16">
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-70" />
          <div className="relative mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold sm:text-5xl">
              We build infrastructure that engineering teams can trust.
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-muted-foreground">
              Devaura is a DevOps and cloud infrastructure agency built for
              engineering teams in MENA — production-ready startups, high-growth
              companies, and SMEs who need senior expertise without the overhead.
            </p>
          </div>
        </section>

        <Section className="py-16">
          <div className="grid gap-5 md:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="surface-card p-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-accent">
                  ◆
                </div>
                <h2 className="mt-5 text-xl font-semibold">{v.title}</h2>
                <p className="mt-3 text-sm text-muted-foreground">{v.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section className="py-16">
          <SectionHeading
            title="How we work"
            subtitle="Four principles that decide every technical call we make."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {principles.map((p, i) => (
              <div key={p.title} className="surface-card p-7">
                <span className="font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}.
                </span>
                <h3 className="mt-3 text-lg font-semibold text-accent">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
        </Section>
      </main>

      <SiteFooter />
    </div>
  );
}
