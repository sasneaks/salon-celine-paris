"use client";

import { useState, useMemo } from "react";
import {
  Calendar,
  Clock,
  Check,
  ChevronRight,
  ChevronLeft,
  User,
  Phone,
  Mail,
  MessageSquare,
  Sparkles,
  CheckCircle,
  Scissors,
  Flower2,
  Hand,
} from "lucide-react";
import PageHero from "@/components/page-hero";
import Reveal from "@/components/reveal";
import { SERVICES, SALON } from "@/lib/data";
import { cn } from "@/lib/utils";

const SERVICE_ICONS = {
  coiffure: Scissors,
  esthetique: Flower2,
  onglerie: Hand,
};

const TIME_SLOTS = [
  "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30",
  "17:00", "17:30", "18:00", "18:30",
];

type FormData = {
  category?: string;
  prestation?: string;
  date?: string;
  time?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  notes?: string;
};

const STEPS = ["Service", "Date & heure", "Vos infos", "Confirmation"];

export default function ReservationPage() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>({});
  const [completed, setCompleted] = useState(false);

  const dates = useMemo(() => {
    const arr = [];
    const today = new Date();
    for (let i = 0; i < 21; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      arr.push({
        value: d.toISOString().split("T")[0],
        weekday: d.toLocaleDateString("fr-FR", { weekday: "short" }),
        day: d.getDate(),
        month: d.toLocaleDateString("fr-FR", { month: "short" }),
        full: d.toLocaleDateString("fr-FR", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
        isToday: i === 0,
      });
    }
    return arr;
  }, []);

  const selectedCategory = SERVICES.find((s) => s.slug === data.category);
  const allPrestations = selectedCategory?.groups.flatMap((g) =>
    g.items.map((i) => ({ ...i, group: g.name }))
  ) || [];

  const canNext = () => {
    if (step === 0) return data.category && data.prestation;
    if (step === 1) return data.date && data.time;
    if (step === 2) return data.firstName && data.lastName && data.phone;
    return true;
  };

  const handleSubmit = () => {
    setCompleted(true);
  };

  if (completed) {
    return (
      <div className="bg-background-alt min-h-[calc(100vh-200px)]">
        <div className="container-max py-20 md:py-28 max-w-2xl text-center">
          <Reveal>
            <div className="w-24 h-24 rounded-full bg-primary text-white flex items-center justify-center mx-auto mb-8">
              <CheckCircle size={40} />
            </div>
            <span className="eyebrow mb-4">
              <span>Demande enregistrée</span>
            </span>
            <h1 className="font-display text-4xl md:text-6xl mb-6">
              Merci{" "}
              <span className="font-script text-primary">
                {data.firstName}
              </span>{" "}
              !
            </h1>
            <p className="text-foreground-muted text-lg leading-relaxed mb-10">
              Votre demande de rendez-vous a bien été reçue. Nous vous
              recontactons dans l'heure au <strong>{data.phone}</strong> pour
              confirmer le créneau du <strong>{data.date}</strong> à{" "}
              <strong>{data.time}</strong>.
            </p>
            <div className="bg-background border border-border p-8 mb-8 text-left">
              <h3 className="font-display text-2xl mb-5">Récapitulatif</h3>
              <dl className="space-y-3 text-sm">
                <SummaryItem label="Service" value={selectedCategory?.title} />
                <SummaryItem label="Prestation" value={data.prestation} />
                <SummaryItem label="Date" value={data.date} />
                <SummaryItem label="Heure" value={data.time} />
                <SummaryItem
                  label="Nom"
                  value={`${data.firstName} ${data.lastName}`}
                />
                <SummaryItem label="Téléphone" value={data.phone} />
                {data.email && <SummaryItem label="Email" value={data.email} />}
                {data.notes && <SummaryItem label="Notes" value={data.notes} />}
              </dl>
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href={`tel:${SALON.phone1Tel}`} className="btn-gold">
                <Phone size={14} />
                <span>Appeler le salon</span>
              </a>
              <button
                onClick={() => {
                  setCompleted(false);
                  setStep(0);
                  setData({});
                }}
                className="btn-secondary"
              >
                <span>Nouvelle réservation</span>
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Réservation"
        title="Réservez en ligne"
        subtitle="Quatre étapes simples pour réserver votre prochain rendez-vous au Salon Céline. Confirmation par téléphone dans l'heure."
        breadcrumbs={[
          { label: "Accueil", href: "/" },
          { label: "Réservation" },
        ]}
      />

      <section className="section-padding">
        <div className="container-max max-w-5xl">
          {/* Stepper */}
          <Reveal>
            <div className="grid grid-cols-4 gap-2 mb-12">
              {STEPS.map((s, i) => (
                <button
                  key={s}
                  onClick={() => i < step && setStep(i)}
                  disabled={i > step}
                  className={cn(
                    "p-4 text-left border-t-2 transition-colors",
                    i === step
                      ? "border-primary text-foreground"
                      : i < step
                      ? "border-primary/50 text-foreground-muted hover:text-foreground cursor-pointer"
                      : "border-border text-foreground-muted/50"
                  )}
                >
                  <div className="text-[10px] tracking-[0.3em] uppercase mb-1 flex items-center gap-2">
                    Étape {i + 1}
                    {i < step && <Check size={12} className="text-primary" />}
                  </div>
                  <div className="font-display text-base md:text-lg">{s}</div>
                </button>
              ))}
            </div>
          </Reveal>

          <div className="bg-background-alt p-6 md:p-12">
            {/* Step 0: Service */}
            {step === 0 && (
              <div className="space-y-10">
                <div>
                  <h2 className="font-display text-3xl md:text-4xl mb-2">
                    Choisissez votre univers
                  </h2>
                  <p className="text-foreground-muted">
                    Quelle prestation souhaitez-vous réserver ?
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {SERVICES.filter((s) => !s.comingSoon).map((s) => {
                    const active = data.category === s.slug;
                    return (
                      <button
                        key={s.slug}
                        onClick={() =>
                          setData({
                            ...data,
                            category: s.slug,
                            prestation: undefined,
                          })
                        }
                        className={cn(
                          "p-6 text-left transition-all border-2",
                          active
                            ? "bg-primary text-white border-primary"
                            : "bg-background border-border hover:border-primary"
                        )}
                      >
                        <div className={cn("text-xs tracking-[0.3em] uppercase mb-3", active ? "text-white/70" : "text-primary")}>
                          0{SERVICES.indexOf(s) + 1}
                        </div>
                        <div className="font-display text-2xl mt-4 mb-1">
                          {s.title}
                        </div>
                        <div
                          className={cn(
                            "text-xs",
                            active ? "text-white/60" : "text-foreground-muted"
                          )}
                        >
                          {s.subtitle}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {selectedCategory && (
                  <div>
                    <h3 className="font-display text-xl mb-4">
                      Quelle prestation en{" "}
                      <span className="text-primary">
                        {selectedCategory.title.toLowerCase()}
                      </span>{" "}
                      ?
                    </h3>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-96 overflow-y-auto pr-2">
                      {allPrestations.map((p) => {
                        const active = data.prestation === p.name;
                        return (
                          <button
                            key={p.name}
                            onClick={() =>
                              setData({ ...data, prestation: p.name })
                            }
                            className={cn(
                              "p-4 text-left transition-all border",
                              active
                                ? "bg-primary text-white border-primary"
                                : "bg-background border-border hover:border-primary"
                            )}
                          >
                            <div className="text-[10px] uppercase tracking-widest opacity-60 mb-1">
                              {p.group}
                            </div>
                            <div className="font-medium text-sm leading-snug">
                              {p.name}
                            </div>
                            <div className="flex items-center gap-2 text-xs mt-2 opacity-80">
                              {p.duration && (
                                <span className="flex items-center gap-1">
                                  <Clock size={11} /> {p.duration}
                                </span>
                              )}
                              <span className="ml-auto font-display">
                                {p.price}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 1: Date & Time */}
            {step === 1 && (
              <div className="space-y-10">
                <div>
                  <h2 className="font-display text-3xl md:text-4xl mb-2">
                    Date & heure
                  </h2>
                  <p className="text-foreground-muted">
                    Choisissez le créneau qui vous convient.
                  </p>
                </div>

                <div>
                  <h3 className="form-label !text-sm mb-4">Date</h3>
                  <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-7 gap-2">
                    {dates.map((d) => {
                      const active = data.date === d.full;
                      return (
                        <button
                          key={d.value}
                          onClick={() =>
                            setData({ ...data, date: d.full })
                          }
                          className={cn(
                            "p-3 text-center transition-all border",
                            active
                              ? "bg-primary text-white border-foreground"
                              : "bg-background border-border hover:border-primary"
                          )}
                        >
                          <div className="text-[10px] uppercase tracking-widest opacity-60">
                            {d.isToday ? "Auj." : d.weekday}
                          </div>
                          <div className="font-display text-xl my-1">
                            {d.day}
                          </div>
                          <div className="text-[10px] uppercase opacity-60">
                            {d.month}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {data.date && (
                  <div>
                    <h3 className="form-label !text-sm mb-4">Heure</h3>
                    <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-8 gap-2">
                      {TIME_SLOTS.map((t) => {
                        const active = data.time === t;
                        return (
                          <button
                            key={t}
                            onClick={() => setData({ ...data, time: t })}
                            className={cn(
                              "py-3 text-center text-sm transition-all border",
                              active
                                ? "bg-primary text-white border-primary"
                                : "bg-background border-border hover:border-primary"
                            )}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Info */}
            {step === 2 && (
              <div className="space-y-8">
                <div>
                  <h2 className="font-display text-3xl md:text-4xl mb-2">
                    Vos coordonnées
                  </h2>
                  <p className="text-foreground-muted">
                    Pour confirmer votre rendez-vous.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="form-label">
                      <User size={12} className="inline mr-1" /> Prénom
                    </label>
                    <input
                      required
                      type="text"
                      value={data.firstName || ""}
                      onChange={(e) =>
                        setData({ ...data, firstName: e.target.value })
                      }
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Nom</label>
                    <input
                      required
                      type="text"
                      value={data.lastName || ""}
                      onChange={(e) =>
                        setData({ ...data, lastName: e.target.value })
                      }
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">
                      <Phone size={12} className="inline mr-1" /> Téléphone
                    </label>
                    <input
                      required
                      type="tel"
                      value={data.phone || ""}
                      onChange={(e) =>
                        setData({ ...data, phone: e.target.value })
                      }
                      placeholder="06 XX XX XX XX"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">
                      <Mail size={12} className="inline mr-1" /> Email (optionnel)
                    </label>
                    <input
                      type="email"
                      value={data.email || ""}
                      onChange={(e) =>
                        setData({ ...data, email: e.target.value })
                      }
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label">
                    <MessageSquare size={12} className="inline mr-1" /> Notes
                    (optionnel)
                  </label>
                  <textarea
                    rows={4}
                    value={data.notes || ""}
                    onChange={(e) =>
                      setData({ ...data, notes: e.target.value })
                    }
                    placeholder="Précisions, allergies, préférences..."
                    className="form-input resize-none"
                  />
                </div>
              </div>
            )}

            {/* Step 3: Confirm */}
            {step === 3 && (
              <div className="space-y-8">
                <div>
                  <h2 className="font-display text-3xl md:text-4xl mb-2">
                    Vérifiez et confirmez
                  </h2>
                  <p className="text-foreground-muted">
                    Tout est correct ?
                  </p>
                </div>

                <div className="bg-background border border-primary/30 p-8 space-y-3">
                  <SummaryItem label="Service" value={selectedCategory?.title} />
                  <SummaryItem label="Prestation" value={data.prestation} />
                  <SummaryItem label="Date" value={data.date} />
                  <SummaryItem label="Heure" value={data.time} />
                  <SummaryItem
                    label="Nom"
                    value={`${data.firstName} ${data.lastName}`}
                  />
                  <SummaryItem label="Téléphone" value={data.phone} />
                  {data.email && (
                    <SummaryItem label="Email" value={data.email} />
                  )}
                  {data.notes && (
                    <SummaryItem label="Notes" value={data.notes} />
                  )}
                </div>

                <div className="bg-primary/10 p-5 text-sm text-foreground-muted leading-relaxed">
                  <Sparkles size={14} className="inline mr-1 text-primary" />
                  Nous vous appellerons dans l'heure pour confirmer ce créneau.
                  En cas d'indisponibilité, nous vous proposerons un horaire
                  alternatif.
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
              <button
                onClick={() => setStep(Math.max(0, step - 1))}
                disabled={step === 0}
                className="inline-flex items-center gap-2 text-sm uppercase tracking-widest hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={16} />
                Retour
              </button>

              {step < STEPS.length - 1 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={!canNext()}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>Continuer</span>
                  <ChevronRight size={16} />
                </button>
              ) : (
                <button onClick={handleSubmit} className="btn-gold">
                  <Check size={16} />
                  <span>Confirmer la réservation</span>
                </button>
              )}
            </div>
          </div>

          <Reveal className="mt-10 text-center">
            <p className="text-sm text-foreground-muted">
              Ou appelez-nous directement au{" "}
              <a
                href={`tel:${SALON.phone1Tel}`}
                className="text-primary link-underline"
              >
                {SALON.phone1}
              </a>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function SummaryItem({
  label,
  value,
}: {
  label: string;
  value?: string;
}) {
  if (!value) return null;
  return (
    <div className="flex items-baseline gap-4 py-2 border-b border-border last:border-0">
      <dt className="text-[10px] uppercase tracking-widest text-foreground-muted w-24 shrink-0">
        {label}
      </dt>
      <dd className="flex-1 font-medium">{value}</dd>
    </div>
  );
}
