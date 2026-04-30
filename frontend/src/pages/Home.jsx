import Hero from "@/sections/Hero";
import Problem from "@/sections/Problem";
import TrustGap from "@/sections/TrustGap";
import SystemOverview from "@/sections/SystemOverview";
import Services from "@/sections/Services";
import Pipeline3D from "@/sections/Pipeline3D";
import BeforeAfter from "@/sections/BeforeAfter";
import CaseStudies from "@/sections/CaseStudies";
import Industries from "@/sections/Industries";
import Founder from "@/sections/Founder";
import FinalCTA from "@/sections/FinalCTA";

export default function Home() {
  return (
    <div data-testid="home-page">
      <Hero />
      <Problem />
      <TrustGap />
      <SystemOverview />
      <Services />
      <Pipeline3D />
      <BeforeAfter />
      <CaseStudies />
      <Industries />
      <Founder />
      <FinalCTA />
    </div>
  );
}
