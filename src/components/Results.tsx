"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import { results, site, type Result } from "@/config/site";
import Heading from "./Heading";
import BeforeAfter from "./BeforeAfter";

const demo: Result = {
  name: "Exemplo de comparação",
  before: { src: null, alt: "Antes", brief: "" },
  after: { src: null, alt: "Depois", brief: "" },
};

/** Galeria horizontal com arraste (mouse) e rolagem nativa (toque). */
function useDragScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const s = useRef({ down: false, x: 0, left: 0 });
  return {
    ref,
    onPointerDown: (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse" || (e.target as HTMLElement).closest("[data-nodrag],button,a")) return;
      s.current = { down: true, x: e.clientX, left: ref.current!.scrollLeft };
    },
    onPointerMove: (e: React.PointerEvent) => {
      if (!s.current.down) return;
      ref.current!.scrollLeft = s.current.left - (e.clientX - s.current.x);
    },
    onPointerUp: () => (s.current.down = false),
    onPointerLeave: () => (s.current.down = false),
  };
}

export default function Results() {
  const items = results.items;
  const empty = items.length === 0;
  const drag = useDragScroll();
  const [zoom, setZoom] = useState<Result | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const by = (dir: 1 | -1) => drag.ref.current?.scrollBy({ left: dir * drag.ref.current.clientWidth * 0.7, behavior: "smooth" });
  const openZoom = (r: Result) => { setZoom(r); dialog.current?.showModal(); };

  return (
    <section id="resultados" className="relative overflow-hidden bg-ink py-24 text-white lg:py-36" aria-labelledby="res-title">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow !text-white" data-fade="12">{results.eyebrow}</p>
            <h2 id="res-title" className="display mt-5 text-[clamp(42px,6vw,96px)]" data-lines>
              {results.title.map((l, i) => (
                <span key={l} className="split-line"><span className="split-inner">{l}{i === results.title.length - 1 && <> <span className="text-[#9BC43A]">{results.titleAccent}</span></>}</span></span>
              ))}
            </h2>
          </div>
          <div className="max-w-[380px]">
            <p className="text-[15px] leading-[1.65] text-white/65" data-fade>{results.lead}</p>
            {!empty && (
              <div className="mt-6 hidden gap-2 md:flex">
                <button type="button" onClick={() => by(-1)} aria-label="Anterior" className="grid h-12 w-12 place-items-center rounded-full border border-white/20 transition-colors hover:bg-white hover:text-ink"><ArrowLeft size={18} /></button>
                <button type="button" onClick={() => by(1)} aria-label="Próximo" className="grid h-12 w-12 place-items-center rounded-full border border-white/20 transition-colors hover:bg-white hover:text-ink"><ArrowRight size={18} /></button>
              </div>
            )}
          </div>
        </div>
        <div className="mt-14 h-px origin-left bg-white/15" data-draw aria-hidden />
      </div>

      {empty ? (
        <div className="container-x mt-14 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="relative aspect-[4/3.6] overflow-hidden rounded-[28px]" data-reveal>
            <div data-reveal-media className="absolute inset-0">
              <BeforeAfter before={demo.before} after={demo.after} label="demonstração" className="h-full w-full" />
            </div>
          </div>
          <div data-stagger>
            <p className="font-display text-[clamp(24px,2.4vw,34px)] font-semibold leading-tight tracking-tight">
              As transformações dos alunos estão no destaque <span className="text-[#9BC43A]">“Evolução!”</span> do Instagram.
            </p>
            <p className="mt-5 max-w-[440px] text-[15px] leading-[1.65] text-white/60">
              Esta galeria recebe as fotos de antes e depois assim que cada aluno autorizar o uso. Arraste o comparador ao lado para ver como ficará.
            </p>
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-light mt-8" data-magnetic>
              Ver evoluções no Instagram <span className="btn-dot"><ArrowUpRight size={16} /></span>
            </a>
          </div>
        </div>
      ) : (
        <div
          ref={drag.ref}
          onPointerDown={drag.onPointerDown}
          onPointerMove={drag.onPointerMove}
          onPointerUp={drag.onPointerUp}
          onPointerLeave={drag.onPointerLeave}
          className="mt-14 flex flex-col gap-12 px-[clamp(20px,4.4vw,64px)] md:snap-x md:snap-mandatory md:scroll-px-[clamp(20px,4.4vw,64px)] md:flex-row md:gap-5 md:overflow-x-auto md:pb-4 md:[scrollbar-width:none] md:cursor-grab md:active:cursor-grabbing"
          data-stagger
        >
          {items.map((r) => (
            <figure key={r.name} className="w-full md:w-[460px] md:shrink-0 md:snap-start">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
                <BeforeAfter before={r.before} after={r.after} label={r.name} className="h-full w-full" />
                <button type="button" onClick={() => openZoom(r)} aria-label={`Ampliar ${r.name}`} className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-ink"><Maximize2 size={16} /></button>
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between gap-4">
                <span className="font-display text-[20px] font-semibold">{r.name}</span>
                {r.period && <span className="text-[12px] uppercase tracking-[0.14em] text-white/55">{r.period}</span>}
              </figcaption>
              {r.note && <p className="mt-1 text-[14px] text-white/60">{r.note}</p>}
            </figure>
          ))}
        </div>
      )}

      <dialog
        ref={dialog}
        onClose={() => setZoom(null)}
        className="m-auto w-[min(92vw,720px)] overflow-visible bg-transparent p-0 backdrop:bg-black/85"
      >
        {zoom && (
          <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
            <BeforeAfter before={zoom.before} after={zoom.after} label={zoom.name} className="h-full w-full" />
          </div>
        )}
        <button type="button" onClick={() => dialog.current?.close()} aria-label="Fechar" className="absolute -top-14 right-0 grid h-11 w-11 place-items-center rounded-full bg-white text-ink"><X size={18} /></button>
      </dialog>
    </section>
  );
}
