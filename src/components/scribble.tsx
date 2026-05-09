import { cn } from "@/lib/utils";

// Hand-drawn SVG elements — give the site a "made by humans" feel rather
// than a stock template look. All paths drawn by hand to avoid the typical
// AI-symmetric arc.

export function CircleScribble({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M30 50 C 30 20, 80 8, 130 12 C 175 16, 192 38, 188 60 C 182 84, 140 92, 90 88 C 45 84, 18 70, 22 48 C 24 36, 32 30, 38 28" />
    </svg>
  );
}

export function UnderlineScribble({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      className={cn(className)}
      aria-hidden
    >
      <path d="M4 11 C 40 6, 80 8, 120 6 C 160 4, 200 8, 216 11" />
      <path
        d="M14 14 C 50 12, 110 13, 180 12"
        opacity="0.5"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function ArrowScribble({
  className,
  rotation = 0,
}: {
  className?: string;
  rotation?: number;
}) {
  return (
    <svg
      viewBox="0 0 120 60"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ transform: `rotate(${rotation}deg)` }}
      className={className}
      aria-hidden
    >
      <path d="M5 30 C 25 28, 50 12, 80 22 C 95 27, 105 35, 112 42" />
      <path d="M112 42 L 100 32" />
      <path d="M112 42 L 95 44" />
    </svg>
  );
}

export function StarBurst({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 60"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className={className}
      aria-hidden
    >
      <path d="M30 5 L 30 22" />
      <path d="M30 38 L 30 55" />
      <path d="M5 30 L 22 30" />
      <path d="M38 30 L 55 30" />
      <path d="M12 12 L 22 22" />
      <path d="M38 38 L 48 48" />
      <path d="M48 12 L 38 22" />
      <path d="M22 38 L 12 48" />
    </svg>
  );
}

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M12 0 L 13.5 9.5 L 24 12 L 13.5 14.5 L 12 24 L 10.5 14.5 L 0 12 L 10.5 9.5 Z" />
    </svg>
  );
}

export function WaveDivider({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className={className}
      aria-hidden
    >
      <path d="M0 10 Q 25 2, 50 10 T 100 10 T 150 10 T 200 10 T 250 10 T 300 10 T 350 10 T 400 10" />
    </svg>
  );
}

export function Signature({ className }: { className?: string }) {
  // Stylized "Céline" handwritten signature
  return (
    <svg
      viewBox="0 0 240 80"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {/* C */}
      <path d="M30 28 C 18 28, 10 38, 12 48 C 14 58, 26 62, 36 58 C 40 56, 42 53, 44 50" />
      {/* é */}
      <path d="M50 38 C 56 35, 64 36, 66 42 C 67 46, 60 48, 54 47 M 52 47 C 53 53, 60 56, 68 52" />
      <path d="M58 30 L 62 26" strokeWidth="1.5" />
      {/* l */}
      <path d="M76 22 C 76 32, 74 50, 76 58" />
      {/* i */}
      <path d="M86 38 L 86 56" />
      <circle cx="86" cy="32" r="0.9" fill="currentColor" />
      {/* n */}
      <path d="M96 56 L 96 38 C 96 36, 102 35, 106 38 C 109 41, 110 48, 110 56" />
      {/* e */}
      <path d="M120 46 C 126 43, 134 44, 136 50 C 137 54, 130 56, 124 55 M 122 55 C 123 61, 130 64, 138 60" />
      {/* flourish */}
      <path
        d="M140 60 C 160 56, 190 54, 220 56"
        strokeWidth="1.2"
        opacity="0.7"
      />
    </svg>
  );
}
