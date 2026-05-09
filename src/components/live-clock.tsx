"use client";

import { useEffect, useState } from "react";

const DAYS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const MONTHS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];

type Status = {
  isOpen: boolean;
  message: string;
  closes?: string;
  opens?: string;
};

function getStatus(now: Date): Status {
  const h = now.getHours();
  const m = now.getMinutes();
  const minutes = h * 60 + m;

  // Salon ouvert tous les jours 10h - 19h
  const open = 10 * 60;
  const close = 19 * 60;

  if (minutes >= open && minutes < close) {
    const remaining = close - minutes;
    if (remaining < 60) {
      return {
        isOpen: true,
        message: "Ferme bientôt",
        closes: `dans ${remaining} min`,
      };
    }
    return {
      isOpen: true,
      message: "Ouvert maintenant",
      closes: "jusqu'à 19h",
    };
  }
  if (minutes < open) {
    const wait = open - minutes;
    if (wait < 60) {
      return {
        isOpen: false,
        message: "Ouvre bientôt",
        opens: `dans ${wait} min`,
      };
    }
    return {
      isOpen: false,
      message: "Fermé",
      opens: "ouvre à 10h",
    };
  }
  return {
    isOpen: false,
    message: "Fermé",
    opens: "ouvre demain 10h",
  };
}

export function useLiveTime() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  if (!now) return null;

  const day = DAYS[now.getDay()];
  const date = now.getDate();
  const month = MONTHS[now.getMonth()];
  const year = now.getFullYear();
  const hours = now.getHours().toString().padStart(2, "0");
  const minutes = now.getMinutes().toString().padStart(2, "0");

  return {
    day,
    date,
    month,
    year,
    time: `${hours}:${minutes}`,
    fullDate: `${day} ${date} ${month} ${year}`,
    shortDate: `${date} ${month}`,
    status: getStatus(now),
  };
}

export default function LiveClock({ className = "" }: { className?: string }) {
  const time = useLiveTime();
  if (!time) return null;
  return (
    <span className={className}>
      {time.fullDate} · {time.time}
    </span>
  );
}
