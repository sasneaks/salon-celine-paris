"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X, Calendar, Phone } from "lucide-react";
import { SALON } from "@/lib/data";

const STORAGE_KEY = "celine_welcome_seen";

export default function WelcomePopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = window.sessionStorage.getItem(STORAGE_KEY);
    if (!seen) {
      const timer = setTimeout(() => setOpen(true), 2200);
      return () => clearTimeout(timer);
    }
  }, []);

  const close = () => {
    setOpen(false);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center px-4 py-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
        onClick={close}
      />

      {/* Card */}
      <div className="relative bg-white max-w-md w-full shadow-2xl border border-border overflow-hidden chat-bubble-in">
        {/* Top accent */}
        <div className="absolute top-0 inset-x-0 h-1 bg-primary" />

        {/* Close */}
        <button
          onClick={close}
          aria-label="Fermer"
          className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-background-alt flex items-center justify-center transition-colors text-foreground-muted hover:text-foreground"
        >
          <X size={18} />
        </button>

        <div className="p-8 md:p-10">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-primary" />
            <span className="text-[10px] tracking-[0.3em] uppercase text-primary font-medium">
              Bienvenue
            </span>
          </div>

          <h2
            id="welcome-title"
            className="font-display text-3xl md:text-4xl mb-4 leading-[1.1]"
          >
            Bienvenue au Salon Céline
          </h2>

          <p className="text-foreground-muted leading-relaxed mb-6">
            Coiffure, esthétique et onglerie au cœur de Bagnolet. Pour fêter
            votre première visite, profitez d'un{" "}
            <span className="text-foreground font-medium">
              diagnostic personnalisé offert
            </span>{" "}
            à votre prochain rendez-vous.
          </p>

          {/* Promo box */}
          <div className="bg-background-alt border-l-2 border-primary p-4 mb-7">
            <div className="text-[10px] tracking-[0.3em] uppercase text-primary mb-1.5">
              Offre découverte
            </div>
            <div className="text-sm">
              Diagnostic capillaire ou peau offert lors de votre première visite.
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/reservation"
              onClick={close}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-3.5 text-sm uppercase tracking-widest hover:bg-primary-dark transition-colors"
            >
              <Calendar size={14} />
              Réserver
            </Link>
            <a
              href={`tel:${SALON.phone1Tel}`}
              onClick={close}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-white border border-border px-6 py-3.5 text-sm uppercase tracking-widest hover:border-primary hover:text-primary transition-colors"
            >
              <Phone size={13} />
              Appeler
            </a>
          </div>

          <button
            onClick={close}
            className="block mx-auto mt-5 text-xs text-foreground-muted hover:text-foreground transition-colors underline underline-offset-4"
          >
            Plus tard, merci
          </button>
        </div>
      </div>
    </div>
  );
}
