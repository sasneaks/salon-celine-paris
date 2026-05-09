import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: { label: string; href?: string }[];
};

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
}: Props) {
  return (
    <section className="bg-background-alt py-8 md:py-10 border-b border-border">
      <div className="container-max">
        {breadcrumbs && (
          <nav className="flex items-center gap-2 text-[10px] tracking-wider uppercase text-foreground-muted mb-3">
            {breadcrumbs.map((bc, i) => (
              <span key={i} className="flex items-center gap-2">
                {bc.href ? (
                  <Link href={bc.href} className="hover:text-primary transition-colors">
                    {bc.label}
                  </Link>
                ) : (
                  <span className="text-primary">{bc.label}</span>
                )}
                {i < breadcrumbs.length - 1 && (
                  <ChevronRight size={10} className="text-foreground-muted/50" />
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="max-w-3xl">
          {eyebrow && (
            <div className="flex items-center gap-3 mb-2">
              <span className="h-px w-6 bg-primary" />
              <span className="text-[10px] tracking-[0.3em] uppercase text-primary font-medium">
                {eyebrow}
              </span>
            </div>
          )}
          <h1 className="font-display text-3xl md:text-4xl leading-[1.1]">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm md:text-base text-foreground-muted leading-relaxed max-w-2xl mt-3">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
