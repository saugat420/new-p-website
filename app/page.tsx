import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BenefitsSection } from "@/sections/benefits-section";
import { CaseStudiesSection } from "@/sections/case-studies-section";
import { FaqSection } from "@/sections/faq-section";
import { FinalCtaSection } from "@/sections/final-cta-section";
import { HeroSection } from "@/sections/hero-section";
import { ProblemSection } from "@/sections/problem-section";
import { ProcessSection } from "@/sections/process-section";
import { ServicesSection } from "@/sections/services-section";
import { SocialProofSection } from "@/sections/social-proof-section";
import { SolutionSection } from "@/sections/solution-section";
import { TestimonialsSection } from "@/sections/testimonials-section";

export default function Home() {
  return (
    <div className="relative overflow-x-clip bg-slate-950">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#020617_0%,#020617_35%,#07101f_100%)]" />
      <SiteHeader />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <ServicesSection />
        <SocialProofSection />
        <CaseStudiesSection />
        <TestimonialsSection />
        <ProcessSection />
        <BenefitsSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </div>
  );
}
