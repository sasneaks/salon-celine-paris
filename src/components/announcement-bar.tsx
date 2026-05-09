import { Phone, MapPin, Clock, Instagram } from "lucide-react";
import { SALON } from "@/lib/data";

export default function AnnouncementBar() {
  const items = [
    { icon: Clock, text: "Ouvert 7j/7 · 10h — 19h" },
    { icon: MapPin, text: "155 Rue Robespierre, Bagnolet" },
    { icon: Phone, text: SALON.phone1 },
    { icon: Instagram, text: SALON.instagramHandle },
    { icon: Clock, text: "Réservez en ligne 24h/24" },
    { icon: MapPin, text: "Métro Robespierre · Ligne 9" },
  ];

  return (
    <div className="bg-white border-b border-border overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap py-2.5">
        {[...items, ...items, ...items].map((item, i) => {
          const Icon = item.icon;
          return (
            <span
              key={i}
              className="inline-flex items-center gap-2 mx-8 text-[11px] tracking-[0.2em] uppercase font-light text-foreground-muted"
            >
              <Icon size={13} className="text-primary" />
              {item.text}
              <span className="text-primary mx-4 opacity-60">•</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
