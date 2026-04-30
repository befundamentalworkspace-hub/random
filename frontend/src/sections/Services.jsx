import Reveal from "@/components/Reveal";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const SERVICES = [
  {
    no: "01",
    title: "Strategic Positioning",
    desc: "Find the single sentence that makes your ideal client stop scrolling and start trusting.",
    bullets: ["Audience deep dive", "Trust frameworks", "Message architecture"],
  },
  {
    no: "02",
    title: "Pipeline Engineering",
    desc: "Map and rebuild every step between a stranger and a signed client. Plug the leaks.",
    bullets: ["Funnel audit", "Stage redesign", "CRM & follow-up"],
  },
  {
    no: "03",
    title: "Premium Web Systems",
    desc: "Editorial, cinematic websites built to convert qualified buyers — not just look good.",
    bullets: ["Editorial design", "Conversion engineering", "Performance"],
  },
  {
    no: "04",
    title: "Content & Authority",
    desc: "A library of assets that earn trust before the first call. Nothing wasted, nothing generic.",
    bullets: ["Founder-led content", "Case studies", "Press positioning"],
  },
];

export default function Services() {
  return (
    <section data-testid="services-section" className="relative bg-black py-32 md:py-44 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <Reveal><p className="overline mb-10">04 — Services</p></Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight max-w-4xl leading-[1.05]">
            Built for businesses that sell trust, not transactions.
          </h2>
        </Reveal>

        <div className="mt-20 border-t border-white/10">
          {SERVICES.map((s, i) => (
            <Reveal key={s.no} delay={i * 0.04} className="border-b border-white/10 py-10 md:py-14 group hover:bg-white/[0.02] transition-colors px-2 md:px-6 -mx-2 md:-mx-6">
              <div className="grid grid-cols-12 gap-6 items-start">
                <div className="col-span-2 md:col-span-1 text-white/30 text-sm tabular-nums">{s.no}</div>
                <div className="col-span-10 md:col-span-4">
                  <h3 className="font-display text-2xl md:text-4xl font-medium">{s.title}</h3>
                </div>
                <div className="col-span-12 md:col-span-5 text-white/65 leading-relaxed">
                  {s.desc}
                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-white/45">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2"><span className="w-1 h-1 bg-white/50 rounded-full" />{b}</li>
                    ))}
                  </ul>
                </div>
                <div className="col-span-12 md:col-span-2 md:text-right">
                  <Link to="/services" data-testid={`service-link-${s.no}`} className="inline-flex items-center gap-2 text-sm text-white/60 group-hover:text-white transition">
                    Explore <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
