"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

declare global {
  interface Window { __lenis?: Lenis }
}

/** Rola até uma seção usando Lenis quando disponível. */
export function scrollToId(id: string) {
  if (id === "inicio" || id === "top") {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -72, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}

/**
 * Sistema de movimento por atributos:
 *  data-lines          → linhas já mascaradas (.split-line > .split-inner) sobem em sequência
 *  data-words          → texto quebrado em palavras mascaradas
 *  data-reveal         → imagem/moldura revelada por máscara (clip-path) com zoom de assentamento
 *  data-fade           → entrada curta em y + opacidade
 *  data-stagger        → filhos diretos entram em sequência
 *  data-draw           → linha desenhada (scaleX)
 *  data-parallax="n"   → deslocamento vertical sincronizado com a rolagem
 *  data-magnetic       → botão atraído pelo cursor
 */
export default function Motion() {
  // Âncoras internas (#id) rolam suave, com compensação do cabeçalho
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element).closest?.('a[href^="#"]');
      const id = a?.getAttribute("href")?.slice(1);
      if (!id) return;
      e.preventDefault();
      scrollToId(id);
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    if (reduce) {
      root.classList.remove("js-motion", "intro");
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const hasIntro = root.classList.contains("intro");
    const firstDelay = hasIntro ? 1.25 : 0.1;
    // Lê todas as posições de uma vez, antes de qualquer escrita de estilo (evita layout thrash)
    let seen: Set<Element> | null = null;
    const inView = (el: Element) => {
      if (!seen) {
        const vh = window.innerHeight;
        seen = new Set();
        document.querySelectorAll("[data-lines],[data-words],[data-reveal],[data-fade],[data-stagger]").forEach((n) => {
          if (n.getBoundingClientRect().top < vh) seen!.add(n);
        });
      }
      return seen.has(el);
    };
    const st = (el: Element, start = "top 88%") => ({ trigger: el, start, once: true });

    const ctx = gsap.context(() => {
      // Abertura com monograma
      if (hasIntro) {
        const tl = gsap.timeline({ onComplete: () => { root.classList.remove("intro"); sessionStorage.setItem("am-intro", "1"); } });
        tl.fromTo(".intro-path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.75, ease: "power2.inOut" })
          .fromTo(".intro-bar", { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power3.out" }, "-=0.15")
          .to(".intro-overlay", { yPercent: -100, duration: 0.7, ease: "expo.inOut" }, "+=0.1");
      }

      // Palavras
      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
        if (!el.dataset.splitDone) {
          const words = (el.textContent ?? "").trim().split(/\s+/);
          el.innerHTML = words.map((w) => `<span class="split-line" style="display:inline-block"><span class="split-inner">${w}</span></span>`).join(" ");
          el.dataset.splitDone = "1";
        }
      });

      gsap.utils.toArray<HTMLElement>("[data-lines], [data-words]").forEach((el) => {
        const inner = el.querySelectorAll(".split-inner");
        const isWords = el.hasAttribute("data-words");
        gsap.fromTo(inner, { yPercent: 110, y: 0 }, {
          yPercent: 0, duration: isWords ? 0.9 : 1.15, ease: "expo.out", stagger: isWords ? 0.025 : 0.09,
          delay: inView(el) ? firstDelay : 0, scrollTrigger: st(el),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const media = el.querySelector("[data-reveal-media]") ?? el.firstElementChild;
        const dir = el.dataset.reveal === "side" ? "inset(0 100% 0 0)" : "inset(100% 0 0 0)";
        const tl = gsap.timeline({ delay: inView(el) ? firstDelay + 0.15 : 0, scrollTrigger: st(el, "top 85%") });
        tl.fromTo(el, { clipPath: dir }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" });
        if (media) tl.fromTo(media, { scale: 1.18 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0.2);
      });

      gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
        gsap.fromTo(el, { autoAlpha: 0, y: Number(el.dataset.fade) || 24 }, {
          autoAlpha: 1, y: 0, duration: 1, ease: "power3.out",
          delay: inView(el) ? firstDelay + 0.35 : 0, scrollTrigger: st(el),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) => {
        gsap.fromTo(el.children, { autoAlpha: 0, y: 30 }, {
          autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08,
          delay: inView(el) ? firstDelay + 0.45 : 0, scrollTrigger: st(el),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((el) => {
        gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "expo.inOut", transformOrigin: el.dataset.draw || "left", scrollTrigger: st(el, "top 92%") });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amt = Number(el.dataset.parallax) || 0.12;
        gsap.fromTo(el, { yPercent: -amt * 50 }, {
          yPercent: amt * 50, ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });

    // Botões magnéticos (somente ponteiro fino)
    const cleanups: (() => void)[] = [];
    if (window.matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * 0.22);
          yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
        };
        const leave = () => { xTo(0); yTo(0); };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
      });
    }

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      ctx.revert();
      cleanups.forEach((c) => c());
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
      window.removeEventListener("load", refresh);
    };
  }, []);

  return null;
}
