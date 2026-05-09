import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import PageHero from "@/components/page-hero";
import Reveal from "@/components/reveal";
import { SERVICES, SALON } from "@/lib/data";

export const metadata = {
  title: "Tarifs · Coiffure, Esthétique, Onglerie",
  description:
    "Tous nos tarifs en toute transparence : coupes, couleurs, soins du visage, épilations, manucures et plus encore.",
};

export default function TarifsPage() {
  return (
    <>
      <PageHero
        eyebrow="Tarifs"
        title="Notre carte des prestations"
        subtitle="Des tarifs clairs, sans surprise. Devis gratuit pour toute prestation sur mesure ou événementielle."
        breadcrumbs={[
          { label: "Accueil", href: "/" },
          { label: "Tarifs" },
        ]}
      />

      {/* Sticky tab nav */}
      <section className="sticky top-[68px] z-20 bg-background/90 backdrop-blur border-b border-border">
        <div className="container-max py-4 flex flex-wrap gap-3 justify-center">
          {SERVICES.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className={`px-5 py-2 text-xs uppercase tracking-widest border transition-colors ${
                s.comingSoon
                  ? "border-border text-foreground-muted hover:border-primary"
                  : "border-border hover:border-primary hover:text-primary"
              }`}
            >
              {s.title}
              {s.comingSoon && (
                <span className="ml-2 text-[9px] text-primary">Bientôt</span>
              )}
            </a>
          ))}
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          {SERVICES.map((service, si) => (
            <div key={service.slug} id={service.slug} className="scroll-mt-32 mb-24 last:mb-0">
              <Reveal className="mb-12">
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-display text-7xl text-primary/20 leading-none">
                    0{si + 1}
                  </span>
                  <div>
                    <span className="text-[10px] tracking-[0.3em] uppercase text-primary">
                      {service.subtitle}
                    </span>
                    <h2 className="font-display text-4xl md:text-5xl mt-1 flex items-baseline flex-wrap gap-3">
                      {service.title}
                      {service.comingSoon && (
                        <span className="text-[10px] tracking-[0.3em] uppercase text-foreground bg-background-alt px-3 py-1 border border-border">
                          Bientôt disponible
                        </span>
                      )}
                    </h2>
                  </div>
                </div>
                <p className="text-foreground-muted max-w-2xl leading-relaxed">
                  {service.description}
                </p>
              </Reveal>

              {service.comingSoon ? (
                <div className="border-t border-border pt-10 max-w-2xl">
                  <p className="text-foreground-muted leading-relaxed mb-6">
                    La carte des prestations onglerie sera publiée à l'ouverture
                    du nouveau pôle. Pour être prévenue dès la mise en ligne :
                  </p>
                  <a
                    href={`tel:${SALON.phone1Tel}`}
                    className="btn-primary"
                  >
                    Être prévenue par téléphone
                  </a>
                </div>
              ) : (
                <div className="space-y-10">
                  {service.groups.map((group, gi) => (
                    <Reveal key={group.name} delay={gi * 50}>
                      <div className="border-t border-border pt-8">
                        <div className="mb-6">
                          <h3 className="font-display text-2xl">{group.name}</h3>
                        </div>
                        <div className="grid md:grid-cols-2 gap-x-12 gap-y-3">
                          {group.items.map((item) => (
                            <div
                              key={item.name}
                              className="flex items-baseline gap-3 py-3 border-b border-dashed border-border/60 group"
                            >
                              <div className="flex-1 min-w-0">
                                <div className="font-medium">{item.name}</div>
                                {item.description && (
                                  <div className="text-xs text-foreground-muted mt-1 leading-relaxed">
                                    {item.description}
                                  </div>
                                )}
                                {item.duration && (
                                  <div className="text-xs text-foreground-muted mt-1">
                                    {item.duration}
                                  </div>
                                )}
                              </div>
                              <div className="font-display text-lg text-primary tabular shrink-0">
                                {item.price}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Disclaimer */}
      <section className="pb-16">
        <div className="container-max max-w-3xl text-center">
          <p className="text-sm text-foreground-muted leading-relaxed">
            Les tarifs indiqués sont à titre informatif et peuvent varier selon la longueur des cheveux, la nature de la peau ou la complexité de la prestation. Un devis personnalisé vous sera proposé en début de rendez-vous. Les prix incluent la TVA et tous les produits utilisés.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-background-alt border-y border-border py-20">
        <div className="container-max text-center">
          <h2 className="font-display text-4xl md:text-5xl mb-6">
            Une question sur un tarif ?
          </h2>
          <p className="text-foreground-muted mb-8 max-w-xl mx-auto">
            Nous sommes joignables 7j/7 de 10h à 19h pour vous renseigner et planifier votre rendez-vous.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/reservation"
              className="inline-flex items-center gap-2 bg-primary text-white px-7 py-4 text-sm uppercase tracking-widest hover:bg-primary-dark transition-colors"
            >
              <Calendar size={16} />
              Réserver
              <ArrowRight size={14} />
            </Link>
            <a
              href={`tel:${SALON.phone1Tel}`}
              className="inline-flex items-center gap-2 bg-white border border-border px-7 py-4 text-sm uppercase tracking-widest hover:border-primary hover:text-primary transition-colors"
            >
              {SALON.phone1}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
