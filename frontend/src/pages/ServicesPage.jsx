import Reveal from "@/components/Reveal";
import Services from "@/sections/Services";
import SystemOverview from "@/sections/SystemOverview";
import FinalCTA from "@/sections/FinalCTA";

const PROCESS = [
  { step: "01", title: "Diagnose", body: "We audit your full pipeline — positioning, surfaces, follow-up, conversion. Find every leak." },
  { step: "02", title: "Design", body: "We rebuild the system on paper first — message, surfaces, stages, owners, metrics." },
  { step: "03", title: "Deploy", body: "We execute with your team or ours. Editorial design, content, automation, CRM, ads." },
  { step: "04", title: "Operate", body: "We don't disappear. We run the system weekly, refine quarterly, and stay accountable." },
];

export default function ServicesPage() {
  return (
    <div data-testid="services-page">
      <section className="relative bg-black pt-44 md:pt-56 pb-24 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
          <Reveal>
            <p className="overline mb-8">Services</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.95] max-w-5xl">
              The system, built.<br />
              <span className="text-white/40">The pipeline, owned.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-12 text-white/65 max-w-2xl text-lg leading-relaxed">
              Four moving parts, one accountable team. Engagements are quarterly
              and selective — we work with a maximum of six businesses at a time.
            </p>
          </Reveal>
        </div>
      </section>

      <SystemOverview />
      <Services />

      <section className="relative bg-black py-32 md:py-44 border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
          <Reveal><p className="overline mb-10">How we work</p></Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight max-w-3xl leading-[1.05]">
              Four phases. One outcome.
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {PROCESS.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.05}>
                <div className="bg-[#0A0A0A] border border-white/10 p-8 md:p-10 h-full" data-testid={`process-${p.step}`}>
                  <span className="font-display text-5xl text-white/15">{p.step}</span>
                  <h3 className="font-display text-2xl mt-6">{p.title}</h3>
                  <p className="text-sm text-white/55 mt-3 leading-relaxed">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
