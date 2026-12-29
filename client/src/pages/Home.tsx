import { lazy, Suspense } from "react";
import Nav from "@/components/khayin/Nav";
import Hero from "@/components/khayin/Hero";
import Footer from "@/components/khayin/Footer";

// Below-the-fold sections load as separate chunks so the hero (and the
// first paint) isn't blocked on the whole page. Each still renders in
// place — the min-height keeps the layout from jumping while it loads.
const PriceProblem = lazy(() => import("@/components/khayin/PriceProblem"));
const FeatureBento = lazy(() => import("@/components/khayin/FeatureBento"));
const WorkflowTabs = lazy(() => import("@/components/khayin/WorkflowTabs"));
const Calculator = lazy(() => import("@/components/khayin/Calculator"));
const Founder = lazy(() => import("@/components/khayin/Founder"));
const Pricing = lazy(() => import("@/components/khayin/Pricing"));
const Faq = lazy(() => import("@/components/khayin/Faq"));
const FinalCta = lazy(() =>
  import("@/components/khayin/Footer").then((m) => ({ default: m.FinalCta })),
);

function Section({ children, minH }: { children: React.ReactNode; minH: string }) {
  return (
    <Suspense fallback={<div style={{ minHeight: minH }} aria-hidden />}>
      {children}
    </Suspense>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Nav />
      <main>
        <Hero />
        <Section minH="420px"><PriceProblem /></Section>
        <Section minH="560px"><FeatureBento /></Section>
        <Section minH="520px"><WorkflowTabs /></Section>
        <Section minH="560px"><Calculator /></Section>
        <Section minH="480px"><Founder /></Section>
        <Section minH="640px"><Pricing /></Section>
        <Section minH="520px"><Faq /></Section>
        <Section minH="360px"><FinalCta /></Section>
      </main>
      <Footer />
    </div>
  );
}
