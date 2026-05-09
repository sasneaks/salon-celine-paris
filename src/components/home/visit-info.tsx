import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/reveal";
import { SALON } from "@/lib/data";

export default function VisitInfo() {
  return (
    <section className="section-padding bg-background-alt">
      <div className="container-max">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Map */}
          <Reveal className="lg:col-span-7 relative">
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full bg-background border border-border overflow-hidden">
              <iframe
                title="Localisation Salon Céline"
                src={SALON.embedUrl}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-[20%]"
              />
            </div>
            <div className="absolute -top-3 -right-3 bg-primary text-white px-5 py-3 text-xs tracking-widest uppercase">
              Bagnolet · 93170
            </div>
          </Reveal>

          {/* Info */}
          <Reveal delay={150} className="lg:col-span-5 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-primary" />
              <span className="text-xs tracking-[0.3em] uppercase text-primary font-medium">
                Nous rendre visite
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl mb-10">
              On vous attend dans notre cocon
            </h2>

            <dl className="space-y-6">
              <InfoRow title="Adresse">
                <a
                  href={SALON.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline"
                >
                  {SALON.address}
                </a>
              </InfoRow>
              <InfoRow title="Horaires">
                Tous les jours · 10h00 — 19h00
              </InfoRow>
              <InfoRow title="Téléphone">
                <span className="flex flex-col gap-1">
                  <a
                    href={`tel:${SALON.phone1Tel}`}
                    className="link-underline"
                  >
                    {SALON.phone1}
                  </a>
                  <a
                    href={`tel:${SALON.phone2Tel}`}
                    className="link-underline"
                  >
                    {SALON.phone2}
                  </a>
                </span>
              </InfoRow>
              <InfoRow title="Métro">
                Robespierre · Ligne 9 · 5 min à pied
              </InfoRow>
            </dl>

            <div className="flex flex-wrap gap-3 mt-10">
              <Link href="/contact" className="btn-primary">
                <span>Plus d'informations</span>
                <ArrowUpRight size={16} />
              </Link>
              <a
                href={SALON.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <span>Itinéraire</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[120px_1fr] gap-6 items-baseline pb-5 border-b border-border last:border-0">
      <dt className="text-[10px] tracking-[0.3em] uppercase text-foreground-muted">
        {title}
      </dt>
      <dd className="text-base">{children}</dd>
    </div>
  );
}
