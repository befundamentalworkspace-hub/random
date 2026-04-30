import Reveal from "@/components/Reveal";

const ROWS = [
  { before: "Inconsistent leads", after: "Predictable enquiry flow" },
  { before: "Generic positioning", after: "A message only your buyer hears" },
  { before: "Beautiful website, no enquiries", after: "Conversion-engineered surfaces" },
  { before: "Slow, cold follow-up", after: "Same-day, human-quality response" },
  { before: "Pitching strangers", after: "Closing pre-qualified trust" },
  { before: "Spend without accountability", after: "Every rupee tied to an outcome" },
];

export default function BeforeAfter() {
  return (
    <section data-testid="before-after-section" className="relative bg-black border-t border-white/10 py-32 md:py-44">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <Reveal><p className="overline mb-10">07 — Before / After</p></Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight max-w-3xl leading-[1.05]">
            What changes when the pipeline is owned.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10">
          <div className="bg-black p-8 md:p-10">
            <p className="overline mb-6">Before</p>
            <ul className="space-y-4">
              {ROWS.map((r, i) => (
                <Reveal key={i} delay={i * 0.04}>
                  <li className="text-white/55 text-lg flex items-start gap-3 line-through decoration-white/15">
                    <span className="text-white/30 text-xs mt-2 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    {r.before}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="bg-[#0A0A0A] p-8 md:p-10">
            <p className="overline mb-6 text-white">After</p>
            <ul className="space-y-4">
              {ROWS.map((r, i) => (
                <Reveal key={i} delay={i * 0.04 + 0.1}>
                  <li className="text-white text-lg flex items-start gap-3">
                    <span className="text-white/30 text-xs mt-2 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    {r.after}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
