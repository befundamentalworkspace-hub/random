import Reveal from "@/components/Reveal";

const ROWS = [
  { gap: "Visibility ≠ Trust", body: "Ads bring impressions. They rarely build the conviction needed to enquire." },
  { gap: "Branding ≠ Positioning", body: "A great logo doesn't tell a stranger why you're the only choice for their problem." },
  { gap: "Content ≠ Conversion", body: "Content educates. Without a path to enquiry, education alone never closes business." },
  { gap: "Leads ≠ Clients", body: "Leads ignored within 24 hours forget you. Most businesses lose deals after the enquiry, not before." },
];

export default function TrustGap() {
  return (
    <section data-testid="trust-gap-section" className="relative bg-black border-t border-white/10 py-32 md:py-44">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <Reveal>
          <p className="overline mb-10">02 — The Trust Gap</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] max-w-4xl">
            People don't enquire when they see you. They enquire when they
            <span className="text-white/40"> trust you.</span>
          </h2>
        </Reveal>
        <div className="mt-20 divide-y divide-white/10 border-t border-white/10">
          {ROWS.map((r, i) => (
            <Reveal key={r.gap} delay={i * 0.05} className="grid grid-cols-12 gap-6 py-8 md:py-10 group">
              <div className="col-span-1 text-white/30 text-sm tabular-nums">{String(i + 1).padStart(2, "0")}</div>
              <div className="col-span-11 md:col-span-4 font-display text-2xl md:text-3xl font-medium">
                {r.gap}
              </div>
              <div className="col-span-12 md:col-span-7 text-white/60 leading-relaxed">
                {r.body}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
