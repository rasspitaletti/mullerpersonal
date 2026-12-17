import { ArrowUp } from "lucide-react";
import { site } from "@/config/site";
import { whatsappHref } from "@/lib/whatsapp";
import Logo from "./Logo";
import { InstagramIcon, WhatsappIcon } from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="relative pb-10 pt-16 lg:pt-20">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <Logo />
          <nav aria-label="Rodapé">
            <ul className="flex flex-wrap gap-x-7 gap-y-3 text-[13.5px] text-ink-2">
              {site.nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="link-u">{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-3">
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 transition-colors hover:bg-ink hover:text-white">
              <InstagramIcon className="h-[18px] w-[18px]" />
            </a>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 transition-colors hover:bg-ink hover:text-white">
              <WhatsappIcon className="h-[18px] w-[18px]" />
            </a>
            <a href="#inicio" aria-label="Voltar ao topo" className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white transition-transform hover:-translate-y-0.5">
              <ArrowUp size={17} />
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-4 border-t border-line pt-6 text-[12.5px] text-muted md:pr-20 md:grid-cols-[1fr_auto_auto] md:items-center md:gap-10">
          <p>© {new Date().getFullYear()} {site.name} · {site.role} · {site.cref}</p>
          <a href="/privacidade" className="link-u w-fit">Política de Privacidade</a>
          <p className="flex items-center gap-4 font-semibold text-ink">
            <span className="h-px w-14 bg-accent" aria-hidden /> Disciplina hoje. Resultado sempre.
          </p>
        </div>
      </div>
    </footer>
  );
}
