"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import Reveal from "@/components/reveal";
import { FAQ } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section-padding">
      <div className="container-max max-w-4xl">
        <Reveal className="text-center mb-16">
          <span className="eyebrow">
            <span>FAQ</span>
          </span>
          <h2 className="font-display text-4xl md:text-6xl mt-6 mb-6">
            Vos questions, <span className="font-script text-primary">nos réponses</span>
          </h2>
          <p className="text-foreground-muted text-lg">
            Tout ce qu'il faut savoir avant votre première visite.
          </p>
        </Reveal>

        <div className="space-y-3">
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={i} delay={i * 50}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className={cn(
                    "w-full text-left bg-background-alt border border-transparent hover:border-primary/40 transition-all p-6 md:p-7 group",
                    isOpen && "border-primary/40 bg-background"
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className={cn(
                      "font-display text-lg md:text-xl pr-4 transition-colors",
                      isOpen && "text-primary"
                    )}>
                      {item.q}
                    </h3>
                    <span
                      className={cn(
                        "w-9 h-9 rounded-full border border-border flex items-center justify-center shrink-0 transition-all",
                        isOpen && "bg-primary text-white border-primary rotate-180"
                      )}
                    >
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </div>
                  <div
                    className={cn(
                      "grid transition-all duration-500 ease-out",
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 mt-4"
                        : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="text-foreground-muted leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
