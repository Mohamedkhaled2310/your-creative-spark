import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Section, SectionHeading } from "@/components/site/Section";
import { buttonClass } from "@/components/site/Button";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — DevOps, Cloud, SRE & DevSecOps | Devaura" },
      {
        name: "description",
        content:
          "DevOps transformation, cloud architecture and FinOps, site reliability engineering and DevSecOps for engineering teams across MENA.",
      },
      { property: "og:title", content: "Devaura Services" },
      {
        property: "og:description",
        content:
          "CI/CD, Infrastructure as Code, cloud migration, 24/7 reliability and pipeline security.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

const services = [
  {
    title: "DevOps transformation",
    body: "CI/CD pipelines, Infrastructure as Code, container orchestration. From manual deployments to fully automated delivery.",
    points: ["GitOps workflows", "Kubernetes rollouts", "Release automation"],
  },
  {
    title: "Cloud architecture & FinOps",
    body: "Multi-cloud strategy, migration, and cost control that keeps the bill predictable while you grow.",
    points: ["Landing zones", "Migration planning", "Cost dashboards"],
  },
  {
    title: "Site reliability engineering",
    body: "24/7 monitoring, incident response, SLO/SLI definition. Uptime treated as a product feature.",
    points: ["Observability stack", "On-call runbooks", "Postmortems"],
  },
  {
    title: "DevSecOps",
    body: "Zero-trust access, secret management, and automated scanning baked into every pipeline stage.",
    points: ["Secret rotation", "Image scanning", "Access reviews"],
  },
];

const steps = [
  { title: "Audit", body: "A free 30-minute review of your stack and its risks." },
  { title: "Blueprint", body: "A prioritized architecture and delivery plan." },
  { title: "Build", body: "We implement, automate, and instrument alongside you." },
  { title: "Handover", body: "Docs, training, and support so your team owns it." },
];

function Services() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main>
        <section className="hero-glow relative overflow-hidden px-6 pt-20 pb-16">
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-70" />
          <div className="relative mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold sm:text-5xl">What we do</h1>
            <p className="mx-auto mt-6 max-w-xl text-muted-foreground">
              Every service maps to a real engineering problem you&apos;re facing
              right now.
            </p>
          </div>
        </section>

        <Section className="py-16">
          <div className="grid gap-5 md:grid-cols-2">
            {services.map((s) => (
              <article key={s.title} className="surface-card p-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-accent">
                  ◆
                </div>
                <h2 className="mt-5 text-xl font-semibold">{s.title}</h2>
                <p className="mt-3 text-sm text-muted-foreground">{s.body}</p>
                <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section className="py-16">
          <SectionHeading
            title="How an engagement runs"
            subtitle="Four steps, no surprises."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.title} className="surface-card p-6">
                <span className="font-mono text-xs text-muted-foreground">
                  0{i + 1}.
                </span>
                <h3 className="mt-3 text-base font-semibold text-accent">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>

          <div className="cta-panel surface-card mt-14 px-8 py-14 text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Not sure which one you need?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground">
              Start with the free audit. We&apos;ll tell you what&apos;s at risk
              and what to fix first.
            </p>
            <div className="mt-8">
              <Link to="/contact" className={buttonClass("primary")}>
                Book a free audit →
              </Link>
            </div>
          </div>
        </Section>
      </main>

      <SiteFooter />
    </div>
  );
}
