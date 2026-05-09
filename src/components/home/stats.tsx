import Reveal from "@/components/reveal";
import { STATS } from "@/lib/data";

export default function Stats() {
  return (
    <section className="bg-white border-y border-border py-16 md:py-20">
      <div className="container-max">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {STATS.map((stat, idx) => (
            <Reveal
              key={stat.label}
              delay={idx * 80}
              className="text-center md:px-6 md:border-l md:border-border md:first:border-l-0"
            >
              <div className="font-display text-4xl md:text-5xl text-primary mb-2 tabular">
                {stat.value}
              </div>
              <div className="text-xs tracking-[0.25em] uppercase text-foreground-muted">
                {stat.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
