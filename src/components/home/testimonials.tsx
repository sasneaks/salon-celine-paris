"use client";

import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "@/components/reveal";
import { TESTIMONIALS } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const total = TESTIMONIALS.length;

  return (
    <section className="section-padding bg-background-alt">
      <div className="container-max">
        {/* Header */}
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-8 bg-primary" />
            <span className="text-xs tracking-[0.3em] uppercase text-primary font-medium">
              Témoignages
            </span>
            <span className="h-px w-8 bg-primary" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl mb-5">
            Ce que disent nos clientes
          </h2>
          <p className="text-foreground-muted">
            Plus de 250 avis 5 étoiles sur Google.
          </p>
        </Reveal>

        {/* Featured */}
        <Reveal delay={100} className="max-w-3xl mx-auto">
          <div className="bg-background p-10 md:p-14 lg:p-16 relative">
            <Quote
              className="absolute top-8 left-8 text-primary/15"
              size={56}
              strokeWidth={1}
            />

            <div className="relative">
              <div className="flex items-center gap-1 mb-6">
                {[...Array(TESTIMONIALS[active].rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-primary text-primary"
                  />
                ))}
              </div>

              <blockquote className="text-xl md:text-2xl leading-relaxed font-display mb-8">
                "{TESTIMONIALS[active].text}"
              </blockquote>

              <div className="flex items-center gap-4 pt-6 border-t border-border">
                <div className="w-12 h-12 rounded-full bg-primary/15 text-primary flex items-center justify-center font-display text-lg">
                  {TESTIMONIALS[active].name.charAt(0)}
                </div>
                <div>
                  <div className="font-medium">{TESTIMONIALS[active].name}</div>
                  <div className="text-xs text-foreground-muted mt-0.5">
                    {TESTIMONIALS[active].service} · {TESTIMONIALS[active].date}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={() => setActive((i) => (i - 1 + total) % total)}
              className="w-11 h-11 border border-border bg-background hover:border-primary hover:text-primary transition-colors flex items-center justify-center"
              aria-label="Précédent"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-1.5">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === active
                      ? "w-8 bg-primary"
                      : "w-1.5 bg-foreground-muted/30 hover:bg-foreground-muted/60"
                  )}
                  aria-label={`Avis ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => setActive((i) => (i + 1) % total)}
              className="w-11 h-11 border border-border bg-background hover:border-primary hover:text-primary transition-colors flex items-center justify-center"
              aria-label="Suivant"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
