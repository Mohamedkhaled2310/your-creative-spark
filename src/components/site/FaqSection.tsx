import { useState } from "react";
import { useApp } from "@/lib/app-context";
import { Reveal } from "./Reveal";
import { ChevronDown, HelpCircle } from "lucide-react";

export function FaqSection({ className = "" }: { className?: string }) {
  const { t, lang } = useApp();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const faqData = t.faq || {
    eyebrow: "الأسئلة الشائعة",
    title: "كل ما تحتاج معرفته قبل البدء معنا",
    subtitle: "إجابات شفافة ومباشرة على أكثر الاستفسارات شيوعاً حول التطوير، الملكية، والدعم.",
    items: [],
  };

  // Structured Data JSON-LD for Google Search SEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section className={`relative ${className}`} id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold text-muted-foreground backdrop-blur shadow-sm">
            <HelpCircle className="h-3.5 w-3.5 text-accent" />
            <span>{faqData.eyebrow}</span>
          </span>
        </Reveal>

        <Reveal delay={60}>
          <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl lg:text-[2.5rem] text-foreground">
            {faqData.title}
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base leading-relaxed">
            {faqData.subtitle}
          </p>
        </Reveal>
      </div>

      <div className="mx-auto mt-10 max-w-3xl space-y-3">
        {faqData.items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <Reveal key={idx} delay={150 + idx * 40}>
              <div
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-primary/50 bg-surface/90 shadow-xl ring-1 ring-primary/20"
                    : "border-border/80 bg-surface/50 hover:border-primary/30 hover:bg-surface-2/60"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="flex w-full items-center justify-between p-5 text-start font-bold text-foreground text-sm sm:text-base transition-colors"
                >
                  <span className="pe-4 leading-snug">{item.q}</span>
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface-2 transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-primary/10 text-accent border-primary/30" : "text-muted-foreground"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {isOpen ? (
                  <div className="border-t border-border/60 px-5 pb-5 pt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed animate-[fade-up_0.2s_ease-out]">
                    <p>{item.a}</p>
                  </div>
                ) : null}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
