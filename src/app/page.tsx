import { About } from "@/components/landing/about";
import { Contact } from "@/components/landing/contact";
import { FacilityGallery } from "@/components/landing/facility-gallery";
import { FamilyMessage } from "@/components/landing/family-message";
import { Footer } from "@/components/landing/footer";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Services } from "@/components/landing/services";
import { VisitSupport } from "@/components/landing/visit-support";
import { RevealObserver } from "@/components/landing/reveal-observer";
import { WhySa7wa } from "@/components/landing/why-sa7wa";
import "./landing.css";

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">انتقل إلى المحتوى</a>
      <Header />
      <RevealObserver />
      <main id="main-content">
        <Hero />
        <About />
        <VisitSupport />
        <Services />
        <WhySa7wa />
        <FacilityGallery />
        <FamilyMessage />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
