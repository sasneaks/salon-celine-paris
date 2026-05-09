import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ImagePlaceholder from "@/components/image-placeholder";
import Reveal from "@/components/reveal";
import { SERVICES } from "@/lib/data";

export default function ServicesOverview() {
  return (
    <section className="section-padding bg-background">
      <div className="container-max">
        {/* Header */}
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-8 bg-primary" />
            <span className="text-xs tracking-[0.3em] uppercase text-primary font-medium">
              Nos services
            </span>
            <span className="h-px w-8 bg-primary" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl mb-5">
            Une expertise complète
          </h2>
          <p className="text-foreground-muted leading-relaxed">
            Coiffure et esthétique au cœur de Bagnolet. Onglerie à venir prochainement.
          </p>
        </Reveal>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.slug} delay={idx * 100}>
              <Link
                href={`/services/${service.slug}`}
                className="group block bg-background border border-border hover:border-primary transition-all duration-500 h-full relative"
              >
                {/* Coming soon badge */}
                {service.comingSoon && (
                  <span className="absolute top-4 left-4 z-10 bg-foreground text-background text-[10px] tracking-[0.25em] uppercase px-3 py-1.5 font-medium">
                    Bientôt
                  </span>
                )}

                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <ImagePlaceholder
                    ratio="auto"
                    src={
                      service.slug === "coiffure"
                        ? "/photos/service-coiffure.jpg"
                        : service.slug === "esthetique"
                        ? "/photos/service-esthetique.jpg"
                        : undefined
                    }
                    alt={`${service.title} — Salon Céline`}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={`absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105 ${
                      service.comingSoon ? "opacity-70" : ""
                    }`}
                    index={idx}
                  />
                </div>

                {/* Content */}
                <div className="p-7 md:p-8">
                  <div className="text-xs tracking-[0.25em] uppercase text-primary mb-3">
                    {service.subtitle}
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl mb-4">
                    {service.title}
                  </h3>
                  <p className="text-foreground-muted leading-relaxed mb-6 text-sm">
                    {service.description}
                  </p>

                  {/* Sub-categories — only when active */}
                  {!service.comingSoon && (
                    <ul className="space-y-1.5 mb-8">
                      {service.groups.slice(0, 4).map((g) => (
                        <li
                          key={g.name}
                          className="text-sm text-foreground-muted before:content-['—'] before:text-primary before:mr-3 before:inline-block"
                        >
                          {g.name}
                        </li>
                      ))}
                    </ul>
                  )}

                  <span className="inline-flex items-center gap-2 text-sm font-medium tracking-wider uppercase border-b border-foreground pb-1 group-hover:gap-3 group-hover:border-primary group-hover:text-primary transition-all duration-300">
                    {service.comingSoon ? "En savoir plus" : "Découvrir"}
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <Reveal className="text-center mt-14">
          <Link href="/tarifs" className="btn-secondary">
            <span>Voir tous les tarifs</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
