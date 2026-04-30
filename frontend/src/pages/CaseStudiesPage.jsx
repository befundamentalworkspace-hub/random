import Reveal from "@/components/Reveal";
import { CASE_STUDIES } from "@/sections/CaseStudies";
import FinalCTA from "@/sections/FinalCTA";
import { ArrowUpRight } from "lucide-react";

export default function CaseStudiesPage() {
  return (
    <div data-testid="case-studies-page">
      <section className="relative bg-black pt-44 md:pt-56 pb-24 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
          <Reveal>
            <p className="overline mb-8">Case Studies</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.95] max-w-5xl">
              Pipelines, evidenced.<br />
              <span className="text-white/40">Outcomes, not assets.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-12 text-white/65 max-w-2xl text-lg leading-relaxed">
              A selection of recent engagements. Names withheld where confidentiality
              is part of the work.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative bg-black py-24 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 space-y-6">
          {CASE_STUDIES.map((cs, i) => (
            <Reveal key={cs.title} delay={i * 0.04}>
              <article className="grid grid-cols-1 md:grid-cols-12 gap-8 bg-[#0A0A0A] border border-white/10 hover:border-white/30 transition-all duration-500 overflow-hidden group" data-testid={`case-row-${i}`}>
                <div className="md:col-span-5 aspect-[4/3] md:aspect-auto overflow-hidden">
                  <img src={cs.image} alt={cs.title} loading="lazy"
                       className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                </div>
                <div className="md:col-span-7 p-8 md:p-12 flex flex-col justify-center">
                  <p className="overline">{cs.tag}</p>
                  <h2 className="font-display text-3xl md:text-4xl mt-4 leading-tight">{cs.title}</h2>
                  <div className="flex items-end gap-4 mt-6">
                    <span className="font-display text-5xl md:text-6xl font-bold leading-none">{cs.metric}</span>
                    <span className="text-white/55 text-sm pb-2">{cs.metricLabel}</span>
                  </div>
                  <p className="mt-6 text-white/65 leading-relaxed">{cs.summary}</p>
                  <div className="mt-8 inline-flex items-center gap-2 text-white/70 group-hover:text-white">
                    Read the breakdown <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
