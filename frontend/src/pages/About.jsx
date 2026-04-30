import Reveal from "@/components/Reveal";
import Founder from "@/sections/Founder";
import FinalCTA from "@/sections/FinalCTA";

export default function About() {
  return (
    <div data-testid="about-page">
      <section className="relative bg-black pt-44 md:pt-56 pb-24 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
          <Reveal>
            <p className="overline mb-8">About Fundamental.co</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.95] max-w-5xl">
              We're not an agency.<br />
              <span className="text-white/40">We're the pipeline behind your business.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-12 text-white/65 max-w-2xl text-lg leading-relaxed">
              Fundamental.co exists to fix what most agencies refuse to own — the
              entire path between attention and a signed client. We build the
              system, run it with you, and stay accountable to outcomes.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative bg-black py-32 md:py-44 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-5">
            <p className="overline mb-6">Our Belief</p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight leading-[1.05]">
              Marketing should be measurable, accountable, and human.
            </h2>
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7" delay={0.1}>
            <div className="space-y-5 text-white/70 leading-relaxed">
              <p>
                We've watched too many premium businesses spend lakhs on campaigns
                that look beautiful and do nothing. Beautiful is easy. Accountable
                is hard.
              </p>
              <p>
                So we built the opposite of an agency: a small consulting team that
                takes ownership of the system — from positioning to follow-up — and
                rebuilds it until it works.
              </p>
              <p>
                Every engagement is treated as a long product cycle, not a project.
                We measure trust, not just traffic.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <Founder />
      <FinalCTA />
    </div>
  );
}
