import Image from "next/image";
import type { Photo as PhotoT } from "@/config/site";
import { Monogram } from "./Logo";

type Props = {
  photo: PhotoT;
  className?: string;
  sizes?: string;
  priority?: boolean;
  tone?: "light" | "dark";
  /** Classe aplicada à mídia interna (para zoom/parallax). */
  mediaClass?: string;
  showBrief?: boolean;
  quality?: number;
};

/**
 * Foto real quando `src` existe; caso contrário, moldura de espera com a
 * especificação da foto que deve ser enviada. Nunca usa banco de imagens.
 */
export default function Photo({ photo, className = "", sizes = "100vw", priority, tone = "light", mediaClass = "", showBrief = true, quality }: Props) {
  if (photo.src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} quality={quality} className={`object-cover ${mediaClass}`} data-reveal-media />
      </div>
    );
  }
  const dark = tone === "dark";
  return (
    <div
      role="img"
      aria-label={`${photo.alt} (foto a ser enviada)`}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        data-reveal-media
        className={`absolute inset-0 ${mediaClass}`}
        style={{
          background: dark
            ? "radial-gradient(120% 80% at 70% 10%, #3a3a3a 0%, #1a1a1a 55%, #111 100%)"
            : "radial-gradient(120% 90% at 65% 0%, #ffffff 0%, #e9e9e8 48%, #d9d9d7 100%)",
        }}
      >
        <div className={`absolute left-1/2 top-[14%] aspect-[3/4] w-[62%] -translate-x-1/2 arch-line ${dark ? "!border-white/10" : ""}`} />
        <Monogram className={`absolute left-1/2 top-1/2 w-[34%] max-w-[180px] -translate-x-1/2 -translate-y-1/2 ${dark ? "opacity-[0.07]" : "opacity-[0.06]"}`} tone={dark ? "light" : "dark"} accent={false} />
      </div>
      {showBrief && (
        <div className={`absolute inset-x-0 bottom-0 flex items-end gap-2 p-4 text-[10.5px] leading-snug tracking-wide ${dark ? "text-white/45" : "text-ink/45"}`}>
          <span className={`mt-[3px] inline-block h-1.5 w-1.5 shrink-0 rounded-full ${dark ? "bg-white/30" : "bg-ink/25"}`} />
          <span className="max-w-[34ch]">Foto pendente — {photo.brief}</span>
        </div>
      )}
    </div>
  );
}
