import Link from "next/link";
import { ArrowRight, Calendar, Phone } from "lucide-react";
import { SALON } from "@/lib/data";

export default function CTA() {
  return (
    <section className="bg-background-alt border-y border-border">
      <div className="container-max py-20 md:py-28 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="h-px w-8 bg-primary" />
          <span className="text-xs tracking-[0.3em] uppercase text-primary font-medium">
            Réservation 24/7
          </span>
          <span className="h-px w-8 bg-primary" />
        </div>

        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6 max-w-3xl mx-auto leading-[1.1]">
          Offrez-vous une parenthèse beauté
        </h2>

        <p className="text-foreground-muted text-lg max-w-xl mx-auto leading-relaxed mb-10">
          Prenez rendez-vous en ligne en quelques secondes ou par téléphone.
          Nous vous accueillons 7 jours sur 7 de 10h à 19h.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/reservation"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 text-sm uppercase tracking-widest hover:bg-primary-dark transition-colors"
          >
            <Calendar size={16} />
            Réserver maintenant
            <ArrowRight size={16} />
          </Link>
          <a
            href={`tel:${SALON.phone1Tel}`}
            className="inline-flex items-center gap-2 bg-white border border-border text-foreground px-8 py-4 text-sm uppercase tracking-widest hover:border-primary hover:text-primary transition-colors"
          >
            <Phone size={14} />
            {SALON.phone1}
          </a>
        </div>
      </div>
    </section>
  );
}
