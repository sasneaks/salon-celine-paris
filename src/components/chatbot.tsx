"use client";

import { useEffect, useRef, useState } from "react";
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  Calendar,
  Clock,
  User,
  Phone,
  Check,
  ArrowLeft,
  ChevronRight,
  Scissors,
  Flower2,
  Hand,
} from "lucide-react";
import { SERVICES, SALON } from "@/lib/data";
import { cn } from "@/lib/utils";

type Message = {
  id: string;
  role: "bot" | "user";
  text?: string;
  options?: { label: string; value: string; sub?: string }[];
  type?: "text" | "options" | "input" | "date" | "time" | "summary";
};

type Step =
  | "welcome"
  | "service"
  | "subservice"
  | "date"
  | "time"
  | "name"
  | "phone"
  | "confirm"
  | "done";

type Booking = {
  service?: string;
  subservice?: string;
  date?: string;
  time?: string;
  name?: string;
  phone?: string;
};

const SERVICE_ICONS: Record<string, typeof Scissors> = {
  coiffure: Scissors,
  esthetique: Flower2,
  onglerie: Hand,
};

function generateDates() {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push({
      value: d.toISOString().split("T")[0],
      label: i === 0 ? "Aujourd'hui" : i === 1 ? "Demain" : d.toLocaleDateString("fr-FR", {
        weekday: "short",
        day: "2-digit",
        month: "short",
      }),
      full: d.toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
      }),
    });
  }
  return dates;
}

