import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import ImagePlaceholder from "@/components/image-placeholder";
import PageHero from "@/components/page-hero";
import Reveal from "@/components/reveal";
import type { ServiceCategory } from "@/lib/data";
import { SALON } from "@/lib/data";

export default function ServiceComingSoon({
  service,
}: {
  service: ServiceCategory;
}) {
  return (
    <>
      <PageHero
        eyebrow="Bientôt"
        title={`${service.title} — à venir`}
        subtitle={service.longDescription}
        breadcrumbs={[
          { label: "Accueil", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      <section className="section-padding">
        <div className="container-max">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-[4/5]">
                <ImagePlaceholder
                  ratio="auto"
                  className="w-full h-full opacity-80"
                  index={4}
                />
                <div className="absolute top-4 left-4 bg-foreground text-background text-[10px] tracking-[0.25em] uppercase px-3 py-1.5 font-medium">
                  Bientôt disponible
                </div>
              </div>
            </Reveal>

            <Reveal delay={150} className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-px w-8 bg-primary" />
                <span className="text-xs tracking-[0.3em] uppercase text-primary font-medium">
                  En préparation
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl mb-6">
                Notre pôle {service.title.toLowerCase()} ouvre prochainement
              </h2>
              <p className="text-foreground-muted leading-relaxed mb-5">
                Pendant que vous lisez ces lignes, nous finalisons l'aménagement
                d'un espace dédié et l'arrivée d'une prothésiste ongulaire passionnée.
              </p>
              <p className="text-foreground-muted leading-relaxed mb-10">
                Manucures, pédicures, poses semi-permanentes, gel, résine, nail art :
                la carte complète sera bientôt en ligne. Pour être prévenue dès l'ouverture,
                appelez-nous ou suivez-nous sur Instagram.
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <a
                  href={`tel:${SALON.phone1Tel}`}
                  className="btn-primary"
                >
                  <Phone size={14} />
                  <span>Être prévenue</span>
                </a>
                <Link href="/services" className="btn-secondary">
                  <span>Voir nos services</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              <div className="border-l-2 border-primary/40 pl-5 text-sm text-foreground-muted">
                <div className="text-[10px] tracking-[0.3em] uppercase text-primary mb-2">
                  En attendant
                </div>
                Profitez de nos prestations de coiffure et d'esthétique,
                déjà disponibles 7 jours sur 7 au 155 rue Robespierre.
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
