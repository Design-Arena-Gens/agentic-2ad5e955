import { CallToAction } from "../components/CallToAction";
import { FAQSection } from "../components/FAQSection";
import { FeatureGrid } from "../components/FeatureGrid";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { PartnerMarquee } from "../components/PartnerMarquee";
import { PricingSection } from "../components/PricingSection";
import { Testimonials } from "../components/Testimonials";
import { Footer } from "../components/Footer";

export default function Page() {
  return (
    <main>
      <div className="blur-blob" style={{ top: "140px", right: "-60px" }} />
      <div className="blur-blob" style={{ bottom: "-120px", left: "-40px" }} />
      <Header />
      <Hero />
      <PartnerMarquee />
      <FeatureGrid />
      <PricingSection />
      <Testimonials />
      <FAQSection />
      <CallToAction />
      <Footer />
    </main>
  );
}
