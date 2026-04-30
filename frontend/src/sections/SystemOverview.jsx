import Reveal from "@/components/Reveal";
import { Compass, Layers, GitBranch, Sparkles } from "lucide-react";

const PILLARS = [
  { icon: Compass, title: "Positioning", body: "Sharpen the only message that matters to your ideal client." },
  { icon: Layers, title: "Surface", body: "Website, content & assets engineered to build trust on first contact." },
  { icon: GitBranch, title: "Pipeline", body: "Every step between attention and consultation is owned, measured, fixed." },
  { icon: Sparkles, title: "Execution", body: "We don't hand you a deck. We run the system with you, weekly." },
];

export default function SystemOverview() {
  return (
    <section data-testid="system-overview-section" className="relative bg-black py-32 md:py-44 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <Reveal><p className="overline mb-10">03 — The System</p></Reveal>
        <div className="grid md:grid-cols-12 gap-10 items-end">
          <Reveal delay={0.05} className="md:col-span-7">
            <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
              One system. Four moving parts.<br />
              <span className="text-white/40">Owned end to end.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="md:col-span-4 md:col-start-9">
            <p className="text-white/65 leading-relaxed">
              We don't deliver disconnected assets. We design and operate the
              pipeline that turns spend into clients — accountable, measurable,
              and rebuilt every quarter.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className="bg-[#0A0A0A] border border-white/10 p-8 md:p-10 h-full hover:border-white/30 transition-colors duration-500 group" data-testid={`pillar-${p.title.toLowerCase()}`}>
                <p.icon className="w-6 h-6 text-white/70 group-hover:text-white transition" strokeWidth={1.25} />
                <h3 className="font-display text-2xl mt-8">{p.title}</h3>
                <p className="text-sm text-white/55 mt-3 leading-relaxed">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
