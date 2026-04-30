import Reveal from "@/components/Reveal";

const FOUNDER_IMG = "https://images.unsplash.com/photo-1764545973653-94c40d993495?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNDR8MHwxfHNlYXJjaHwzfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGRhcmslMjBiYWNrZ3JvdW5kfGVufDB8fHx8MTc3NzQ1NDMxOHww&ixlib=rb-4.1.0&q=85";

export default function Founder() {
  return (
    <section data-testid="founder-section" className="relative bg-black py-32 md:py-44 border-t border-white/10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <Reveal className="md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#0A0A0A]">
              <img
                src={FOUNDER_IMG}
                alt="Vikas Pandey, founder of Fundamental.co"
                className="absolute inset-0 w-full h-full object-cover grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="overline">Founder</p>
                <p className="font-display text-2xl mt-1">Vikas Pandey</p>
              </div>
            </div>
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7" delay={0.1}>
            <p className="overline mb-8">10 — Founder</p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
              "I started Fundamental.co to make marketing
              <span className="text-white/40"> accountable again."</span>
            </h2>
            <div className="mt-10 space-y-5 text-white/70 leading-relaxed">
              <p>
                I spent years as a designer, video editor, and creative head inside agencies that
                made big promises but mostly delivered assets, not outcomes.
              </p>
              <p>
                It frustrated me to watch clients spend their hard-earned money on campaigns,
                content, websites, and ads — without anyone taking responsibility for whether
                it actually created trust, enquiries, or conversions.
              </p>
              <p>
                So I started Fundamental.co to own the entire pipeline — from attention to
                trust, enquiry, follow-up, and consultation — instead of selling disconnected
                deliverables.
              </p>
              <p className="text-white">
                The goal is simple: make marketing accountable again, and make every rupee a
                client spends actually worth its value.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md border-t border-white/10 pt-8">
              <div>
                <p className="font-display text-3xl">10+</p>
                <p className="text-xs text-white/50 mt-1">Years in agencies</p>
              </div>
              <div>
                <p className="font-display text-3xl">40+</p>
                <p className="text-xs text-white/50 mt-1">Pipelines built</p>
              </div>
              <div>
                <p className="font-display text-3xl">7</p>
                <p className="text-xs text-white/50 mt-1">Industries served</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
