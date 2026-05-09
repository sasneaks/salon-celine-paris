"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const STORAGE_KEY = "celine_cookies_consent";

type Consent = "accepted" | "refused";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const choice = window.localStorage.getItem(STORAGE_KEY);
    if (!choice) {
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const decide = (choice: Consent) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, choice);
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-auto md:max-w-md z-[55] chat-bubble-in">
      <div className="bg-white border border-border shadow-2xl">
        {/* Top accent */}
        <div className="absolute top-0 inset-x-0 h-0.5 bg-primary" />

        <div className="p-5 md:p-6">
          <div className="flex items-start gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-display text-lg mb-2">
                On utilise des cookies
              </h3>
              <p className="text-sm text-foreground-muted leading-relaxed">
                Nous utilisons des cookies pour améliorer votre expérience et
                analyser l'utilisation du site. Aucune donnée personnelle n'est
                vendue.{" "}
                <Link
                  href="/confidentialite"
                  className="text-primary hover:underline"
                >
                  En savoir plus
                </Link>
                .
              </p>
            </div>
            <button
              onClick={() => decide("refused")}
              aria-label="Refuser"
              className="w-8 h-8 rounded-full hover:bg-background-alt flex items-center justify-center text-foreground-muted hover:text-foreground transition-colors shrink-0"
            >
              <X size={16} />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 mt-5">
            <button
              onClick={() => decide("accepted")}
              className="flex-1 bg-primary text-white px-5 py-2.5 text-xs uppercase tracking-widest hover:bg-primary-dark transition-colors"
            >
              Accepter
            </button>
            <button
              onClick={() => decide("refused")}
              className="flex-1 bg-white border border-border px-5 py-2.5 text-xs uppercase tracking-widest hover:border-primary hover:text-primary transition-colors"
            >
              Refuser
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
