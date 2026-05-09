import Link from "next/link";
import { ArrowRight, Instagram } from "lucide-react";
import ImagePlaceholder from "@/components/image-placeholder";
import Reveal from "@/components/reveal";
import { SALON } from "@/lib/data";

export default function GalleryTeaser() {
  return (
    <section className="section-padding bg-background">
      <div className="container-max">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <Reveal className="max-w-xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-primary" />
              <span className="text-xs tracking-[0.3em] uppercase text-primary font-medium">
                Galerie
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl">
              Notre univers en images
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <a
              href={SALON.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm hover:text-primary transition-colors link-underline"
            >
              <Instagram size={16} />
              {SALON.instagramHandle}
            </a>
          </Reveal>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          {[
            { src: "/photos/gallery-1.jpg", alt: "Coupe précision" },
            { src: "/photos/coiffure-hero.jpg", alt: "Coiffure brushing volume" },
            { src: "/photos/service-coiffure.jpg", alt: "Coloration mèches" },
            { src: "/photos/gallery-3.jpg", alt: "Brushing professionnel" },
            { src: "/photos/esthetique-hero.jpg", alt: "Soin du visage" },
            { src: "/photos/service-esthetique.jpg", alt: "Soin LED" },
            { src: "/photos/gallery-2.jpg", alt: "Soin vapeur visage" },
            { src: "/photos/gallery-4.jpg", alt: "Outils du salon" },
          ].map((img, i) => (
            <Reveal key={i} delay={(i % 4) * 60}>
              <ImagePlaceholder
                src={img.src}
                alt={img.alt}
                ratio="square"
                sizes="(max-width: 768px) 50vw, 25vw"
                className="w-full hover:opacity-80 transition-opacity cursor-pointer"
                index={i}
              />
            </Reveal>
          ))}
        </div>

        <Reveal className="text-center mt-12">
          <Link href="/galerie" className="btn-secondary">
            <span>Voir toute la galerie</span>
            <ArrowRight size={14} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
