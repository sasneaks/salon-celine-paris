"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Train,
  Instagram,
  Send,
  CheckCircle,
  Calendar,
} from "lucide-react";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import Reveal from "@/components/reveal";
import { SALON } from "@/lib/data";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "info",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", email: "", phone: "", subject: "info", message: "" });
    }, 5000);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Parlons-nous"
        subtitle="Une question, un conseil, une demande spécifique ? Nous vous répondons rapidement, par téléphone ou par mail."
        breadcrumbs={[
          { label: "Accueil", href: "/" },
          { label: "Contact" },
        ]}
      />

      {/* Quick contact cards */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid md:grid-cols-3 gap-5 mb-16">
            <Reveal>
              <a
                href={`tel:${SALON.phone1Tel}`}
                className="block bg-background-alt p-8 hover:bg-primary hover:text-white transition-all duration-500 group"
              >
                <Phone className="text-primary mb-6" size={28} />
                <div className="text-[10px] tracking-[0.3em] uppercase text-foreground-muted group-hover:text-white/60 mb-2">
                  Téléphone
                </div>
                <div className="font-display text-2xl mb-1">{SALON.phone1}</div>
                <div className="text-sm opacity-70">ou {SALON.phone2}</div>
                <div className="mt-6 text-xs uppercase tracking-widest text-primary">
                  Appeler maintenant →
                </div>
              </a>
            </Reveal>
            <Reveal delay={100}>
              <a
                href={`mailto:${SALON.email}`}
                className="block bg-background-alt p-8 hover:bg-primary hover:text-white transition-all duration-500 group"
              >
                <Mail className="text-primary mb-6" size={28} />
                <div className="text-[10px] tracking-[0.3em] uppercase text-foreground-muted group-hover:text-white/60 mb-2">
                  Email
                </div>
                <div className="font-display text-xl mb-1 break-all">
                  {SALON.email}
                </div>
                <div className="text-sm opacity-70">Réponse sous 24h</div>
                <div className="mt-6 text-xs uppercase tracking-widest text-primary">
                  Envoyer un mail →
                </div>
              </a>
            </Reveal>
            <Reveal delay={200}>
              <a
                href={SALON.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-background-alt p-8 hover:bg-primary hover:text-white transition-all duration-500 group"
              >
                <Instagram className="text-primary mb-6" size={28} />
                <div className="text-[10px] tracking-[0.3em] uppercase text-foreground-muted group-hover:text-white/60 mb-2">
                  Instagram
                </div>
                <div className="font-display text-2xl mb-1">
                  {SALON.instagramHandle}
                </div>
                <div className="text-sm opacity-70">Suivez l'actualité</div>
                <div className="mt-6 text-xs uppercase tracking-widest text-primary">
                  Suivre →
                </div>
              </a>
            </Reveal>
          </div>

          {/* Form + Info */}
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Form */}
            <Reveal className="lg:col-span-7">
              <div className="bg-background-alt p-8 md:p-12">
                <span className="eyebrow eyebrow-left mb-4">
                  <span>Formulaire</span>
                </span>
                <h2 className="font-display text-3xl md:text-4xl mb-3">
                  Envoyez-nous un message
                </h2>
                <p className="text-foreground-muted mb-8">
                  Pour une question, une demande de devis ou un projet sur mesure.
                </p>

                {submitted ? (
                  <div className="text-center py-12 chat-bubble-in">
                    <div className="w-16 h-16 rounded-full bg-primary/20 text-primary flex items-center justify-center mx-auto mb-6">
                      <CheckCircle size={32} />
                    </div>
                    <h3 className="font-display text-2xl mb-3">Message envoyé !</h3>
                    <p className="text-foreground-muted">
                      Merci pour votre message. Nous vous répondons dans les plus brefs délais.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="form-label">Nom complet</label>
                        <input
                          required
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="form-input"
                          placeholder="Marie Dupont"
                        />
                      </div>
                      <div>
                        <label className="form-label">Téléphone</label>
                        <input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="form-input"
                          placeholder="06 XX XX XX XX"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="form-label">Email</label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="form-input"
                        placeholder="vous@email.com"
                      />
                    </div>
                    <div>
                      <label className="form-label">Sujet</label>
                      <select
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="form-input"
                      >
                        <option value="info">Demande d'information</option>
                        <option value="rdv">Prise de rendez-vous</option>
                        <option value="devis">Devis sur mesure</option>
                        <option value="event">Mariage / Événement</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>
                    <div>
                      <label className="form-label">Message</label>
                      <textarea
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="form-input resize-none"
                        placeholder="Dites-nous en plus..."
                      />
                    </div>
                    <button type="submit" className="btn-primary w-full sm:w-auto">
                      <Send size={14} />
                      <span>Envoyer le message</span>
                    </button>
                    <p className="text-xs text-foreground-muted">
                      Vos données ne sont utilisées que pour répondre à votre demande.
                      Aucun spam.
                    </p>
                  </form>
                )}
              </div>
            </Reveal>

            {/* Info */}
            <Reveal delay={150} className="lg:col-span-5 space-y-8">
              <div>
                <span className="eyebrow eyebrow-left mb-4">
                  <span>Coordonnées</span>
                </span>
                <h2 className="font-display text-3xl md:text-4xl mb-8">
                  Nous trouver
                </h2>
                <ul className="space-y-6">
                  <InfoBlock
                    icon={MapPin}
                    title="Adresse"
                    content={
                      <a
                        href={SALON.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline"
                      >
                        {SALON.address}
                      </a>
                    }
                  />
                  <InfoBlock
                    icon={Clock}
                    title="Horaires"
                    content="Tous les jours · 10h00 — 19h00"
                  />
                  <InfoBlock
                    icon={Train}
                    title="Métro"
                    content="Robespierre · Ligne 9 · 5 min à pied"
                  />
                </ul>
              </div>

              {/* Map */}
              <div className="aspect-[4/3] bg-background-alt overflow-hidden border border-border">
                <iframe
                  title="Localisation"
                  src={SALON.embedUrl}
                  width="100%"
                  height="100%"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>

              <Link
                href="/reservation"
                className="btn-gold w-full"
              >
                <Calendar size={16} />
                <span>Réserver directement en ligne</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function InfoBlock({
  title,
  content,
}: {
  icon?: typeof MapPin;
  title: string;
  content: React.ReactNode;
}) {
  return (
    <li className="grid grid-cols-[110px_1fr] gap-4 pb-5 border-b border-border last:border-0">
      <div className="text-[10px] tracking-[0.3em] uppercase text-foreground-muted pt-1">
        {title}
      </div>
      <div className="text-base">{content}</div>
    </li>
  );
}
