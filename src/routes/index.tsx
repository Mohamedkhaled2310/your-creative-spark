import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Section, SectionHeading } from "@/components/site/Section";
import { buttonClass } from "@/components/site/Button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Devaura — DevOps & Cloud Infrastructure for MENA Teams" },
      {
        name: "description",
        content:
          "Devaura is the DevOps and cloud infrastructure partner for engineering teams in MENA. Ship fast, stay up, and scale without fear.",
      },
      { property: "og:title", content: "Devaura — DevOps & Cloud Infrastructure" },
      {
        property: "og:description",
        content:
          "Infrastructure that engineering teams can trust: CI/CD, cloud architecture, SRE and DevSecOps.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const stats = [
  { value: "20+", label: "Projects Delivered" },
  { value: "99.9%", label: "Uptime Maintained" },
  { value: "12+", label: "Team Members" },
];

const audiences = [
  {
    tag: "Pre-launch",
    tagClass: "bg-primary/15 text-accent",
    title: "Production-ready engineering teams",
    body: "You have a working build and a launch date. You need it fast, hardened, and instrumented before the first user hits it.",
  },
  {
    tag: "Growth stage",
    tagClass: "bg-success/15 text-success",
    title: "Startups scaling under pressure",
    body: "Traffic is growing. Your infrastructure is creaking. You need to scale horizontally without carrying the bugs you already have.",
  },
  {
    tag: "SME",
    tagClass: "bg-warning/15 text-warning",
    title: "Companies without a DevOps team",
    body: "You need senior infrastructure management, not a full-time hire — a specialized partner who owns it entirely.",
  },
];

const services = [
  {
    title: "DevOps transformation",
    body: "CI/CD pipelines, IaC, container orchestration. From manual deployments to fully automated delivery.",
  },
  {
    title: "Cloud architecture & FinOps",
    body: "Multi-cloud strategy, migration, and cost control that keeps the bill predictable as you grow.",
  },
  {
    title: "Site reliability engineering",
    body: "24/7 monitoring, incident response, SLO/SLI definition. Uptime as a product feature.",
  },
  {
    title: "DevSecOps",
    body: "Zero-trust access, secret management, and security scanning baked into every pipeline stage.",
  },
  {
    title: "Platform engineering",
    body: "Internal developer platforms and golden paths so your engineers ship without filing tickets.",
  },
  {
    title: "Chaos & resilience testing",
    body: "We break things on purpose, in controlled conditions, so production never surprises you.",
  },
];

const tech = [
  "Kubernetes",
  "Jenkins",
  "Terraform",
  "Ansible",
  "AWS",
  "Google Cloud",
  "Prometheus",
  "Grafana",
  "GitLab",
  "Docker",
];

