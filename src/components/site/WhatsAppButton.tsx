import { useState } from "react";
import { useApp } from "@/lib/app-context";

// Business WhatsApp Number (+20 106 243 7507)
export const WHATSAPP_PHONE = "201062437507";

export function WhatsAppButton() {
  const { lang, dir } = useApp();
  const [isHovered, setIsHovered] = useState(false);

  const defaultMessage =
    lang === "ar"
      ? "مرحباً ديف أورا تيك، أود الاستفسار بخصوص مشروع برمجيات جديد."
      : "Hello DevAura Tech, I would like to inquire about a new software project.";

  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <aside
      aria-label={lang === "ar" ? "زر التواصل عبر واتساب" : "WhatsApp Chat"}
      className={`fixed bottom-6 z-50 flex items-center gap-3 transition-all duration-300 ${
        dir === "rtl" ? "left-6 flex-row-reverse" : "right-6 flex-row"
      }`}
    >
      {/* Interactive Tooltip Badge */}
      <div
        className={`pointer-events-none hidden select-none items-center gap-2 rounded-2xl border border-emerald-500/20 bg-background/90 px-3.5 py-2 text-xs font-semibold text-foreground shadow-xl backdrop-blur-md transition-all duration-300 sm:flex ${
          isHovered
            ? "translate-x-0 opacity-100 scale-100"
            : dir === "rtl"
            ? "-translate-x-2 opacity-0 scale-95"
            : "translate-x-2 opacity-0 scale-95"
        }`}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        <span>
          {lang === "ar" ? "تواصل مباشرة عبر واتساب" : "Chat with us on WhatsApp"}
        </span>
      </div>

      {/* Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label={lang === "ar" ? "تواصل عبر واتساب" : "Contact via WhatsApp"}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgb(37,211,102,0.4)] transition-all duration-300 hover:scale-110 hover:bg-[#20bd5a] hover:shadow-[0_12px_40px_rgb(37,211,102,0.6)] active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
      >
        {/* Subtle Radar Waves */}
        <span className="absolute -inset-1 -z-10 animate-ping rounded-full bg-[#25D366]/40 opacity-75 duration-1000" />
        <span className="absolute -inset-2 -z-20 animate-pulse rounded-full bg-[#25D366]/20" />

        {/* WhatsApp Official SVG Icon */}
        <svg
          className="h-7 w-7 fill-current transition-transform duration-300 group-hover:scale-105"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.1-.477-.15-.678.15-.2.301-.778.978-.954 1.179-.176.2-.351.226-.652.075s-1.274-.47-2.427-1.498c-.897-.799-1.503-1.786-1.68-2.086-.175-.301-.019-.464.132-.614.136-.135.301-.351.451-.527.151-.176.201-.301.302-.502.1-.2.05-.376-.025-.526-.075-.15-.678-1.633-.929-2.237-.245-.588-.493-.508-.678-.518l-.578-.01c-.201 0-.527.075-.803.376s-1.054 1.03-1.054 2.512c0 1.482 1.079 2.912 1.23 3.113.15.2 2.122 3.24 5.141 4.544.718.31 1.279.496 1.716.635.721.23 1.377.197 1.896.12.578-.087 1.78-.727 2.03-1.43.251-.703.251-1.305.176-1.43-.075-.126-.276-.201-.577-.352z" />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12.004 2C6.48 2 2 6.478 2 12c0 1.944.556 3.76 1.52 5.303L2 22l4.832-1.493C8.324 21.397 10.103 22 12.004 22c5.523 0 10.004-4.478 10.004-10S17.527 2 12.004 2zm0 18.175c-1.666 0-3.218-.499-4.521-1.356l-.324-.213-3.167.978.995-3.085-.23-.339A8.141 8.141 0 013.829 12c0-4.507 3.667-8.175 8.175-8.175 4.508 0 8.176 3.668 8.176 8.175 0 4.507-3.668 8.175-8.176 8.175z"
          />
        </svg>
      </a>
    </aside>
  );
}
