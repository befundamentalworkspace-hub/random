import Reveal from "@/components/Reveal";

export default function Problem() {
  return (
    <section data-testid="problem-section" className="relative bg-black py-32 md:py-48">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <Reveal>
          <p className="overline mb-10">01 — The Problem</p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-6">
            <Reveal delay={0.05}>
              <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
                Most businesses don't have a marketing problem.<br />
                <span className="text-white/40">They have a pipeline problem.</span>
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-5 md:col-start-8 self-end">
            <Reveal delay={0.15}>
              <p className="text-base md:text-lg text-white/70 leading-relaxed">
                You're spending on ads, content, and websites — yet enquiries
                feel inconsistent and the right clients never seem to arrive.
              </p>
              <p className="mt-6 text-base md:text-lg text-white/70 leading-relaxed">
                The truth: visibility without trust is just noise. And every
                rupee spent before trust is built leaks somewhere in the funnel.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
