import { ArrowRight, BadgeCheck, Dumbbell, Laptop, Play, ShieldCheck } from "lucide-react";
import { hero } from "@/config/site";
import Photo from "./Photo";

export function Spark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 0 C12.6 8 16 11.4 24 12 C16 12.6 12.6 16 12 24 C11.4 16 8 12.6 0 12 C8 11.4 11.4 8 12 0Z" fill="currentColor" />
    </svg>
  );
}

const factIcons = [ShieldCheck, Laptop, Dumbbell];

export default function Hero() {
  return (
    <section id="inicio" className="relative pt-[104px] lg:pt-[112px]" aria-labelledby="hero-title">
      <div className="container-x relative">
        {/* Linhas estruturais da referência */}
        <div className="pointer-events-none absolute left-[clamp(20px,4.4vw,64px)] top-6 hidden h-[calc(100%-40px)] w-px bg-line lg:block" aria-hidden />
        <Spark className="pointer-events-none absolute left-[calc(clamp(20px,4.4vw,64px)-7px)] top-[58%] hidden h-[14px] w-[14px] text-ink/70 lg:block" />

        <div className="grid items-end gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-4">
          {/* Texto */}
          <div className="relative z-10 pb-6 lg:pb-28 lg:pl-10">
            <p className="eyebrow hero-in" style={{ animationDelay: ".1s" }}>
              {hero.eyebrow.map((w, i) => (
                <span key={w} className="inline-flex items-center gap-2">
                  {i > 0 && <span className="text-ink/40" aria-hidden>·</span>}
                  {w}
                </span>
              ))}
            </p>

            <h1 id="hero-title" className="display mt-6 text-[clamp(46px,8.2vw,66px)] lg:text-[clamp(56px,5.4vw,80px)]" data-lines>
              {hero.title.map((l, i) => (
                <span key={l} className="split-line">
                  <span className="split-inner">
                    {l}
                    {i === hero.title.length - 1 && <> <span className="accent">{hero.titleAccent}</span></>}
                  </span>
                </span>
              ))}
            </h1>

            <p className="mt-7 max-w-[440px] text-[16px] leading-[1.6] text-ink-2/85 hero-in" style={{ animationDelay: ".35s" }}>
              {hero.lead}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5 hero-in" style={{ animationDelay: ".5s" }}>
              <a href="#contato" className="btn btn-dark" data-magnetic>
                Quero começar agora
                <span className="btn-dot"><ArrowRight size={17} /></span>
              </a>
              <a
                href="#metodologia"
                className="group inline-flex items-center gap-3 text-left"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white shadow-[0_10px_30px_-16px_rgb(18_18_18/0.4)] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-110">
                  <Play size={15} className="ml-0.5 fill-ink" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[13px] font-semibold uppercase tracking-[0.04em]">Conheça</span>
                  <span className="block text-[13px] text-muted">a metodologia</span>
                </span>
              </a>
            </div>
          </div>

          {/* Composição da foto */}
          <div className="relative mx-auto w-full max-w-[600px] lg:mx-0 lg:max-w-none">
            <div className="relative aspect-[4/4.6] w-full sm:aspect-[4/4.2]">
              {/* Foto fundida ao fundo: a máscara dissolve as bordas no fundo */}
              <div className="hero-photo hero-photo-in absolute -inset-x-[8%] -bottom-[6%] top-[-4%]">
                <Photo
                  photo={hero.photo}
                  className="h-full w-full"
                  priority
                  showBrief={false}
                  sizes="(min-width:1024px) 52vw, 100vw"
                  quality={92} mediaClass="object-[50%_10%] [filter:saturate(.8)_contrast(1.05)]"
                />
              </div>

              {/* Cartão flutuante superior direito */}
              <div className="frost !bg-white/90 absolute right-0 top-[16%] w-[150px] rounded-[20px] p-4 sm:w-[168px]" data-fade="18">
                <p className="text-[11px] font-semibold text-ink-2">Método AM</p>
                <p className="mt-1 font-display text-[34px] font-bold leading-none tracking-tight">
                  06<span className="ml-1 text-[12px] font-medium text-muted">etapas</span>
                </p>
                <div className="mt-3 flex h-10 items-end gap-[5px]" aria-hidden>
                  {[34, 46, 40, 62, 74, 100].map((h, i) => (
                    <span key={i} className="w-full rounded-[3px] bg-accent" style={{ height: `${h}%`, opacity: 0.35 + i * 0.12 }} />
                  ))}
                </div>
                <p className="mt-2 text-[10px] text-muted">da avaliação ao ajuste</p>
              </div>

              {/* Chip flutuante esquerdo */}
              <div className="frost !bg-white/90 absolute left-0 top-[52%] flex items-center gap-3 rounded-[18px] py-3 pl-3 pr-5 sm:left-[-2%]" data-fade="18">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-accent/50 text-accent-ink">
                  <BadgeCheck size={17} />
                </span>
                <span className="text-[12px] font-semibold leading-tight">
                  Treino
                  <br />
                  sob medida
                </span>
              </div>

              <Spark className="pointer-events-none absolute right-[3%] top-[5%] h-5 w-5 text-ink/70" />
              <Spark className="pointer-events-none absolute right-[8%] top-[64%] h-3 w-3 text-ink/50" />
            </div>
          </div>
        </div>

        {/* Faixa de fatos */}
        <div className="frost relative z-10 -mt-px grid grid-cols-1 divide-y divide-ink/5 rounded-[26px] px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:-mt-12 lg:rounded-[30px] lg:px-4" data-stagger>
          {hero.facts.map((f, i) => {
            const Icon = factIcons[i];
            return (
              <div key={f.label} className="flex items-center gap-4 py-5 sm:justify-center sm:px-4 lg:py-7">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-ink shadow-[0_8px_20px_-14px_rgb(18_18_18/0.5)]">
                  <Icon size={18} strokeWidth={1.7} />
                </span>
                <span>
                  <span className="block font-display text-[clamp(20px,2vw,28px)] font-bold leading-none tracking-tight">
                    {f.value}
                    {f.detail && <span className="ml-1.5 text-[0.62em] font-semibold text-accent-ink">{f.detail}</span>}
                  </span>
                  <span className="mt-1.5 block text-[12.5px] text-muted">{f.label}</span>
                </span>
              </div>
            );
          })}
        </div>

        {/* Indicador de rolagem */}
        <a
          href="#sobre"
          className="mx-auto mt-10 hidden flex-col items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-muted md:flex"
          aria-label="Rolar para a próxima seção"
        >
          Role
          <span className="relative block h-10 w-px overflow-hidden bg-ink/15">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_var(--ease-out-quart)_infinite] bg-ink" />
          </span>
        </a>
      </div>
    </section>
  );
}
