"use client";

import { useState } from "react";
import Link from "next/link";
import { Instagram, Calendar, X } from "lucide-react";
import PageHero from "@/components/page-hero";
import ImagePlaceholder from "@/components/image-placeholder";
import Reveal from "@/components/reveal";
import { SALON } from "@/lib/data";
import { cn } from "@/lib/utils";

const FILTERS = [
  { id: "all", label: "Tout" },
  { id: "coiffure", label: "Coiffure" },
  { id: "esthetique", label: "Esthétique" },
  { id: "salon", label: "Le salon" },
];

const GALLERY_ITEMS = [
  { id: 1, category: "salon", src: "/photos/hero.jpg", ratio: "landscape" },
  { id: 2, category: "coiffure", src: "/photos/coiffure-hero.jpg", ratio: "portrait" },
  { id: 3, category: "coiffure", src: "/photos/service-coiffure.jpg", ratio: "portrait" },
  { id: 4, category: "esthetique", src: "/photos/service-esthetique.jpg", ratio: "portrait" },
  { id: 5, category: "esthetique", src: "/photos/esthetique-hero.jpg", ratio: "portrait" },
  { id: 6, category: "coiffure", src: "/photos/about-1.jpg", ratio: "portrait" },
  { id: 7, category: "coiffure", src: "/photos/about-2.jpg", ratio: "portrait" },
  { id: 8, category: "coiffure", src: "/photos/gallery-1.jpg", ratio: "portrait" },
  { id: 9, category: "esthetique", src: "/photos/gallery-2.jpg", ratio: "portrait" },
  { id: 10, category: "coiffure", src: "/photos/gallery-3.jpg", ratio: "portrait" },
  { id: 11, category: "coiffure", src: "/photos/gallery-4.jpg", ratio: "portrait" },
];

export default function GaleriePage() {
  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items = GALLERY_ITEMS.filter(
    (i) => filter === "all" || i.category === filter
  );

  return (
    <>
      <PageHero
        eyebrow="Galerie"
        title="Notre univers en images"
        subtitle="Quelques moments capturés au salon — coiffures, soins, onglerie, ambiance. Pour les images en haute définition, suivez-nous sur Instagram."
        breadcrumbs={[
          { label: "Accueil", href: "/" },
          { label: "Galerie" },
        ]}
      />

      {/* Filters */}
      <section className="border-b border-border">
        <div className="container-max py-6 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "px-5 py-2 text-xs uppercase tracking-widest border transition-all",
                  filter === f.id
                    ? "bg-primary text-white border-primary"
                    : "border-border hover:border-primary hover:text-primary"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
          <a
            href={SALON.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 link-underline text-sm"
          >
            <Instagram size={16} />
            {SALON.instagramHandle}
          </a>
        </div>
      </section>

      {/* Gallery grid */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4">
            {items.map((item, idx) => (
              <Reveal
                key={item.id}
                delay={(idx % 8) * 50}
                className={cn(
                  item.ratio === "portrait" && "row-span-2",
                  item.ratio === "landscape" && "col-span-2"
                )}
              >
                <button
                  onClick={() => setLightbox(item.id)}
                  className="block w-full h-full group relative overflow-hidden"
                >
                  <ImagePlaceholder
                    src={item.src}
                    alt={`${item.category} — Salon Céline`}
                    ratio={
                      item.ratio === "portrait"
                        ? "portrait"
                        : item.ratio === "landscape"
                        ? "landscape"
                        : "square"
                    }
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                    index={item.id}
                  />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-all duration-500 flex items-end justify-start p-4 opacity-0 group-hover:opacity-100">
                    <span className="text-background text-xs uppercase tracking-widest">
                      {item.category}
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          {items.length === 0 && (
            <div className="text-center py-20 text-foreground-muted">
              Aucune image dans cette catégorie pour le moment.
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-foreground/95 flex items-center justify-center p-6 chat-bubble-in"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full border border-white/20 text-background flex items-center justify-center hover:bg-white hover:text-foreground transition-colors"
          >
            <X size={20} />
          </button>
          <div
            className="max-w-4xl w-full aspect-[4/3]"
            onClick={(e) => e.stopPropagation()}
          >
            <ImagePlaceholder
              src={GALLERY_ITEMS.find((g) => g.id === lightbox)?.src}
              alt="Photo Salon Céline"
              ratio="auto"
              sizes="100vw"
              className="w-full h-full"
              index={lightbox}
            />
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="bg-background-alt py-20">
        <div className="container-max text-center max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl mb-6">
            Vous aimez ce que vous voyez ?
          </h2>
          <p className="text-foreground-muted mb-8">
            Réservez votre rendez-vous et offrez-vous l'expérience Salon Céline.
          </p>
          <Link href="/reservation" className="btn-gold">
            <Calendar size={16} />
            <span>Prendre rendez-vous</span>
          </Link>
        </div>
      </section>
    </>
  );
}
