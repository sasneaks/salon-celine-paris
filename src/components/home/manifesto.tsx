import Reveal from "@/components/reveal";
import { WaveDivider, Sparkle } from "@/components/scribble";

const PILLARS = [
  {
    n: "I.",
    title: "Le temps",
    text: "Nous prenons le temps qu'il faut. Pas une minute de plus, pas une de moins. Un soin se mérite, ne se précipite jamais.",
  },
  {
    n: "II.",
    title: "L'oreille",
    text: "Avant chaque rendez-vous, on écoute. Vos envies, vos doutes, votre humeur du jour. C'est de cette conversation que naît la beauté.",
  },
  {
    n: "III.",
    title: "Le geste",
    text: "Précision, douceur, justesse. Chaque mouvement compte. Notre métier ne vit que dans les détails que personne ne remarque.",
  },
  {
    n: "IV.",
    title: "La maison",
    text: "Vous n'êtes pas un client, vous êtes notre invité. Le salon est notre maison. On vous y accueille comme telle.",
  },
];

export default function Manifesto() {
  return (
    <section className="relative section-padding bg-background overflow-hidden">
      {/* Background numerals — editorial ornament */}
      <div className="absolute inset-x-0 top-0 pointer-events-none select-none opacity-[0.03]">
        <div className="font-display text-[40vw] leading-none text-foreground tracking-tighter -mt-20 text-center">
          ✦
        </div>
      </div>

      <div className="container-max relative">
        {/* Heading */}
        <Reveal className="max-w-3xl mb-16 md:mb-24">
          <div className="flex items-baseline gap-4 mb-6">
            <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-primary">
              Manifeste
            </span>
            <WaveDivider className="w-32 text-primary opacity-40" />
          </div>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-8">
            Quatre <span className="font-script italic text-primary">façons</span>
            <br />
            de prendre <br />
            soin.
          </h2>
          <p className="text-lg text-foreground-muted leading-relaxed max-w-xl">
            Une maison de beauté ne se définit pas par ce qu'elle vend, mais par ce qu'elle promet.
            Voici les quatre choses que nous nous promettons. À vous, à nous, tous les jours.
          </p>
        </Reveal>

        {/* Pillars — editorial layout, asymmetric, large numbers */}
        <div className="grid md:grid-cols-2 gap-x-12 lg:gap-x-24 gap-y-14 md:gap-y-20">
          {PILLARS.map((p, i) => (
            <Reveal
              key={p.n}
              delay={i * 80}
              className={`relative ${
                i % 2 === 1 ? "md:mt-16 md:pl-12" : ""
              }`}
            >
              <div className="flex items-start gap-6">
                <div className="font-display text-6xl md:text-7xl text-primary leading-none shrink-0 -mt-2">
                  {p.n}
                </div>
                <div className="flex-1 border-l border-foreground/15 pl-6 pt-1">
                  <h3 className="font-display text-3xl md:text-4xl mb-4">
                    {p.title}
                  </h3>
                  <p className="text-foreground-muted leading-relaxed">
                    {p.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Closing signature line */}
        <Reveal className="mt-20 md:mt-28 pt-10 border-t border-foreground/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sparkle className="w-3 h-3 text-primary" />
            <span className="font-script italic text-2xl md:text-3xl text-foreground">
              Et c'est tout.
            </span>
          </div>
          <span className="text-[10px] tracking-[0.4em] uppercase font-mono text-foreground-muted">
            155 rue robespierre · bagnolet · 7j/7
          </span>
        </Reveal>
      </div>
    </section>
  );
}
