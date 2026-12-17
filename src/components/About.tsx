import { Repeat2, Target, UserRound } from "lucide-react";
import { about, site } from "@/config/site";
import Heading from "./Heading";
import Photo from "./Photo";
import { Spark } from "./Hero";

const icons = [UserRound, Repeat2, Target];

export default function About() {
  return (
    <section id="sobre" className="relative py-24 lg:py-36" aria-labelledby="sobre-title">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        {/* Imagem em arco */}
        <div className="relative order-2 lg:order-1">
          <div className="arch-line absolute -inset-x-[4%] -top-[6%] bottom-0 hidden sm:block" aria-hidden />
          <Spark className="absolute -left-[5%] top-[38%] hidden h-4 w-4 text-ink/60 sm:block" />
          <div className="relative aspect-[4/4.7] overflow-hidden rounded-t-[999px]" data-reveal>
            <Photo photo={about.photo} className="h-full w-full" sizes="(min-width:1024px) 45vw, 92vw" mediaClass="will-change-transform" />
          </div>
          <div className="frost absolute -right-2 bottom-[14%] w-[190px] rounded-[20px] p-4 sm:right-[-6%]" data-fade="20">
            <p className="text-[11px] font-semibold text-ink-2">Registro profissional</p>
            <p className="mt-1 font-display text-[22px] font-bold leading-tight tracking-tight">{site.cref.replace("CREF ", "")}</p>
            <svg viewBox="0 0 150 30" className="mt-2 w-full text-accent" aria-hidden>
              <path d="M0 26 C20 25 28 18 44 19 S70 9 88 12 S118 3 150 2" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
            <p className="mt-1 text-[10px] text-muted">CREF · São Paulo</p>
          </div>
        </div>

        {/* Texto */}
        <div className="order-1 lg:order-2">
          <p className="eyebrow" data-fade="12">{about.eyebrow}</p>
          <Heading id="sobre-title" lines={about.title} accent={about.titleAccent} className="mt-5 text-[clamp(40px,5vw,72px)]" />
          <div className="mt-8 max-w-[520px] space-y-4 text-[16px] leading-[1.65] text-ink-2/85">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 20)} data-fade>{p}</p>
            ))}
          </div>

          <ul className="mt-11 grid grid-cols-3 gap-4 sm:max-w-[520px]" data-stagger>
            {about.pillars.map((p, i) => {
              const Icon = icons[i];
              return (
                <li key={p.title} className="group text-center sm:text-left">
                  <span className="mx-auto grid h-[68px] w-[68px] place-items-center rounded-full bg-white shadow-[0_14px_30px_-20px_rgb(18_18_18/0.45)] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 sm:mx-0">
                    <Icon size={24} strokeWidth={1.5} />
                  </span>
                  <span className="mt-3 block text-[13px] font-semibold">{p.title}</span>
                  <span className="mt-1 hidden text-[12.5px] leading-snug text-muted sm:block">{p.text}</span>
                </li>
              );
            })}
          </ul>

          <div className="mt-11 border-t border-line pt-6">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[12.5px] font-medium text-ink-2" data-stagger>
              {about.credentials.map((c) => (
                <li key={c} className="inline-flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-accent" aria-hidden />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
