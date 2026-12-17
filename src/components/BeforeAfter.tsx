"use client";

import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import type { Photo as PhotoT } from "@/config/site";
import Photo from "./Photo";

/** Comparação antes/depois por arraste ou teclado. */
export default function BeforeAfter({ before, after, label, className = "" }: { before: PhotoT; after: PhotoT; label: string; className?: string }) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const set = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={box}
      className={`relative select-none overflow-hidden touch-pan-y ${className}`}
      onPointerDown={(e) => { dragging.current = true; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); set(e.clientX); e.stopPropagation(); }}
      onPointerMove={(e) => dragging.current && set(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      data-nodrag
    >
      <Photo photo={after} className="!absolute inset-0" sizes="(min-width:1024px) 40vw, 90vw" showBrief={false} tone="dark" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Photo photo={before} className="!absolute inset-0" sizes="(min-width:1024px) 40vw, 90vw" showBrief={false} />
      </div>
      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">Antes</span>
      <span className="absolute right-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">Depois</span>
      <div className="absolute inset-y-0 w-px bg-white" style={{ left: `${pos}%` }}>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Comparar antes e depois — ${label}`}
          className="peer absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize opacity-0"
        />
        <span className="pointer-events-none absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-lg transition-transform peer-focus-visible:ring-2 peer-focus-visible:ring-accent-ink">
          <MoveHorizontal size={18} />
        </span>
      </div>
    </div>
  );
}
