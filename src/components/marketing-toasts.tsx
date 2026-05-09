"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

type Toast = { text: string; cta: string };

const TOASTS: Toast[] = [
  { text: "Réservez en 30 secondes.", cta: "C'est par ici" },
  { text: "Deux clics et c'est plié.", cta: "Essayez" },
  { text: "Café offert à votre arrivée.", cta: "On vous attend" },
  { text: "Première visite ? Diagnostic offert.", cta: "En profiter" },
  { text: "Ouvert maintenant. Et jusqu'à 19h.", cta: "Réserver" },
  {
    text: "Vos cheveux méritent mieux qu'un mardi gris.",
    cta: "Prouvez-leur",
  },
  { text: "4,9/5 sur Google. Comme par hasard.", cta: "Tester" },
  { text: "Un créneau ce soir ? On regarde ?", cta: "Voir" },
];

const STORAGE_KEY = "celine_toasts_dismissed";

export default function MarketingToasts() {
  const [index, setIndex] = useState(0);
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [topOffset, setTopOffset] = useState(118);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const wasDismissed =
      window.sessionStorage.getItem(STORAGE_KEY) === "1";
    if (wasDismissed) {
      setDismissed(true);
      return;
    }
    const initialDelay = setTimeout(() => setShow(true), 9000);
    return () => clearTimeout(initialDelay);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const update = () => {
      const header = document.querySelector("header");
      if (header) {
        const rect = header.getBoundingClientRect();
        setTopOffset(rect.bottom + 12);
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!show || dismissed) return;
    const cycle = () => {
      setShow(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % TOASTS.length);
        setShow(true);
      }, 600);
    };
    const id = setInterval(cycle, 7500);
    return () => clearInterval(id);
  }, [show, dismissed]);

  const dismiss = () => {
    setDismissed(true);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    }
  };

  if (dismissed) return null;

  const t = TOASTS[index];

  return (
    <div
      className={`hidden lg:block fixed z-40 right-6 lg:right-[max(1.5rem,calc((100vw-1400px)/2+3rem))] max-w-[280px] transition-all duration-500 ${
        show
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-3 pointer-events-none"
      }`}
      style={{ top: `${topOffset}px` }}
      aria-live="polite"
    >
      <Link
        href="/reservation"
        className="group block bg-white border border-border shadow-xl pl-5 pr-9 py-4 hover:border-primary hover:shadow-2xl transition-all relative"
      >
        {/* Tail pointing up to RÉSERVER button */}
        <span className="absolute -top-1.5 right-8 w-3 h-3 bg-white border-l border-t border-border rotate-45" />

        <div className="border-l-2 border-primary pl-3">
          <div className="text-sm font-medium leading-snug">{t.text}</div>
          <div className="text-[10px] tracking-[0.2em] uppercase text-primary mt-1.5 inline-flex items-center gap-1">
            {t.cta}
            <span className="group-hover:translate-x-0.5 transition-transform">
              →
            </span>
          </div>
        </div>

        {/* Dismiss */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            dismiss();
          }}
          aria-label="Masquer"
          className="absolute top-2 right-2 w-6 h-6 rounded-full hover:bg-background-alt flex items-center justify-center text-foreground-muted/60 hover:text-foreground transition-colors"
        >
          <X size={12} />
        </button>
      </Link>
    </div>
  );
}
