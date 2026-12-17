"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gallery } from "@/config/site";
import Heading from "./Heading";
import Photo from "./Photo";

// Proporções e deslocamentos variados para composição editorial
const layout = [
  { w: "w-[260px] lg:w-[21vw]", y: "lg:mt-0" },
  { w: "w-[260px] lg:w-[24vw]", y: "lg:mt-[10vh]" },
  { w: "w-[260px] lg:w-[19vw]", y: "lg:mt-[3vh]" },
  { w: "w-[260px] lg:w-[23vw]", y: "lg:mt-[12vh]" },
  { w: "w-[260px] lg:w-[20vw]", y: "lg:mt-[2vh]" },
  { w: "w-[260px] lg:w-[22vw]", y: "lg:mt-[8vh]" },
];

export default function Gallery() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const t = track.current!;
      const dist = () => t.scrollWidth - window.innerWidth;
      const tween = gsap.to(t, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: () => `+=${dist()}`, scrub: 0.8, pin: true, invalidateOnRefresh: true },
      });
      // profundidade: cada imagem desliza em velocidade própria
      t.querySelectorAll<HTMLElement>("[data-depth]").forEach((el) => {
        gsap.fromTo(el, { xPercent: -3 }, { xPercent: 3, ease: "none", scrollTrigger: { trigger: el, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} className="relative overflow-hidden py-24 lg:flex lg:h-screen lg:items-center lg:py-0" aria-labelledby="gal-title">
      <div ref={track} className="flex w-max items-start gap-5 px-[clamp(20px,4.4vw,64px)] max-lg:w-full max-lg:snap-x max-lg:snap-mandatory max-lg:overflow-x-auto max-lg:[scrollbar-width:none] lg:gap-[3vw]">
        <div className="w-[82vw] shrink-0 snap-start self-center sm:w-[420px] lg:w-[30vw] lg:pr-[3vw]">
          <p className="eyebrow" data-fade="12">{gallery.eyebrow}</p>
          <Heading id="gal-title" lines={gallery.title} accent={gallery.titleAccent} className="mt-5 text-[clamp(38px,4.4vw,68px)]" />
          <p className="mt-6 max-w-[340px] text-[15px] leading-[1.65] text-muted" data-fade>
            Arthur em ação: orientação de exercícios, correção de movimento e o dia a dia com os alunos.
          </p>
          <p className="mt-8 hidden items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-muted lg:flex">
            <span className="h-px w-10 bg-ink/30" /> Continue rolando
          </p>
        </div>
        {gallery.items.map((p, i) => {
          const l = layout[i % layout.length];
          return (
            <figure key={i} className={`group shrink-0 snap-start ${l.w} ${l.y}`}>
              <div className="relative aspect-[3/4] max-h-[64vh] overflow-hidden rounded-[24px]" data-reveal>
                <div data-reveal-media className="absolute inset-0">
                  <div data-depth className="absolute inset-0 scale-[1.07]">
                    <Photo photo={p} className="h-full w-full" sizes="(min-width:1024px) 34vw, 80vw" mediaClass="transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]" />
                  </div>
                </div>
              </div>
              <figcaption className="mt-3 flex items-center gap-3 text-[12px] text-muted">
                <span className="tabular-nums text-ink">{String(i + 1).padStart(2, "0")}</span>
                <span className="h-px w-6 bg-ink/25" />
                {p.alt}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
