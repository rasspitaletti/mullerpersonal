"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
import Logo from "./Logo";
import { scrollToId } from "./Motion";

export default function Header() {
  const [active, setActive] = useState("inicio");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    site.nav.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  useEffect(() => {
    const l = window.__lenis;
    if (open) { l?.stop(); document.body.style.overflow = "hidden"; }
    else { l?.start(); document.body.style.overflow = ""; }
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollToId(id), open ? 350 : 0);
  };

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent" ref={bar} style={{ transform: "scaleX(0)" }} aria-hidden />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          scrolled && !open ? "bg-bg/75 shadow-[0_1px_0_rgb(18_18_18/0.06)] backdrop-blur-xl" : ""
        }`}
      >
        <div className={`container-x flex items-center justify-between transition-[height] duration-500 ${scrolled ? "h-[68px]" : "h-[84px]"}`}>
          <a href="#inicio" onClick={go("inicio")} aria-label="Arthur Muller — início" className="relative z-[70]">
            <Logo tone={open ? "light" : "dark"} />
          </a>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-8 text-[13.5px] text-ink-2">
              {site.nav.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={go(n.id)}
                    aria-current={active === n.id ? "true" : undefined}
                    className={`link-u transition-colors ${active === n.id ? "font-semibold text-ink" : "hover:text-ink"}`}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a href="#contato" onClick={go("contato")} className="btn btn-light hidden !h-11 !pl-5 !text-[11.5px] sm:inline-flex" data-magnetic>
              Quero ser aluno
              <span className="btn-dot !h-8 !w-8"><ArrowUpRight size={15} /></span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className={`relative z-[70] grid h-11 w-11 place-items-center rounded-full transition-colors lg:hidden ${open ? "bg-white text-ink" : "bg-ink text-white"}`}
            >
              <span className="relative block h-3 w-4">
                <span className={`absolute left-0 top-0 h-[1.5px] w-4 bg-current transition-transform duration-500 ease-[var(--ease-out-expo)] ${open ? "translate-y-[5px] rotate-45" : ""}`} />
                <span className={`absolute bottom-0 left-0 h-[1.5px] w-4 bg-current transition-transform duration-500 ease-[var(--ease-out-expo)] ${open ? "-translate-y-[5.5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[48] bg-ink text-white transition-[clip-path] duration-700 ease-[var(--ease-out-expo)] lg:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="container-x flex h-full flex-col pb-10 pt-28">
          <ul className="flex-1 space-y-1">
            {site.nav.map((n, i) => (
              <li key={n.id} className="overflow-hidden">
                <a
                  href={`#${n.id}`}
                  onClick={go(n.id)}
                  className={`flex items-baseline gap-4 py-2 font-display text-[clamp(34px,9vw,56px)] font-semibold tracking-tight transition-[transform,opacity] duration-700 ease-[var(--ease-out-expo)] ${
                    open ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                  } ${active === n.id ? "text-white" : "text-white/55"}`}
                  style={{ transitionDelay: open ? `${120 + i * 45}ms` : "0ms" }}
                >
                  <span className="text-[11px] font-medium tracking-[0.2em] text-[#9BC43A]">0{i + 1}</span>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className={`flex flex-wrap items-end justify-between gap-6 border-t border-white/10 pt-6 text-sm text-white/60 transition-opacity duration-700 ${open ? "opacity-100 delay-500" : "opacity-0"}`}>
            <div>
              <p>{site.cref}</p>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="text-white">{site.instagram.handle}</a>
            </div>
            <a href="#contato" onClick={go("contato")} className="btn btn-light !h-12">
              Quero ser aluno <span className="btn-dot !h-9 !w-9"><ArrowUpRight size={15} /></span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
