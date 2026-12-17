"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { services, site } from "@/config/site";
import { whatsappHref, openWhatsapp, hasWhatsappNumber } from "@/lib/whatsapp";
import Heading from "./Heading";
import Photo from "./Photo";
import { useToast } from "./Toast";

export default function Services() {
  const toast = useToast();

  const contact = async (e: React.MouseEvent, msg: string) => {
    if (hasWhatsappNumber()) return; // link direto já tem a mensagem
    e.preventDefault();
    const copied = await openWhatsapp(msg);
    if (copied) toast("Mensagem copiada. Cole no WhatsApp para enviar ao Arthur.");
  };

  return (
    <section id="consultoria" className="relative py-24 lg:py-36" aria-labelledby="serv-title">
      {/* Aba vertical, como na referência */}
      <div className="absolute left-0 top-1/2 hidden -translate-y-1/2 xl:block" aria-hidden>
        <div className="frost rounded-r-[14px] px-3 py-6 [writing-mode:vertical-rl] rotate-180 text-[10px] font-semibold uppercase tracking-[0.3em]">
          {site.role} · {site.region}
        </div>
      </div>

      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.6fr] lg:gap-14">
        <div className="lg:pt-10">
          <p className="eyebrow" data-fade="12">{services.eyebrow}</p>
          <Heading id="serv-title" lines={services.title} accent={services.titleAccent} className="mt-5 text-[clamp(38px,4.4vw,64px)]" />
          <p className="mt-6 max-w-[360px] text-[15.5px] leading-[1.65] text-muted" data-fade>{services.lead}</p>
          <a
            href="#contato"
            className="btn btn-ghost mt-9"
            data-fade
            data-magnetic
          >
            Quero ser aluno <span className="btn-dot"><ArrowUpRight size={16} /></span>
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-2" data-stagger>
          {services.items.map((s) => (
            <article key={s.id} className="frost group flex flex-col overflow-hidden rounded-[28px] p-3">
              <div className="relative aspect-[4/3.3] overflow-hidden rounded-[22px]">
                <Photo
                  photo={s.photo}
                  className="h-full w-full"
                  sizes="(min-width:768px) 32vw, 92vw"
                  mediaClass="transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] backdrop-blur">
                  {s.tag}
                </span>
                <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45">
                  <ArrowUpRight size={15} />
                </span>
              </div>
              <div className="flex flex-1 flex-col px-4 pb-4 pt-6">
                <h3 className="font-display text-[26px] font-bold leading-tight tracking-tight">{s.name}</h3>
                <p className="mt-3 text-[14.5px] leading-[1.6] text-ink-2/85">{s.description}</p>
                <p className="mt-5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">Para quem é</p>
                <p className="mt-1.5 text-[14px] leading-[1.55] text-ink-2/85">{s.forWho}</p>
                <ul className="mb-7 mt-5 space-y-2 border-t border-line pt-5">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-2.5 text-[13.5px]">
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-accent-soft text-accent-ink"><Check size={12} strokeWidth={2.5} /></span>
                      {b}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappHref(s.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => contact(e, s.whatsappMessage)}
                  className="btn btn-dark mt-auto w-full justify-between whitespace-nowrap !text-[12px]"
                >
                  {s.cta}
                  <span className="btn-dot"><ArrowUpRight size={16} /></span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
