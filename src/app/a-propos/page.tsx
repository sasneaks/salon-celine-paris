import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import PageHero from "@/components/page-hero";
import ImagePlaceholder from "@/components/image-placeholder";
import Reveal from "@/components/reveal";
import { STATS } from "@/lib/data";

export const metadata = {
  title: "À propos · Notre histoire",
  description:
    "Découvrez l'histoire du Salon Céline à Bagnolet : notre vision, notre équipe, nos valeurs.",
};

const TEAM = [
  {
    name: "Céline",
    role: "Fondatrice & coiffeuse",
    bio: "15 ans d'expérience dans la coiffure parisienne. Spécialiste de la couleur et des techniques de balayage.",
  },
  {
    name: "Esthéticienne",
    role: "Expert·e soins du visage",
    bio: "Formée aux protocoles haut de gamme, passionnée par les soins anti-âge et l'éclat de la peau.",
  },
  {
    name: "Prothésiste ongulaire",
    role: "Spécialiste onglerie",
    bio: "Précision millimétrée, créativité débordante. Du naturel au nail art le plus pointu.",
  },
];

const TIMELINE = [
  {
    year: "2024",
    title: "Ouverture du salon",
    text: "Inauguration au 155 Rue Robespierre. Un lieu pensé comme un cocon, conçu pour réunir trois métiers complémentaires.",
  },
  {
    year: "2024",
    title: "Premiers clients fidèles",
    text: "Plus de 1500 clientes accueillies en quelques mois. Un démarrage porté par le bouche-à-oreille et l'attention au détail.",
  },
  {
    year: "2025",
    title: "Élargissement de l'équipe",
    text: "Arrivée de nouvelles expertes pour offrir une carte de prestations toujours plus complète : maquillage, modelages, lissages premium.",
  },
  {
    year: "Aujourd'hui",
    title: "Une référence locale",
    text: "Note 4.9/5 sur Google. Une ambition : continuer de grandir en restant fidèles à nos valeurs et à nos clientes.",
  },
];

