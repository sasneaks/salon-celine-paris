import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  src?: string;
  alt?: string;
  ratio?: "square" | "portrait" | "landscape" | "wide" | "auto";
  className?: string;
  index?: number;
  priority?: boolean;
  sizes?: string;
  objectPosition?: string;
};

const RATIOS = {
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/9]",
  auto: "",
};

const TONES = [
  "bg-[#e8d5c4]",
  "bg-[#dcc7b3]",
  "bg-[#e6d3b8]",
  "bg-[#d4bfa8]",
  "bg-[#c9b39c]",
  "bg-[#dcc4b0]",
];

// If `src` is provided, render an optimized Next.js <Image>.
// Otherwise show a neutral placeholder (waiting for real photo).
export default function ImagePlaceholder({
  src,
  alt = "",
  ratio = "auto",
  className,
  index = 0,
  priority,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw",
  objectPosition = "center",
}: Props) {
  if (src) {
    return (
      <div
        className={cn(
          "relative overflow-hidden bg-background-alt",
          RATIOS[ratio],
          className
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
          style={{ objectPosition }}
        />
      </div>
    );
  }

  const tone = TONES[index % TONES.length];

  return (
    <div
      className={cn(
        "relative overflow-hidden flex items-center justify-center",
        tone,
        RATIOS[ratio],
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-black/5" />
      <ImageIcon
        size={28}
        strokeWidth={1}
        className="relative text-foreground/25"
        aria-hidden
      />
    </div>
  );
}
