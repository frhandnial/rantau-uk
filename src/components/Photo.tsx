import Image from "next/image";
import type { ComponentType, ReactNode } from "react";
import { imageSrc } from "@/lib/content";

export type IconType = ComponentType<{ className?: string; strokeWidth?: number }>;

type PhotoProps = {
  /** File name in public/images without the extension, e.g. "festival-wau". */
  name: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  /** 85 for the big wallpapers, so they stay crisp. */
  quality?: 75 | 85;
  className?: string;
  /** Shown when the picture has not been added yet. */
  fallback: ReactNode;
};

/** A picture that fills its (relative) parent, or a designed fallback if the file is missing. */
export function Photo({ name, alt, sizes, preload = false, quality = 75, className = "", fallback }: PhotoProps) {
  const src = imageSrc(name);
  if (!src) return <>{fallback}</>;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      quality={quality}
      preload={preload}
      loading={preload ? "eager" : "lazy"}
      fetchPriority={preload ? "high" : "auto"}
      className={`object-cover ${className}`}
    />
  );
}

const tones = {
  sun: "bg-[linear-gradient(140deg,#ffe38a,#f5c400)] text-navy",
  hibiscus: "bg-[linear-gradient(140deg,#d63a50,#8e1223)] text-mist",
  navy: "bg-[linear-gradient(140deg,#2a3375,#0b1033)] text-sun",
  leaf: "bg-[linear-gradient(140deg,#4e8c6a,#24543d)] text-mist",
  peach: "bg-[linear-gradient(140deg,#f8d3a6,#f2a776)] text-navy",
} as const;

export type Tone = keyof typeof tones;

/** Decorative stand-in for a missing picture: a tinted songket panel with an icon. */
export function PhotoFallback({
  icon: Icon,
  tone = "navy",
  watermark,
  iconClassName = "size-16",
}: {
  icon: IconType;
  tone?: Tone;
  watermark?: string;
  iconClassName?: string;
}) {
  return (
    <div aria-hidden="true" className={`absolute inset-0 grid place-items-center overflow-hidden ${tones[tone]}`}>
      <div className={`absolute inset-0 ${tone === "sun" || tone === "peach" ? "songket-tile-light" : "songket-tile"}`} />
      {watermark ? (
        <span className="absolute -bottom-6 -right-2 font-display text-[7rem] leading-none font-bold opacity-15 select-none">
          {watermark}
        </span>
      ) : null}
      <Icon className={`relative ${iconClassName}`} strokeWidth={1.4} />
    </div>
  );
}
