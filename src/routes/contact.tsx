import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { buttonClass } from "@/components/site/Button";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Devaura — Book a Free Infrastructure Audit" },
      {
        name: "description",
        content:
          "Talk to Devaura about your infrastructure. Book a free 30-minute DevOps audit or send us a message about your project.",
      },
      { property: "og:title", content: "Contact Devaura" },
      {
        property: "og:description",
        content: "Book a free 30-minute infrastructure audit with our DevOps team.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const fieldClass =
  "mt-2 w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/30";

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="hero-glow relative overflow-hidden px-6 pt-20 pb-24">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold sm:text-5xl">
              Let&apos;s Build
              <br />
              Together
            </h1>
            <p className="mt-5 max-w-md text-sm text-muted-foreground">
              Whether you have a question about our services or want to discuss a
              project, we&apos;re ready to help.
            </p>

            <div className="surface-card mt-10 p-7">
              <h2 className="text-lg font-semibold">Schedule a Free Consultation</h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Book a free 30-minute call with our DevOps experts to discuss your
                specific needs.
              </p>
              <a
                href="mailto:contact@devaura.pro?subject=Free%20consultation"
                className={buttonClass("outline", "mt-6 w-full")}
              >
                Schedule Now
              </a>
            </div>

            <div className="surface-card mt-5 p-7">
              <h2 className="text-lg font-semibold">Other Ways to Connect</h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Reach out to us directly or follow our journey on social media.
              </p>
              <a
                href="mailto:contact@devaura.pro"
                className="mt-4 inline-block text-sm text-accent hover:underline"
              >
                contact@devaura.pro
              </a>
            </div>
          </div>

          <div className="surface-card p-8">
            <h2 className="text-xl font-semibold">Send Us a Message</h2>

            {sent ? (
              <p className="mt-8 rounded-xl border border-border bg-success/10 p-6 text-sm">
                Thanks — your message is ready to send. Reach us at
                contact@devaura.pro and we&apos;ll reply within one business day.
              </p>
            ) : (
              <form
                className="mt-6 space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block text-sm">
                    Your Name
                    <input
                      required
                      className={fieldClass}
                      placeholder="Enter your full name"
                    />
                  </label>
                  <label className="block text-sm">
                    Company
                    <input className={fieldClass} placeholder="Enter your company name" />
                  </label>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block text-sm">
                    Work Email
                    <input
                      required
                      type="email"
                      className={fieldClass}
                      placeholder="Enter your work email"
                    />
                  </label>
                  <label className="block text-sm">
                    Inquiry Type
                    <select className={fieldClass} defaultValue="General Inquiry">
                      <option>General Inquiry</option>
                      <option>Infrastructure Audit</option>
                      <option>Cloud Migration</option>
                      <option>Reliability / SRE</option>
                    </select>
                  </label>
                </div>

                <label className="block text-sm">
                  Message
                  <textarea
                    required
                    rows={5}
                    className={fieldClass}
                    placeholder="How can we help?"
                  />
                </label>

                <button type="submit" className={buttonClass("primary", "w-full")}>
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
