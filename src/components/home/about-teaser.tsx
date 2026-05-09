import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ImagePlaceholder from "@/components/image-placeholder";
import Reveal from "@/components/reveal";

const VALUES = [
  {
    title: "Bienveillance",
    text: "Une équipe à l'écoute, qui prend le temps de vous comprendre.",
  },
  {
    title: "Excellence",
    text: "Des techniques maîtrisées et des produits de référence.",
  },
  {
    title: "Proximité",
    text: "Un salon de quartier où l'on aime vous voir revenir.",
  },
  {
    title: "Bien-être",
    text: "Une parenthèse de douceur dans une ambiance feutrée.",
  },
];

export default function AboutTeaser() {
  return (
    <section className="section-padding bg-background">
      <div className="container-max">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left visual */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="grid grid-cols-2 gap-4">
                <ImagePlaceholder
                  src="/photos/about-1.jpg"
                  alt="Brushing au Salon Céline"
                  ratio="portrait"
                  className="w-full"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                <ImagePlaceholder
                  src="/photos/about-2.jpg"
                  alt="Coupe précision au Salon Céline"
                  ratio="portrait"
                  className="w-full mt-10"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            </Reveal>
          </div>

          {/* Right content */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="flex items-center gap-3 mb-5">
                <span className="h-px w-8 bg-primary" />
                <span className="text-xs tracking-[0.3em] uppercase text-primary font-medium">
                  À propos
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl mb-6">
                Un savoir-faire au service de votre beauté
              </h2>
              <p className="text-foreground-muted leading-relaxed mb-5">
                Le Salon Céline est né d'une envie simple : réunir sous un même toit
                les expertises beauté qui comptent. Coiffure, esthétique, onglerie —
                trois métiers, une même attention portée au détail.
              </p>
              <p className="text-foreground-muted leading-relaxed mb-10">
                Au 155 de la rue Robespierre à Bagnolet, notre équipe vous accueille
                7 jours sur 7 dans un espace pensé comme un cocon, où chaque
                rendez-vous devient une parenthèse de bien-être.
              </p>

              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6 mb-10">
                {VALUES.map((v, i) => (
                  <div
                    key={v.title}
                    className="border-l-2 border-primary/40 pl-4"
                  >
                    <div className="text-xs tracking-[0.25em] uppercase text-primary mb-2">
                      0{i + 1}
                    </div>
                    <h3 className="font-display text-xl mb-2">{v.title}</h3>
                    <p className="text-sm text-foreground-muted leading-relaxed">
                      {v.text}
                    </p>
                  </div>
                ))}
              </div>

              <Link href="/a-propos" className="btn-primary">
                <span>En savoir plus</span>
                <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
