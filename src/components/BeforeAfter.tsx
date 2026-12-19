"use client";

import { useRef } from "react";
import { MoveHorizontal } from "lucide-react";
import type { Photo as PhotoT } from "@/config/site";
import Photo from "./Photo";

/**
 * Comparação antes/depois por arraste ou teclado.
 * A posição vive numa variável CSS (--pos): arrastar não re-renderiza o React.
 * touch-action pan-y: no celular, arraste vertical rola a página; só o horizontal move o comparador.
 */
export default function BeforeAfter({ before, after, label, className = "" }: { before: PhotoT; after: PhotoT; label: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const rect = useRef<DOMRect | null>(null);

  const set = (p: number) => {
    const v = Math.min(100, Math.max(0, p));
    box.current?.style.setProperty("--pos", `${v}%`);
    if (range.current) range.current.value = String(Math.round(v));
  };
  const fromX = (x: number) => {
    const r = (rect.current ??= box.current!.getBoundingClientRect());
    set(((x - r.left) / r.width) * 100);
  };

  return (
    <div
      ref={box}
      style={{ "--pos": "50%" } as React.CSSProperties}
      className={`relative cursor-ew-resize select-none overflow-hidden [touch-action:pan-y] ${className}`}
      onPointerDown={(e) => {
        e.stopPropagation();
        rect.current = e.currentTarget.getBoundingClientRect(); // mede uma vez por arraste
        // No toque, esperar o movimento: um toque para rolar não deve pular o comparador
        if (e.pointerType !== "mouse") return;
        e.currentTarget.setPointerCapture(e.pointerId);
        fromX(e.clientX);
      }}
      onPointerMove={(e) => e.buttons & 1 && fromX(e.clientX)}
      onPointerUp={() => (rect.current = null)}
      onPointerCancel={() => (rect.current = null)}
      data-nodrag
    >
      <Photo photo={after} className="!absolute inset-0" sizes="(min-width:768px) 460px, 92vw" showBrief={false} tone="dark" />
      <div className="absolute inset-0 [clip-path:inset(0_calc(100%_-_var(--pos))_0_0)]">
        <Photo photo={before} className="!absolute inset-0" sizes="(min-width:768px) 460px, 92vw" showBrief={false} />
      </div>
      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">Antes</span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">Depois</span>
      <div className="absolute inset-y-0 left-[var(--pos)] w-px bg-white">
        <input
          ref={range}
          type="range"
          min={0}
          max={100}
          defaultValue={50}
          onChange={(e) => set(Number(e.target.value))}
          aria-label={`Comparar antes e depois — ${label}`}
          className="peer absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize opacity-0"
        />
        <span className="pointer-events-none absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-lg peer-focus-visible:ring-2 peer-focus-visible:ring-accent-ink">
          <MoveHorizontal size={18} />
        </span>
      </div>
    </div>
  );
}
