import { ArrowUpRight } from "lucide-react";
import { instagram, site } from "@/config/site";
import Heading from "./Heading";
import Photo from "./Photo";
import { InstagramIcon } from "./SocialIcons";

export default function Instagram() {
  return (
    <section className="relative py-24 lg:py-32" aria-labelledby="ig-title">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow" data-fade="12">{instagram.eyebrow}</p>
            <Heading id="ig-title" lines={instagram.title} accent={instagram.titleAccent} className="mt-5 text-[clamp(36px,4.2vw,62px)]" />
          </div>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-dark" data-fade data-magnetic>
            <InstagramIcon className="h-4 w-4" />
            {site.instagram.handle}
            <span className="btn-dot"><ArrowUpRight size={16} /></span>
          </a>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6" data-stagger>
          {instagram.highlights.map((h, i) => (
            <li key={h.label} className={i % 2 ? "lg:mt-10" : ""}>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="group block" aria-label={`Destaque ${h.label} no Instagram`}>
                <div className="relative aspect-[9/14] overflow-hidden rounded-[22px]">
                  <Photo photo={h.photo} className="h-full w-full" sizes="(min-width:1024px) 15vw, 45vw" showBrief={false} mediaClass="transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.07]" />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent opacity-80" aria-hidden />
                  <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-ink transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight size={14} /></span>
                  <span className="absolute inset-x-4 bottom-4 text-white">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">Destaque</span>
                    <span className="mt-1 block font-display text-[18px] font-semibold leading-tight">{h.label}</span>
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