const TIME_SLOTS = [
  "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30",
  "17:00", "17:30", "18:00", "18:30",
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("welcome");
  const [messages, setMessages] = useState<Message[]>([]);
  const [booking, setBooking] = useState<Booking>({});
  const [inputValue, setInputValue] = useState("");
  const [typing, setTyping] = useState(false);
  const [hasNotification, setHasNotification] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  // Initial greeting
  useEffect(() => {
    if (open && messages.length === 0) {
      pushBotMessage(
        `Bonjour ✨ Je suis l'assistante du Salon Céline. Comment puis-je vous aider ?`,
        [
          { label: "Prendre rendez-vous", value: "book" },
          { label: "Voir les tarifs", value: "prices" },
          { label: "Horaires & adresse", value: "info" },
          { label: "Parler à un humain", value: "human" },
        ]
      );
    }
  }, [open, messages.length]);

  // Hide notification when opened
  useEffect(() => {
    if (open) setHasNotification(false);
  }, [open]);

  const pushBotMessage = async (
    text: string,
    options?: Message["options"],
    type: Message["type"] = "text",
    delay = 600
  ) => {
    setTyping(true);
    await new Promise((r) => setTimeout(r, delay));
    setTyping(false);
    setMessages((m) => [
      ...m,
      {
        id: crypto.randomUUID(),
        role: "bot",
        text,
        options,
        type,
      },
    ]);
  };

  const pushUserMessage = (text: string) => {
    setMessages((m) => [
      ...m,
      { id: crypto.randomUUID(), role: "user", text, type: "text" },
    ]);
  };

  const handleOption = async (value: string, label: string) => {
    pushUserMessage(label);

    if (step === "welcome") {
      if (value === "book") {
        setStep("service");
        await pushBotMessage(
          "Parfait ! Quel type de prestation souhaitez-vous ?",
          SERVICES.filter((s) => !s.comingSoon).map((s) => ({
            label: s.title,
            value: s.slug,
            sub: s.subtitle,
          }))
        );
      } else if (value === "prices") {
        await pushBotMessage(
          "Voici nos prestations principales :\n\n💇‍♀️ Coupe femme — à partir de 35 €\n💆‍♀️ Soin signature visage — 65 €\n💅 Pose semi-permanent — 30 €\n✨ Balayage — à partir de 90 €",
          [
            { label: "Voir tous les tarifs", value: "view-prices" },
            { label: "Prendre rendez-vous", value: "book" },
            { label: "Retour", value: "restart" },
          ]
        );
      } else if (value === "info") {
        await pushBotMessage(
          `📍 ${SALON.address}\n📞 ${SALON.phone1} / ${SALON.phone2}\n🕐 Ouvert tous les jours, 10h — 19h\n🚇 Métro Robespierre (ligne 9)\n📷 Instagram : ${SALON.instagramHandle}`,
          [
            { label: "Prendre rendez-vous", value: "book" },
            { label: "Itinéraire Google Maps", value: "maps" },
            { label: "Retour", value: "restart" },
          ]
        );
      } else if (value === "human") {
        await pushBotMessage(
          `Bien sûr ! Vous pouvez nous joindre au :\n📞 ${SALON.phone1}\n📞 ${SALON.phone2}\n\nNous sommes ouverts 7j/7 de 10h à 19h.`,
          [
            { label: "Appeler maintenant", value: "call" },
            { label: "Prendre rendez-vous", value: "book" },
          ]
        );
      } else if (value === "view-prices") {
        if (typeof window !== "undefined") window.location.href = "/tarifs";
      } else if (value === "maps") {
        if (typeof window !== "undefined") window.open(SALON.mapsUrl, "_blank");
      } else if (value === "call") {
        if (typeof window !== "undefined") window.location.href = `tel:${SALON.phone1Tel}`;
      } else if (value === "restart") {
        resetChat();
      }
    } else if (step === "service") {
      const svc = SERVICES.find((s) => s.slug === value);
      if (svc) {
        setBooking({ service: svc.title });
        setStep("subservice");
        const allItems = svc.groups.flatMap((g) =>
          g.items.map((i) => ({
            label: `${i.name} — ${i.price}`,
            value: i.name,
          }))
        );
        await pushBotMessage(
          `Excellent choix ! Quelle prestation en ${svc.title.toLowerCase()} ?`,
          allItems.slice(0, 8).concat([
            { label: "Autre prestation", value: "other" },
          ])
        );
      }
    } else if (step === "subservice") {
      setBooking((b) => ({ ...b, subservice: value === "other" ? "À déterminer" : label }));
      setStep("date");
      await pushBotMessage(
        "Quelle date vous arrangerait ?",
        generateDates().slice(0, 7).map((d) => ({
          label: d.label,
          value: d.value,
          sub: d.full,
        })),
        "date"
      );
    } else if (step === "date") {
      const dates = generateDates();
      const dateInfo = dates.find((d) => d.value === value);
      setBooking((b) => ({ ...b, date: dateInfo?.full || value }));
      setStep("time");
      await pushBotMessage(
        "Et à quelle heure ?",
        TIME_SLOTS.map((t) => ({ label: t, value: t })),
        "time"
      );
    } else if (step === "time") {
      setBooking((b) => ({ ...b, time: value }));
      setStep("name");
      await pushBotMessage("Parfait ! Quel est votre prénom et nom ?", undefined, "input");
    }
  };

  const handleInput = async () => {
    const value = inputValue.trim();
    if (!value) return;
    pushUserMessage(value);
    setInputValue("");

    if (step === "name") {
      setBooking((b) => ({ ...b, name: value }));
      setStep("phone");
      await pushBotMessage(
        "Merci ! Et votre numéro de téléphone pour confirmer ?",
        undefined,
        "input"
      );
    } else if (step === "phone") {
      const newBooking = { ...booking, phone: value };
      setBooking(newBooking);
      setStep("confirm");
      await pushBotMessage(
        "Voici le récapitulatif de votre rendez-vous :",
        undefined,
        "summary"
      );
      await pushBotMessage("", [
        { label: "Confirmer la réservation", value: "confirm" },
        { label: "Modifier", value: "restart" },
      ]);
    } else if (step === "confirm") {
      // free-text in confirm — ignore
    } else {
      await pushBotMessage(
        "Je n'ai pas compris. Souhaitez-vous prendre rendez-vous ?",
        [{ label: "Oui, réserver", value: "book" }, { label: "Non merci", value: "restart" }]
      );
    }
  };

  const confirmBooking = async () => {
    pushUserMessage("Confirmer la réservation");
    setStep("done");
    await pushBotMessage(
      `✨ Merci ${booking.name?.split(" ")[0] || ""} ! Votre demande de rendez-vous a bien été enregistrée. Nous vous appelons dans l'heure au ${booking.phone} pour confirmer le créneau. À très vite au Salon Céline !`,
      [
        { label: "Nouvelle demande", value: "restart" },
        { label: "Fermer", value: "close" },
      ]
    );
  };

  const resetChat = () => {
    setMessages([]);
    setStep("welcome");
    setBooking({});
    setInputValue("");
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "fixed z-50 bottom-6 right-6 w-16 h-16 rounded-full bg-primary text-white shadow-2xl flex items-center justify-center transition-all duration-500 hover:scale-110",
          open && "scale-90"
        )}
        aria-label="Assistant de réservation"
      >
        {!open && hasNotification && (
          <>
            <span className="absolute inset-0 rounded-full bg-primary animate-pulse-ring" />
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary-dark text-white text-[10px] flex items-center justify-center font-medium z-10">
              1
            </span>
          </>
        )}
        <div className="relative z-10">
          {open ? <X size={26} /> : <MessageCircle size={26} />}
        </div>
      </button>

      {/* Chat window */}
      <div
        className={cn(
          "fixed z-50 bottom-24 right-6 w-[calc(100vw-3rem)] sm:w-[400px] h-[600px] max-h-[calc(100vh-7rem)] transition-all duration-500 origin-bottom-right",
          open
            ? "scale-100 opacity-100"
            : "scale-95 opacity-0 pointer-events-none"
        )}
      >
        <div className="h-full flex flex-col bg-background shadow-2xl border border-border overflow-hidden rounded-sm">
          {/* Header */}
          <div className="bg-primary text-white p-5 flex items-center gap-3">
            <div className="relative">
              <div className="w-11 h-11 rounded-full bg-white text-primary flex items-center justify-center font-display text-lg">
                C
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-green-400 border-2 border-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium flex items-center gap-2">
                Céline Bot
                <Sparkles size={12} className="text-white" />
              </div>
              <div className="text-xs text-white/60 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                En ligne · Réponse instantanée
              </div>
            </div>
            {step !== "welcome" && step !== "done" && (
              <button
                onClick={resetChat}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                title="Recommencer"
              >
                <ArrowLeft size={16} />
              </button>
            )}
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-5 space-y-4 bg-background-alt/30"
          >
            {messages.map((msg, idx) => (
              <MessageBubble
                key={msg.id}
                message={msg}
                booking={booking}
                onOption={handleOption}
                onConfirm={confirmBooking}
                onClose={() => setOpen(false)}
                isLast={idx === messages.length - 1}
              />
            ))}
            {typing && (
              <div className="flex gap-2 items-end chat-bubble-in">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-display shrink-0">
                  C
                </div>
                <div className="bg-white border border-border px-4 py-3 rounded-2xl rounded-bl-sm">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-foreground-muted animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-foreground-muted animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-foreground-muted animate-bounce" />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          {(step === "name" || step === "phone") && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleInput();
              }}
              className="p-3 border-t border-border bg-white flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type={step === "phone" ? "tel" : "text"}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={step === "phone" ? "06 XX XX XX XX" : "Votre nom..."}
                className="flex-1 px-4 py-2.5 bg-background-alt border border-transparent focus:border-primary outline-none text-sm rounded-full"
                autoFocus
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-dark transition-colors disabled:opacity-50"
                disabled={!inputValue.trim()}
              >
                <Send size={16} />
              </button>
            </form>
          )}

          {/* Footer hint */}
          <div className="px-4 py-2 text-[10px] text-center text-foreground-muted bg-white border-t border-border">
            Propulsé par <span className="text-primary font-medium">Salon Céline</span> · Vos données restent confidentielles
          </div>
        </div>
      </div>
    </>
  );
}

