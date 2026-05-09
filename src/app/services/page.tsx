import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import ImagePlaceholder from "@/components/image-placeholder";
import Reveal from "@/components/reveal";
import { SERVICES } from "@/lib/data";

export const metadata = {
  title: "Services · Coiffure, Esthétique, Onglerie",
  description:
    "Découvrez l'ensemble de nos prestations beauté à Bagnolet : coiffure, soins esthétiques, onglerie. Salon ouvert 7j/7.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Prestations"
        title="Nos services"
        subtitle="Trois disciplines complémentaires, une seule exigence : prendre soin de vous, des cheveux jusqu'au bout des ongles."
        breadcrumbs={[
          { label: "Accueil", href: "/" },
          { label: "Services" },
        ]}
      />

      <section className="section-padding">
        <div className="container-max space-y-24">
          {SERVICES.map((service, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <div key={service.slug} className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                <Reveal
                  className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}
                >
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
                      alt={service.title}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className={`w-full h-full ${service.comingSoon ? "opacity-80" : ""}`}
                      index={idx + 1}
                    />
                    {service.comingSoon && (
                      <div className="absolute top-4 left-4 bg-foreground text-background text-[10px] tracking-[0.25em] uppercase px-3 py-1.5">
                        Bientôt
                      </div>
                    )}
                  </div>
                </Reveal>
                <Reveal
                  delay={150}
                  className={`lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <span className="h-px w-8 bg-primary" />
                    <span className="text-xs tracking-[0.3em] uppercase text-primary font-medium">
                      0{idx + 1} · {service.subtitle}
                    </span>
                  </div>
                  <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6 flex flex-wrap items-baseline gap-3">
                    {service.title}
                    {service.comingSoon && (
                      <span className="text-[10px] tracking-[0.3em] uppercase text-foreground bg-background-alt px-3 py-1 border border-border">
                        À venir
                      </span>
                    )}
                  </h2>
                  <p className="text-lg text-foreground-muted leading-relaxed mb-6">
                    {service.description}
                  </p>
                  {!service.comingSoon && (
                    <ul className="space-y-1.5 mb-8 border-l border-primary/40 pl-5">
                      {service.groups.map((g) => (
                        <li key={g.name} className="text-sm">
                          {g.name}
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link
                    href={`/services/${service.slug}`}
                    className="btn-primary"
                  >
                    <span>
                      {service.comingSoon
                        ? "En savoir plus"
                        : `Découvrir ${service.title.toLowerCase()}`}
                    </span>
                    <ArrowUpRight size={16} />
                  </Link>
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
