import Reveal from "@/components/reveal";

const BRANDS = [
  "L'Oréal Professionnel",
  "Kérastase",
  "OPI",
  "Gelish",
  "Schwarzkopf",
  "Wella",
  "Sothys",
  "Mavala",
];

export default function BrandStrip() {
  return (
    <section className="border-y border-border py-10 bg-background">
      <div className="container-max">
        <Reveal className="text-center mb-6">
          <p className="text-xs tracking-[0.3em] uppercase text-foreground-muted">
            Nos marques de référence
          </p>
        </Reveal>
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 md:gap-x-16">
          {BRANDS.map((b, i) => (
            <Reveal key={b} delay={i * 50}>
              <span className="font-display text-lg md:text-xl text-foreground-muted hover:text-primary transition-colors">
                {b}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
