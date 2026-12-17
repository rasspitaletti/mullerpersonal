"use client";

import { useEffect, useRef, useState } from "react";
import { method } from "@/config/site";
import Heading from "./Heading";
import Photo from "./Photo";

export default function Method() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-48% 0px -48% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="metodologia" className="relative bg-paper py-24 lg:py-36" aria-labelledby="met-title">
      <div className="container-x grid gap-14 lg:grid-cols-[0.92fr_1fr] lg:gap-24">
        {/* Coluna fixa */}
        <div className="lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)] lg:self-start">
          <p className="eyebrow" data-fade="12">{method.eyebrow}</p>
          <Heading id="met-title" lines={method.title} accent={method.titleAccent} className="mt-5 text-[clamp(38px,4.6vw,68px)]" />

          <div className="relative mt-10 hidden aspect-[4/3.4] overflow-hidden rounded-[28px] lg:block" data-reveal>
            <div data-reveal-media className="absolute inset-0">
              {method.steps.map((s, i) => (
                <div
                  key={s.title}
                  className="absolute inset-0 transition-[clip-path,transform] duration-[1100ms] ease-[var(--ease-out-expo)]"
                  style={{
                    clipPath: i <= active ? "inset(0 0 0 0)" : "inset(100% 0 0 0)",
                    transform: i === active ? "scale(1)" : "scale(1.06)",
                    zIndex: i,
                  }}
                  aria-hidden={i !== active}
                >
                  <Photo photo={s.photo} className="h-full w-full" sizes="40vw" />
                </div>
              ))}
            </div>
            <div className="absolute left-5 top-5 z-10 flex items-center gap-3 rounded-full bg-white/85 px-4 py-2 text-[12px] font-semibold backdrop-blur">
              <span className="tabular-nums text-accent-ink">{String(active + 1).padStart(2, "0")}</span>
              <span className="h-3 w-px bg-ink/20" />
              <span>{method.steps[active].title}</span>
            </div>
            <div className="absolute inset-x-5 bottom-5 z-10 flex gap-1.5" aria-hidden>
              {method.steps.map((_, i) => (
                <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/50">
                  <span className="block h-full origin-left bg-ink transition-transform duration-700 ease-[var(--ease-out-expo)]" style={{ transform: `scaleX(${i <= active ? 1 : 0})` }} />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Etapas */}
        <ol className="relative">
          {method.steps.map((s, i) => (
            <li
              key={s.title}
              data-i={i}
              ref={(el) => { refs.current[i] = el; }}
              className="relative py-10 lg:flex lg:min-h-[52vh] lg:flex-col lg:justify-center lg:py-14"
            >
              <span className="absolute inset-x-0 top-0 h-px bg-line" aria-hidden />
              <span className="absolute left-0 top-0 h-px w-full origin-left bg-ink" data-draw aria-hidden />
              <div className="flex items-start gap-6 sm:gap-10">
                <span
                  className={`font-display text-[clamp(56px,7vw,112px)] font-bold leading-[0.85] tracking-[-0.05em] transition-colors duration-700 ${
                    active === i ? "text-ink" : "text-ink/12 lg:text-ink/12"
                  }`}
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="pt-1 sm:pt-3">
                  <h3 className="font-display text-[clamp(22px,2.2vw,32px)] font-semibold leading-tight tracking-tight">{s.title}</h3>
                  <p className="mt-3 max-w-[420px] text-[15.5px] leading-[1.65] text-muted">{s.text}</p>
                </div>
              </div>
              <div className="mt-7 aspect-[16/10] overflow-hidden rounded-[22px] lg:hidden" data-reveal>
                <Photo photo={s.photo} className="h-full w-full" sizes="92vw" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
