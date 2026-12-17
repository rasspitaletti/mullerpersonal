import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Method from "@/components/Method";
import Services from "@/components/Services";
import Results from "@/components/Results";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Instagram from "@/components/Instagram";
import Faq from "@/components/Faq";
import LeadForm from "@/components/LeadForm";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import Intro from "@/components/Intro";
import Motion from "@/components/Motion";
import ToastProvider from "@/components/Toast";

export default function Home() {
  return (
    <ToastProvider>
      <Intro />
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Method />
        <Services />
        <Results />
        <Gallery />
        <Testimonials />
        <Instagram />
        <Faq />
        <LeadForm />
        <CtaBanner />
      </main>
      <Footer />
      <WhatsAppFab />
      <Motion />
    </ToastProvider>
  );
}
