import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  Instagram,
  Mail,
  ArrowUpRight,
  Heart,
} from "lucide-react";
import { SALON, SERVICES } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-border mt-16">
      {/* CTA strip */}
      <div className="border-b border-border">
        <div className="container-max py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-3xl md:text-4xl">
              Prête à vous faire chouchouter ?
            </h3>
            <p className="text-foreground-muted mt-2">
              Réservez en quelques clics, à toute heure.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/reservation"
              className="inline-flex items-center gap-2 bg-primary text-white px-7 py-4 text-sm uppercase tracking-widest hover:bg-primary-dark transition-colors"
            >
              Prendre rendez-vous
              <ArrowUpRight size={16} />
            </Link>
            <a
              href={`tel:${SALON.phone1Tel}`}
              className="inline-flex items-center gap-2 border border-border px-7 py-4 text-sm uppercase tracking-widest hover:border-primary hover:text-primary transition-colors"
            >
              <Phone size={14} />
              Appeler
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-max py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
        {/* Brand */}
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-display text-xl">
              C
            </div>
            <div>
              <div className="font-display text-2xl">Céline</div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-foreground-muted">
                Salon · Paris
              </div>
            </div>
          </div>
          <p className="text-foreground-muted leading-relaxed text-sm max-w-sm mb-6">
            Votre nouveau salon de beauté à Bagnolet. Coiffure, esthétique et
            onglerie pensées comme une parenthèse de bien-être au quotidien.
          </p>
          <a
            href={SALON.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors text-sm"
          >
            <Instagram size={16} />
            {SALON.instagramHandle}
          </a>
        </div>

        {/* Services */}
        <div className="lg:col-span-2">
          <h4 className="text-xs uppercase tracking-[0.25em] text-primary mb-5 font-medium">
            Prestations
          </h4>
          <ul className="space-y-3 text-sm text-foreground-muted">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="hover:text-foreground transition-colors"
                >
                  {s.title}
                  {s.comingSoon && (
                    <span className="ml-2 text-[10px] uppercase tracking-widest text-primary">
                      Bientôt
                    </span>
                  )}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/tarifs" className="hover:text-foreground transition-colors">
                Tarifs complets
              </Link>
            </li>
          </ul>
        </div>

        {/* Pages */}
        <div className="lg:col-span-2">
          <h4 className="text-xs uppercase tracking-[0.25em] text-primary mb-5 font-medium">
            Découvrir
          </h4>
          <ul className="space-y-3 text-sm text-foreground-muted">
            <li>
              <Link href="/a-propos" className="hover:text-foreground transition-colors">
                Notre histoire
              </Link>
            </li>
            <li>
              <Link href="/galerie" className="hover:text-foreground transition-colors">
                Galerie
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-foreground transition-colors">
                Contact
              </Link>
            </li>
            <li>
              <Link
                href="/reservation"
                className="hover:text-foreground transition-colors"
              >
                Réservation
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="lg:col-span-4">
          <h4 className="text-xs uppercase tracking-[0.25em] text-primary mb-5 font-medium">
            Nous trouver
          </h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3 text-foreground-muted">
              <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
              <a
                href={SALON.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors leading-relaxed"
              >
                {SALON.address}
              </a>
            </li>
            <li className="flex items-start gap-3 text-foreground-muted">
              <Phone size={16} className="text-primary shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <a
                  href={`tel:${SALON.phone1Tel}`}
                  className="hover:text-foreground transition-colors"
                >
                  {SALON.phone1}
                </a>
                <a
                  href={`tel:${SALON.phone2Tel}`}
                  className="hover:text-foreground transition-colors"
                >
                  {SALON.phone2}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3 text-foreground-muted">
              <Mail size={16} className="text-primary shrink-0 mt-0.5" />
              <a
                href={`mailto:${SALON.email}`}
                className="hover:text-foreground transition-colors"
              >
                {SALON.email}
              </a>
            </li>
            <li className="flex items-start gap-3 text-foreground-muted">
              <Clock size={16} className="text-primary shrink-0 mt-0.5" />
              <span>{SALON.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border bg-background-alt">
        <div className="container-max py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-foreground-muted">
          <p>
            © {new Date().getFullYear()} Salon Céline. Tous droits réservés.
          </p>
          <p className="flex items-center gap-1.5">
            Conçu avec <Heart size={12} className="text-primary fill-primary" /> à
            Paris
          </p>
          <div className="flex gap-6">
            <Link href="/mentions-legales" className="hover:text-foreground transition-colors">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="hover:text-foreground transition-colors">
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