const VALUES = [
  {
    title: "Bienveillance",
    text: "Chaque cliente est unique. Nous prenons le temps d'écouter, conseiller et adapter chaque geste.",
  },
  {
    title: "Excellence",
    text: "Une équipe formée aux dernières techniques et aux marques exigeantes du secteur.",
  },
  {
    title: "Proximité",
    text: "Un salon de quartier où l'on aime vous voir revenir. Votre fidélité est notre plus belle récompense.",
  },
  {
    title: "Bien-être",
    text: "Une parenthèse de douceur, dans une ambiance feutrée, pensée comme un soin à part entière.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title="Notre histoire"
        subtitle="Le Salon Céline est né d'une envie simple : créer un lieu où l'on prend le temps. Le temps d'écouter, le temps de bien faire, le temps de chouchouter."
        breadcrumbs={[
          { label: "Accueil", href: "/" },
          { label: "À propos" },
        ]}
      />

      {/* Story */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative aspect-[4/5]">
                <ImagePlaceholder
                  src="/photos/hero.jpg"
                  alt="Intérieur du Salon Céline à Bagnolet"
                  ratio="auto"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="w-full h-full"
                  index={0}
                />
                <div className="absolute -bottom-6 -right-6 bg-primary text-white p-7 max-w-[220px] shadow-2xl">
                  <div className="text-[10px] tracking-[0.3em] uppercase text-white/70 mb-2">
                    Notre vision
                  </div>
                  <p className="text-sm leading-relaxed">
                    "Un lieu, trois métiers, une seule attention."
                  </p>
                </div>
                <div className="absolute -inset-4 border border-primary/30 -z-10 rotate-1" />
              </div>
            </Reveal>

            <Reveal delay={150} className="lg:col-span-7">
              <span className="eyebrow eyebrow-left mb-6">
                <span>Notre vision</span>
              </span>
              <h2 className="font-display text-4xl md:text-6xl mb-6">
                Plus qu'un salon, un <span className="font-script text-primary">cocon</span>
              </h2>
              <div className="space-y-5 text-foreground-muted leading-relaxed">
                <p>
                  Tout commence par une frustration : trop de salons cloisonnent les expertises. Coiffure d'un côté, esthétique de l'autre, onglerie ailleurs. Et le client, lui, court partout.
                </p>
                <p>
                  Le Salon Céline réunit ces trois univers sous un même toit. Pas pour faire « plus », mais pour faire « mieux ». Pour penser la beauté comme un tout, pas comme une succession de prestations.
                </p>
                <p>
                  Ici, chaque geste compte. Chaque produit est choisi. Chaque cliente est reçue. Et chaque rendez-vous est pensé comme une parenthèse de bien-être, dans une ambiance feutrée et accueillante.
                </p>
                <p className="font-script text-2xl text-primary italic">
                  — L'équipe du Salon Céline
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-y border-border py-20">
        <div className="container-max">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {STATS.map((stat, idx) => (
              <Reveal key={stat.label} delay={idx * 100} className="text-center md:text-left md:px-6 md:border-l md:border-border md:first:border-l-0">
                <div className="font-display text-5xl md:text-6xl text-primary tabular mb-3">
                  {stat.value}
                </div>
                <div className="text-xs tracking-[0.3em] uppercase text-foreground-muted">
                  {stat.label}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-max">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow">
              <span>Nos valeurs</span>
            </span>
            <h2 className="font-display text-4xl md:text-6xl mt-6 mb-4">
              Ce qui nous <span className="font-script text-primary">anime</span>
            </h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v, i) => (
              <Reveal
                key={v.title}
                delay={i * 80}
                className="group p-8 bg-background-alt hover:bg-background border border-transparent hover:border-primary/30 transition-all"
              >
                <div className="text-xs tracking-[0.3em] uppercase text-primary mb-6 font-medium">
                  0{i + 1}
                </div>
                <h3 className="font-display text-2xl mb-3">{v.title}</h3>
                <p className="text-sm text-foreground-muted leading-relaxed">
                  {v.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-background-alt">
        <div className="container-max max-w-5xl">
          <Reveal className="text-center mb-16">
            <span className="eyebrow">
              <span>Notre parcours</span>
            </span>
            <h2 className="font-display text-4xl md:text-6xl mt-6 mb-4">
              D'hier à <span className="font-script text-primary">aujourd'hui</span>
            </h2>
          </Reveal>

          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />
            <div className="space-y-10">
              {TIMELINE.map((step, i) => {
                const reverse = i % 2 === 1;
                return (
                  <Reveal
                    key={step.title}
                    delay={i * 100}
                    className={`md:grid md:grid-cols-2 md:gap-16 items-center ${
                      reverse ? "md:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    <div className={`md:text-right ${reverse ? "md:text-left" : ""}`}>
                      <div className="bg-background p-7 border border-border md:inline-block">
                        <span className="font-display text-3xl text-primary">
                          {step.year}
                        </span>
                        <h3 className="font-display text-2xl mt-2 mb-3">
                          {step.title}
                        </h3>
                        <p className="text-sm text-foreground-muted leading-relaxed max-w-md">
                          {step.text}
                        </p>
                      </div>
                    </div>
                    <div className="hidden md:flex items-center justify-center relative">
                      <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary ring-4 ring-background-alt" />
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding">
        <div className="container-max">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow">
              <span>L'équipe</span>
            </span>
            <h2 className="font-display text-4xl md:text-6xl mt-6 mb-4">
              Les visages du <span className="font-script text-primary">salon</span>
            </h2>
            <p className="text-foreground-muted">
              Des expertes passionnées, formées en continu, à votre service 7j/7.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {TEAM.map((m, i) => (
              <Reveal
                key={m.name}
                delay={i * 100}
                className="group"
              >
                <div className="relative aspect-[3/4] mb-6 overflow-hidden">
                  <ImagePlaceholder
                    ratio="auto"
                    className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                    index={i}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/80 to-transparent p-6">
                    <h3 className="font-display text-2xl text-background">{m.name}</h3>
                  </div>
                </div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-primary mb-2">
                  {m.role}
                </div>
                <p className="text-sm text-foreground-muted leading-relaxed">
                  {m.bio}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-background-alt border-y border-border py-24">
        <div className="container-max text-center">
          <h2 className="font-display text-5xl md:text-6xl mb-6">
            Venez nous rencontrer
          </h2>
          <p className="text-foreground-muted text-lg mb-10 max-w-xl mx-auto">
            Le mieux pour découvrir le Salon Céline, c'est encore d'y venir. Réservez votre première visite.
          </p>
          <Link
            href="/reservation"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 text-sm uppercase tracking-widest hover:bg-primary-dark transition-colors"
          >
            <Calendar size={16} />
            Prendre rendez-vous
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
