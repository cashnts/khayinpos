import Nav from "@/components/khayin/Nav";
import Hero from "@/components/khayin/Hero";
import PriceProblem from "@/components/khayin/PriceProblem";
import FeatureBento from "@/components/khayin/FeatureBento";
import WorkflowTabs from "@/components/khayin/WorkflowTabs";
import Calculator from "@/components/khayin/Calculator";
import Founder from "@/components/khayin/Founder";
import Pricing from "@/components/khayin/Pricing";
import Faq from "@/components/khayin/Faq";
import Footer, { FinalCta } from "@/components/khayin/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Nav />
      <main>
        <Hero />
        <PriceProblem />
        <FeatureBento />
        <WorkflowTabs />
        <Calculator />
        <Founder />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
