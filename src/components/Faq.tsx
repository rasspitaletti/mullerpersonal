"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faq } from "@/config/site";
import Heading from "./Heading";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative bg-paper py-24 lg:py-36" aria-labelledby="faq-title">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.5fr] lg:gap-20">
        <div>
          <p className="eyebrow" data-fade="12">{faq.eyebrow}</p>
          <Heading id="faq-title" lines={faq.title} className="mt-5 text-[clamp(38px,4.4vw,64px)]" />
        </div>
        <div className="border-t border-line" data-stagger>
          {faq.items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left lg:py-7"
                  >
                    <span className="flex items-baseline gap-5">
                      <span className="text-[12px] tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display text-[clamp(18px,1.7vw,24px)] font-semibold tracking-tight transition-colors group-hover:text-accent-ink">{f.q}</span>
                    </span>
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-[transform,background-color,color,border-color] duration-500 ease-[var(--ease-out-expo)] ${isOpen ? "rotate-45 border-ink bg-ink text-white" : "border-ink/20"}`}>
                      <Plus size={16} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-expo)] ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[620px] pb-7 pl-[42px] text-[15.5px] leading-[1.7] text-muted">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
