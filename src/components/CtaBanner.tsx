import { ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
import { whatsappHref } from "@/lib/whatsapp";
import { Monogram } from "./Logo";

export default function CtaBanner() {
  return (
    <section className="container-x py-10 lg:py-14" aria-label="Comece agora">
      <div className="relative overflow-hidden rounded-[28px] bg-ink text-white lg:rounded-[34px]" data-reveal>
        <div data-reveal-media className="absolute inset-0" aria-hidden>
          <div className="absolute inset-0" style={{ background: "radial-gradient(80% 120% at 78% 100%, #3b4a17 0%, #1b1f12 38%, #121212 70%)" }} />
          <div className="arch-line absolute bottom-0 right-[6%] h-[118%] w-[46%] !border-white/10" />
          <div className="arch-line absolute bottom-0 right-[14%] h-[86%] w-[30%] !border-white/10" />
          <Monogram className="absolute -bottom-[8%] right-[10%] w-[38%] max-w-[460px] opacity-[0.06]" tone="light" accent={false} />
        </div>
        <div className="relative grid gap-10 px-7 py-14 sm:px-12 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:px-16 lg:py-20">
          <div>
            <p className="eyebrow !text-white/80">Pronto para começar?</p>
            <h2 className="display mt-5 text-[clamp(36px,4.8vw,72px)]" data-lines>
              <span className="split-line"><span className="split-inner">Seu próximo nível</span></span>
              <span className="split-line"><span className="split-inner">começa <span className="text-[#9BC43A]">hoje.</span></span></span>
            </h2>
            <p className="mt-5 max-w-[420px] text-[15.5px] text-white/65">Dê o primeiro passo: conte seu objetivo e o Arthur retorna com o próximo passo.</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#contato" className="btn btn-light" data-magnetic>
                Quero ser aluno <span className="btn-dot"><ArrowRight size={16} /></span>
              </a>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn border border-white/25 text-white hover:border-white">
                WhatsApp <span className="btn-dot"><ArrowUpRight size={16} /></span>
              </a>
            </div>
          </div>
          <p className="text-[12px] uppercase tracking-[0.24em] text-white/45 lg:text-right">{site.cref}</p>
        </div>
      </div>
    </section>
  );
}
