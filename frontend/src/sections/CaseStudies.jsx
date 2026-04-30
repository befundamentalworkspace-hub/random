import Reveal from "@/components/Reveal";
import { ArrowUpRight } from "lucide-react";

export const CASE_STUDIES = [
  {
    tag: "Healthcare · Premium Dental",
    title: "From 9 enquiries/month to a 3-week waitlist.",
    metric: "3.4×",
    metricLabel: "qualified enquiry growth in 90 days",
    image: "https://images.unsplash.com/photo-1734094546615-045bf5f7ea0e?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
    summary: "Repositioned a high-end dental practice around outcomes, rebuilt the enquiry surface, and installed a same-day human follow-up. Spend stayed flat.",
  },
  {
    tag: "Legal · Boutique Litigation",
    title: "Replacing referrals with a pipeline that compounds.",
    metric: "₹4.6Cr",
    metricLabel: "in retained mandates within 6 months",
    image: "https://images.pexels.com/photos/10620268/pexels-photo-10620268.jpeg?auto=compress&w=1200",
    summary: "Built a positioning frame around a single area of expertise, paired with a content engine and CRM-driven follow-up. Inbound replaced cold pitching.",
  },
  {
    tag: "Real Estate · Luxury Residences",
    title: "Selling 32 units before launch, without a hoarding.",
    metric: "32",
    metricLabel: "pre-launch sales via private pipeline",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    summary: "Designed a private invitation funnel with editorial collateral and curated walkthroughs. Conversion was driven by trust, not hype.",
  },
  {
    tag: "Wealth · Independent Advisor",
    title: "From inconsistent leads to a closed book.",
    metric: "78%",
    metricLabel: "consultation-to-client rate",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
    summary: "Rebuilt a wealth practice's narrative around clients' real worries, then engineered a pipeline where the consultation was a confirmation, not a pitch.",
  },
];

export default function CaseStudies() {
  return (
    <section data-testid="case-studies-section" className="relative bg-black py-32 md:py-44 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="flex items-end justify-between gap-10 flex-wrap">
          <Reveal>
            <p className="overline mb-6">08 — Case Studies</p>
            <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight max-w-3xl leading-[1.05]">
              The pipeline, evidenced.
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
          {CASE_STUDIES.map((cs, i) => (
            <Reveal key={cs.title} delay={i * 0.05}>
              <article
                className="group relative bg-[#0A0A0A] border border-white/10 hover:border-white/30 transition-all duration-500 overflow-hidden"
                data-testid={`case-card-${i}`}
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={cs.image}
                    alt={cs.title}
                    loading="lazy"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="p-8 md:p-10">
                  <p className="overline">{cs.tag}</p>
                  <h3 className="font-display text-2xl md:text-3xl mt-4 leading-tight">{cs.title}</h3>
                  <div className="mt-6 flex items-end gap-4 border-t border-white/10 pt-6">
                    <span className="font-display text-4xl md:text-5xl font-bold leading-none">{cs.metric}</span>
                    <span className="text-white/55 text-sm pb-1">{cs.metricLabel}</span>
                  </div>
                  <p className="mt-6 text-white/60 text-sm leading-relaxed">{cs.summary}</p>
                  <div className="mt-8 inline-flex items-center gap-2 text-white/70 group-hover:text-white">
                    Read the breakdown <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
