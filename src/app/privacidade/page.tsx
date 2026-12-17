import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import Logo from "@/components/Logo";

export const metadata: Metadata = { title: "Política de Privacidade", alternates: { canonical: "/privacidade" } };

export default function Privacidade() {
  return (
    <main className="container-x max-w-[820px] py-16 lg:py-24">
      <Link href="/" aria-label="Voltar ao site"><Logo /></Link>
      <h1 className="display mt-14 text-[clamp(38px,5vw,64px)]">Política de <span className="accent">Privacidade</span></h1>
      <div className="mt-10 space-y-6 text-[15.5px] leading-[1.75] text-ink-2/90">
        <p>Esta política explica como {site.name} ({site.role}, {site.cref}) trata os dados enviados pelo formulário deste site, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p>
        <h2 className="font-display text-[22px] font-semibold text-ink">Dados coletados</h2>
        <p>Nome, WhatsApp, e-mail, idade, cidade, objetivo, nível de experiência, modalidade desejada e mensagem — informados voluntariamente por você.</p>
        <h2 className="font-display text-[22px] font-semibold text-ink">Finalidade</h2>
        <p>Os dados são usados exclusivamente para entrar em contato sobre o acompanhamento solicitado. Não são vendidos nem compartilhados para fins de marketing de terceiros.</p>
        <h2 className="font-display text-[22px] font-semibold text-ink">Armazenamento e terceiros</h2>
        <p>O envio por e-mail é processado pelo serviço Resend. Se você optar pelo WhatsApp, a mensagem é enviada pelo próprio aplicativo, sujeita à política do WhatsApp. Este site não usa cookies de rastreamento.</p>
        <h2 className="font-display text-[22px] font-semibold text-ink">Seus direitos</h2>
        <p>Você pode pedir acesso, correção ou exclusão dos seus dados a qualquer momento pelo <a className="underline" href={site.instagram.url}>Instagram</a> ou WhatsApp do Arthur.</p>
        <p className="text-[13px] text-muted">Última atualização: dezembro de 2026.</p>
      </div>
    </main>
  );
}
