import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { SALON } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative bg-background">
      {/* Mobile layout (default) — photo banner + compact content stacked */}
      <div className="lg:hidden">
        {/* Photo banner */}
        <div className="relative w-full aspect-[4/5] sm:aspect-[3/2]">
          <Image
            src="/photos/hero.jpg"
            alt="Intérieur du Salon Céline à Bagnolet"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent" />
          {/* Floating tag in image */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <span className="bg-background/90 backdrop-blur px-3 py-1.5 text-[10px] tracking-[0.25em] uppercase text-primary font-medium">
              Bagnolet · 93170
            </span>
            <span className="bg-foreground/80 backdrop-blur text-background px-3 py-1.5 text-[10px] tracking-[0.25em] uppercase">
              Ouvert 7j/7
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="px-5 py-9">
          {/* Title */}
          <h1 className="font-display text-[2.4rem] leading-[1.05] mb-4 tracking-tight">
            L'art de prendre
            <br />
            soin de vous.
          </h1>

          {/* Subtitle */}
          <p className="text-[15px] text-foreground-muted leading-relaxed mb-7 max-w-md">
            Coiffure, esthétique et onglerie réunies au cœur de Bagnolet.
            Une équipe à votre service, 7 jours sur 7.
          </p>

          {/* CTAs */}
          <div className="flex flex-col gap-3 mb-8">
            <Link
              href="/reservation"
              className="flex items-center justify-center gap-2 bg-primary text-white px-6 py-3.5 text-[13px] uppercase tracking-[0.18em] font-medium hover:bg-primary-dark transition-colors"
            >
              <span>Prendre rendez-vous</span>
              <ArrowRight size={15} />
            </Link>
            <a
              href={`tel:${SALON.phone1Tel}`}
              className="flex items-center justify-center gap-2 bg-white border border-border text-foreground px-6 py-3.5 text-[13px] uppercase tracking-[0.18em] font-medium hover:border-primary hover:text-primary transition-colors"
            >
              <Phone size={13} />
              <span>{SALON.phone1}</span>
            </a>
          </div>

          {/* Quick info — compact 3-col */}
          <div className="grid grid-cols-3 divide-x divide-border border-y border-border">
            <div className="py-4 px-2 text-center">
              <div className="text-[9px] tracking-[0.2em] uppercase text-primary mb-1">
                Note
              </div>
              <div className="font-display text-lg leading-none">4,9 / 5</div>
              <div className="text-[10px] text-foreground-muted mt-1">
                250 avis
              </div>
            </div>
            <div className="py-4 px-2 text-center">
              <div className="text-[9px] tracking-[0.2em] uppercase text-primary mb-1">
                Horaires
              </div>
              <div className="font-display text-lg leading-none">7j / 7</div>
              <div className="text-[10px] text-foreground-muted mt-1">
                10h — 19h
              </div>
            </div>
            <div className="py-4 px-2 text-center">
              <div className="text-[9px] tracking-[0.2em] uppercase text-primary mb-1">
                Métro
              </div>
              <div className="font-display text-lg leading-none">M° 9</div>
              <div className="text-[10px] text-foreground-muted mt-1">
                Robespierre
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop layout (lg+) — split 50/50 */}
      <div className="hidden lg:grid lg:grid-cols-2 min-h-[calc(100vh-100px)]">
        {/* Left — content */}
        <div className="relative flex items-center px-10 lg:px-16 xl:px-24 py-16 lg:py-0">
          <div className="max-w-xl w-full">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-8">
              <span className="h-px w-10 bg-primary" />
              <span className="text-xs tracking-[0.3em] uppercase text-primary font-medium">
                Salon de beauté · Bagnolet
              </span>
            </div>

            {/* Title */}
            <h1 className="font-display text-6xl lg:text-7xl leading-[1.05] mb-6">
              L'art de prendre
              <br />
              soin de vous.
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-foreground-muted leading-relaxed mb-10 max-w-md">
              Coiffure, esthétique et onglerie réunis dans un seul lieu.
              Une équipe passionnée à votre service, 7 jours sur 7,
              au cœur de Bagnolet.
            </p>

            {/* CTA */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <Link
                href="/reservation"
                className="inline-flex items-center gap-3 bg-primary text-white px-8 py-4 hover:bg-primary-dark transition-colors duration-300 group"
              >
                <span className="text-sm tracking-widest uppercase font-medium">
                  Prendre rendez-vous
                </span>
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <a
                href={`tel:${SALON.phone1Tel}`}
                className="px-2 py-4 text-sm tracking-widest uppercase font-medium link-underline"
              >
                {SALON.phone1}
              </a>
            </div>

            {/* Quick info */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div>
                <div className="text-xs tracking-[0.25em] uppercase text-primary mb-2">
                  Avis Google
                </div>
                <div className="font-display text-2xl">4,9 / 5</div>
                <div className="text-xs text-foreground-muted mt-0.5">
                  250+ clientes
                </div>
              </div>
              <div>
                <div className="text-xs tracking-[0.25em] uppercase text-primary mb-2">
                  Horaires
                </div>
                <div className="font-display text-2xl">7j / 7</div>
                <div className="text-xs text-foreground-muted mt-0.5">
                  10h — 19h
                </div>
              </div>
              <div>
                <div className="text-xs tracking-[0.25em] uppercase text-primary mb-2">
                  Adresse
                </div>
                <div className="font-display text-2xl">Bagnolet</div>
                <div className="text-xs text-foreground-muted mt-0.5">
                  M° Robespierre
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right — image */}
        <div className="relative">
          <Image
            src="/photos/hero.jpg"
            alt="Intérieur du Salon Céline à Bagnolet"
            fill
            priority
            sizes="50vw"
            className="object-cover"
          />
          {/* Floating note */}
          <div className="absolute bottom-10 left-10 right-10 bg-background/95 backdrop-blur-sm border border-border p-6">
            <div className="text-xs tracking-[0.3em] uppercase text-primary mb-3">
              Nouvelle adresse beauté
            </div>
            <div className="font-display text-xl leading-tight mb-2">
              155 rue Robespierre, Bagnolet
            </div>
            <div className="text-sm text-foreground-muted">
              Réservez votre première visite — diagnostic personnalisé offert.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
