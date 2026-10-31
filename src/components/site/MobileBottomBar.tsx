import { useApp } from "@/lib/app-context";
import { MessageSquare, Calendar, Sparkles } from "lucide-react";

export function MobileBottomBar({ onOpenConsultModal }: { onOpenConsultModal: () => void }) {
  const { lang } = useApp();

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-border/80 bg-surface/95 backdrop-blur-xl p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_rgba(0,0,0,0.3)] animate-[fade-up_0.2s_ease-out]">
      <div className="grid grid-cols-2 gap-2 max-w-md mx-auto">
        <a
          href="https://wa.me/201062437507?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D8%AF%D9%8A%D9%81%20%D8%A3%D9%88%D8%B1%D8%A7%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D8%B3%D8%AA%D8%B4%D8%A7%D8%B1%D8%A9%20%D8%A8%D8%B1%D9%85%D8%AC%D9%8A%D8%A9%20%D8%A8%D8%AE%D8%B5%D9%88%D8%B5%20%D9%85%D8%B4%D8%B1%D9%88%D8%B9%D9%8A"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 py-2.5 px-2 text-xs font-bold text-emerald-400 active:scale-95 transition-all shadow-sm whitespace-nowrap"
        >
          <MessageSquare className="h-4 w-4 shrink-0" />
          <span>{lang === "ar" ? "واتساب مباشر" : "WhatsApp Chat"}</span>
        </a>

        <button
          type="button"
          onClick={onOpenConsultModal}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-primary py-2.5 px-2 text-xs font-bold text-primary-foreground shadow-md shadow-primary/25 active:scale-95 transition-all whitespace-nowrap"
        >
          <Sparkles className="h-4 w-4 shrink-0" />
          <span>{lang === "ar" ? "استشارة مجانية" : "Free Discovery"}</span>
        </button>
      </div>
    </div>
  );
}

