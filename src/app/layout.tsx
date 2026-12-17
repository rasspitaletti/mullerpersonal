import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-inter-tight", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · ${site.role} | Treino personalizado e consultoria online`, template: `%s · ${site.name}` },
  description: site.description,
  keywords: ["personal trainer", "Arthur Muller", "consultoria online", "personal presencial", "treino personalizado", "São Paulo"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: `${site.name} · ${site.role}`,
    title: `${site.name} · ${site.role}`,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: `${site.name} · ${site.role}`, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#ececec", width: "device-width", initialScale: 1 };

// Marca o documento antes da pintura: ativa estados iniciais de animação e a abertura (1ª visita).
const boot = `(function(){try{var d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('js-motion');if(!sessionStorage.getItem('am-intro'))d.classList.add('intro');setTimeout(function(){d.classList.remove('intro')},4000)}catch(e){}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: `${site.name} · ${site.role}`,
  description: site.description,
  url: site.url,
  image: `${site.url}/opengraph-image`,
  areaServed: site.region,
  sameAs: [site.instagram.url],
  founder: { "@type": "Person", name: site.name, jobTitle: site.role, identifier: site.cref, sameAs: [site.instagram.url] },
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Personal presencial" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Consultoria online" } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${interTight.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