function MessageBubble({
  message,
  booking,
  onOption,
  onConfirm,
  onClose,
  isLast,
}: {
  message: Message;
  booking: Booking;
  onOption: (value: string, label: string) => void;
  onConfirm: () => void;
  onClose: () => void;
  isLast: boolean;
}) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end chat-bubble-in">
        <div className="bg-primary text-white px-4 py-2.5 rounded-2xl rounded-br-sm max-w-[80%] text-sm">
          {message.text}
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-2 items-end chat-bubble-in">
      <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-display shrink-0">
        C
      </div>
      <div className="max-w-[85%] space-y-2">
        {message.text && (
          <div className="bg-white border border-border px-4 py-3 rounded-2xl rounded-bl-sm text-sm whitespace-pre-line leading-relaxed">
            {message.text}
          </div>
        )}

        {message.type === "summary" && (
          <div className="bg-white border border-primary/30 p-4 rounded-2xl rounded-bl-sm space-y-2 text-sm">
            <SummaryRow icon={<Sparkles size={14} />} label="Service" value={booking.service} />
            <SummaryRow icon={<ChevronRight size={14} />} label="Prestation" value={booking.subservice} />
            <SummaryRow icon={<Calendar size={14} />} label="Date" value={booking.date} />
            <SummaryRow icon={<Clock size={14} />} label="Heure" value={booking.time} />
            <SummaryRow icon={<User size={14} />} label="Nom" value={booking.name} />
            <SummaryRow icon={<Phone size={14} />} label="Téléphone" value={booking.phone} />
          </div>
        )}

        {message.options && isLast && (
          <div
            className={cn(
              "flex flex-col gap-2",
              message.type === "time" && "grid grid-cols-3 gap-1.5"
            )}
          >
            {message.options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => {
                  if (opt.value === "confirm") onConfirm();
                  else if (opt.value === "close") onClose();
                  else onOption(opt.value, opt.label);
                }}
                className={cn(
                  "text-left text-sm bg-white border border-border hover:border-primary hover:bg-primary hover:text-white transition-all px-3 py-2 rounded-xl group",
                  message.type === "time" &&
                    "text-center px-1 py-1.5 text-xs",
                  opt.value === "confirm" &&
                    "bg-primary text-white border-primary hover:bg-primary-dark"
                )}
              >
                <div
                  className={cn(
                    "flex items-center justify-between gap-2",
                    message.type === "time" && "justify-center"
                  )}
                >
                  <span className="flex flex-col items-start">
                    <span className="font-medium">{opt.label}</span>
                    {opt.sub && (
                      <span className="text-xs opacity-70 mt-0.5">{opt.sub}</span>
                    )}
                  </span>
                  {opt.value === "confirm" ? (
                    <Check size={14} />
                  ) : (
                    message.type !== "time" && (
                      <ChevronRight
                        size={14}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    )
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SummaryRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string;
}) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3">
      <span className="text-primary mt-0.5">{icon}</span>
      <div className="flex-1">
        <div className="text-[10px] uppercase tracking-widest text-foreground-muted">
          {label}
        </div>
        <div className="text-sm">{value}</div>
      </div>
    </div>
  );
}
