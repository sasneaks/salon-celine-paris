import Link from "next/link";
import { Calendar, Phone, Check, Clock, ArrowRight } from "lucide-react";
import ImagePlaceholder from "@/components/image-placeholder";
import Reveal from "@/components/reveal";
import PageHero from "@/components/page-hero";
import type { ServiceCategory } from "@/lib/data";
import { SALON } from "@/lib/data";

export default function ServiceDetail({ service }: { service: ServiceCategory }) {
  return (
    <>
      <PageHero
        eyebrow={service.subtitle}
        title={service.title}
        subtitle={service.description}
        breadcrumbs={[
          { label: "Accueil", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      {/* Intro with image */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-[4/5]">
                <ImagePlaceholder
                  ratio="auto"
                  src={
                    service.slug === "coiffure"
                      ? "/photos/coiffure-hero.jpg"
                      : service.slug === "esthetique"
                      ? "/photos/esthetique-hero.jpg"
                      : undefined
                  }
                  alt={`${service.title} — Salon Céline`}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-full"
                  index={service.slug === "coiffure" ? 0 : service.slug === "esthetique" ? 2 : 4}
                />
                <div className="absolute -inset-4 border border-primary/30 -z-10 -rotate-1" />
              </div>
            </Reveal>
            <Reveal delay={150} className="lg:col-span-6">
              <span className="eyebrow eyebrow-left mb-6">
                <span>Notre approche</span>
              </span>
              <h2 className="font-display text-4xl md:text-5xl mb-6">
                Un savoir-faire <span className="font-script text-primary">authentique</span>
              </h2>
              <p className="text-lg text-foreground-muted leading-relaxed mb-8">
                {service.longDescription}
              </p>
              <ul className="space-y-3 mb-8 border-l-2 border-primary/30 pl-5">
                {service.highlights.map((h) => (
                  <li key={h} className="text-foreground">
                    {h}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link href="/reservation" className="btn-gold">
                  <Calendar size={16} />
                  <span>Réserver</span>
                </Link>
                <a href={`tel:${SALON.phone1Tel}`} className="btn-secondary">
                  <Phone size={14} />
                  <span>Nous appeler</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pricing groups */}
      <section className="section-padding bg-background-alt">
        <div className="container-max">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow">
              <span>Prestations & tarifs</span>
            </span>
            <h2 className="font-display text-4xl md:text-5xl mt-6 mb-4">
              Notre carte
            </h2>
            <p className="text-foreground-muted">
              Des tarifs transparents, sans surprise. Devis gratuit pour toute prestation sur mesure.
            </p>
          </Reveal>

          <div className="space-y-12">
            {service.groups.map((group, gi) => (
              <Reveal key={group.name} delay={gi * 80}>
                <div className="grid md:grid-cols-12 gap-8 md:gap-12">
                  <div className="md:col-span-3">
                    <div className="sticky top-32">
                      <span className="text-[10px] tracking-[0.3em] uppercase text-primary">
                        0{gi + 1}
                      </span>
                      <h3 className="font-display text-2xl md:text-3xl mt-2">
                        {group.name}
                      </h3>
                    </div>
                  </div>
                  <div className="md:col-span-9 space-y-2">
                    {group.items.map((item) => (
                      <div
                        key={item.name}
                        className="bg-background border border-border hover:border-primary/40 transition-colors p-5 md:p-6 group"
                      >
                        <div className="flex flex-wrap items-baseline gap-3 justify-between mb-1">
                          <h4 className="font-display text-lg md:text-xl">
                            {item.name}
                          </h4>
                          <div className="flex items-center gap-3">
                            {item.duration && (
                              <span className="text-xs text-foreground-muted flex items-center gap-1">
                                <Clock size={12} />
                                {item.duration}
                              </span>
                            )}
                            <span className="font-medium text-primary">
                              {item.price}
                            </span>
                          </div>
                        </div>
                        {item.description && (
                          <p className="text-sm text-foreground-muted leading-relaxed">
                            {item.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-max">
          <div className="bg-background-alt border border-border p-10 md:p-16 lg:p-20 text-center">
            <h2 className="font-display text-4xl md:text-6xl mb-6">
              Envie de vous offrir un <span className="text-primary">{service.title.toLowerCase()}</span> ?
            </h2>
            <p className="text-foreground-muted text-lg mb-10 max-w-xl mx-auto">
              Réservez en ligne en quelques clics ou via notre chatbot, disponible 24h/24.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="/reservation"
                className="inline-flex items-center gap-2 bg-primary text-white px-7 py-4 text-sm uppercase tracking-widest hover:bg-primary-dark transition-colors"
              >
                <Calendar size={16} />
                Prendre rendez-vous
                <ArrowRight size={14} />
              </Link>
              <a
                href={`tel:${SALON.phone1Tel}`}
                className="inline-flex items-center gap-2 bg-white border border-border px-7 py-4 text-sm uppercase tracking-widest hover:border-primary hover:text-primary transition-colors"
              >
                <Phone size={14} />
                {SALON.phone1}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
