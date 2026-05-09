"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
};

export default function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect reduced-motion: reveal immediately
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
          obs.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -10% 0px" }
    );
    obs.observe(el);

    // Safety net: reveal after 1.5s even if observer never fires
    // (handles edge cases like prerender screenshots, no-scroll layouts, etc.)
    const safety = setTimeout(() => {
      setVisible(true);
      obs.disconnect();
    }, 1500 + delay);

    return () => {
      obs.disconnect();
      clearTimeout(safety);
    };
  }, [delay]);

  const Component = Tag as React.ElementType;
  return (
    <Component ref={ref} className={cn("reveal", visible && "in-view", className)}>
      {children}
    </Component>
  );
}
