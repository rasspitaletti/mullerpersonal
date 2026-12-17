"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { testimonials, site } from "@/config/site";
import Heading from "./Heading";
import Photo from "./Photo";

export default function Testimonials() {
  const items = testimonials.items;
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => (v + d + items.length) % items.length);

  return (
    <section id="depoimentos" className="relative py-24 lg:py-36" aria-labelledby="dep-title">
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.4fr] lg:gap-20">
        <div>
          <p className="eyebrow" data-fade="12">{testimonials.eyebrow}</p>
          <Heading id="dep-title" lines={testimonials.title} accent={testimonials.titleAccent} className="mt-5 text-[clamp(38px,4.4vw,64px)]" />
        </div>

        {items.length === 0 ? (
          <div className="relative border-l border-line pl-8 lg:pl-14" data-stagger>
            <span className="font-display text-[120px] font-bold leading-[0.6] text-accent/40" aria-hidden>“</span>
            <p className="mt-4 max-w-[620px] font-display text-[clamp(24px,2.6vw,38px)] font-medium leading-[1.25] tracking-tight">
              Os relatos dos alunos estão reunidos nos destaques <span className="accent">“Alunos!”</span> e <span className="accent">“Alunas!”</span> do Instagram do Arthur.
            </p>
            <p className="mt-6 max-w-[480px] text-[15px] leading-[1.65] text-muted">
              Esta seção exibirá depoimentos escritos, com nome e foto, assim que cada aluno autorizar a publicação.
            </p>
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-9" data-magnetic>
              Ver relatos no Instagram <span className="btn-dot"><ArrowUpRight size={16} /></span>
            </a>
          </div>
        ) : (
          <div className="relative border-l border-line pl-8 lg:pl-14">
            <div className="grid">
              {items.map((t, k) => (
                <figure
                  key={t.name}
                  aria-hidden={k !== i}
                  className={`[grid-area:1/1] transition-[opacity,transform,filter] duration-700 ease-[var(--ease-out-expo)] ${
                    k === i ? "opacity-100 blur-0" : "pointer-events-none translate-y-4 opacity-0 blur-[6px]"
                  }`}
                >
                  <blockquote className="font-display text-[clamp(24px,2.6vw,38px)] font-medium leading-[1.25] tracking-tight">“{t.quote}”</blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    {t.photo && <Photo photo={t.photo} className="h-14 w-14 rounded-full" sizes="56px" showBrief={false} />}
                    <span>
                      <span className="block font-semibold">{t.name}</span>
                      {t.detail && <span className="block text-[13px] text-muted">{t.detail}</span>}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-10 flex items-center gap-4">
              <button type="button" onClick={() => go(-1)} aria-label="Depoimento anterior" className="grid h-12 w-12 place-items-center rounded-full bg-white shadow-sm transition-transform hover:-translate-x-0.5"><ArrowLeft size={18} /></button>
              <button type="button" onClick={() => go(1)} aria-label="Próximo depoimento" className="grid h-12 w-12 place-items-center rounded-full bg-white shadow-sm transition-transform hover:translate-x-0.5"><ArrowRight size={18} /></button>
              <span className="ml-2 text-[13px] tabular-nums text-muted">{String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