function Home() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="hero-glow relative overflow-hidden px-6 pt-24 pb-28">
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-70" />
          <div className="relative mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-border bg-surface/70 px-4 py-1.5 text-xs text-muted-foreground">
              DevOps &amp; Cloud Infrastructure · MENA
            </span>
            <h1 className="mt-8 text-5xl leading-[1.05] font-bold sm:text-6xl">
              Ship fast. Stay up.
              <br />
              <span className="text-gradient">Scale without fear.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-muted-foreground">
              Devaura is the infrastructure partner for engineering teams in MENA
              — from your first production release to your ten-millionth request.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link to="/contact" className={buttonClass("primary")}>
                Book a free infrastructure audit
              </Link>
              <Link to="/services" className={buttonClass("outline")}>
                See what we do ↓
              </Link>
            </div>
            <p className="mt-10 text-xs text-muted-foreground">
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-success align-middle" />
              Actively serving teams across MENA
            </p>
          </div>
        </section>

        {/* Trust / stats */}
        <Section className="pt-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              We build infrastructure that engineering teams can trust.
            </h2>
            <p className="mt-5 text-sm text-muted-foreground sm:text-base">
              Devaura is a DevOps and cloud infrastructure agency built for
              engineering teams in MENA. We work with production-ready startups,
              high-growth companies, and SMEs who need senior infrastructure
              expertise without the overhead of building it in-house.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="surface-card px-8 py-9 text-center">
                <div className="font-display text-4xl font-bold text-accent">
                  {s.value}
                </div>
                <div className="mt-2 text-xs tracking-wide text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Audiences */}
        <Section className="py-20">
          <SectionHeading
            title="We work best with"
            subtitle="Pick your stage. We have a track built for it."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {audiences.map((a) => (
              <article
                key={a.title}
                className="surface-card p-7 transition-transform duration-200 hover:-translate-y-1"
              >
                <span
                  className={`inline-block rounded-full px-3 py-1 text-[11px] font-medium ${a.tagClass}`}
                >
                  {a.tag}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-accent">
                  {a.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground">{a.body}</p>
              </article>
            ))}
          </div>
        </Section>

        {/* Complexity trap */}
        <Section className="py-20">
          <SectionHeading
            title="The complexity trap"
            subtitle="When scale becomes a struggle"
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            <div className="surface-card p-8">
              <span className="font-mono text-xs text-muted-foreground">01.</span>
              <h3 className="mt-3 text-xl font-semibold">
                Growth breaks what worked
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">
                Manual deploys, snowflake servers, and tribal knowledge hold up
                fine at ten users. At ten thousand, every release is a gamble and
                every incident is an all-hands event.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                {[
                  "Deploys that need a specific person awake",
                  "No visibility until customers complain",
                  "Cloud bills nobody can explain",
                ].map((i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card p-8">
              <span className="font-mono text-xs text-muted-foreground">02.</span>
              <h3 className="mt-3 text-xl font-semibold">
                Expert architectural guidance
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">
                We don&apos;t just patch holes — we re-architect alongside you. Our
                experts audit your entire stack, identifying bottlenecks and risks,
                turning chaos into order using Infrastructure as Code.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                {[
                  "Deep-dive audits",
                  "Infrastructure as Code",
                  "Chaos engineering",
                  "Zero-trust security",
                ].map((i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Services */}
        <Section className="py-20">
          <SectionHeading
            title="What we do"
            subtitle="Every service maps to a real engineering problem you're facing right now."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {services.map((s) => (
              <article
                key={s.title}
                className="surface-card p-7 transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-accent">
                  ◆
                </div>
                <h3 className="mt-5 text-base font-semibold">{s.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{s.body}</p>
              </article>
            ))}
          </div>
        </Section>

        {/* Tech */}
        <Section className="py-20">
          <SectionHeading
            title="Core Technologies"
            subtitle="We leverage a modern stack of leading technologies to build robust and scalable solutions for our clients."
          />
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border bg-surface/60 px-5 py-2 text-sm text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        </Section>

        {/* Testimonial */}
        <Section className="py-20">
          <SectionHeading title="What our clients say" />
          <figure className="surface-card mx-auto mt-12 max-w-2xl p-10">
            <blockquote className="text-base italic">
              &ldquo;Devaura handled the infrastructure side of several of our
              products end to end. Deployments that used to be a source of stress
              became fully automated, and the systems stayed up. If you&apos;re
              building software in Tunisia and you need a DevOps partner who
              actually delivers, these are the people.&rdquo;
            </blockquote>
            <figcaption className="mt-8 border-t border-border pt-6">
              <div className="text-sm font-semibold text-accent">Aymen Ellouze</div>
              <div className="text-xs text-muted-foreground">
                Serial entrepreneur, software products — Tunisia
              </div>
            </figcaption>
          </figure>
        </Section>

        {/* CTA */}
        <Section className="pb-28">
          <div className="cta-panel surface-card px-8 py-16 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Ready to build infrastructure
              <br className="hidden sm:block" /> that doesn&apos;t break?
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm text-muted-foreground">
              Book a free 30-minute audit. We review your current setup and tell
              you exactly what&apos;s at risk: no pitch, just findings.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
              <Link to="/contact" className={buttonClass("primary")}>
                Book a free audit →
              </Link>
              <Link to="/contact" className={buttonClass("ghost")}>
                Or send us a message
              </Link>
            </div>
          </div>
        </Section>
      </main>

      <SiteFooter />
    </div>
  );
}
