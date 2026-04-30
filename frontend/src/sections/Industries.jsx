import Reveal from "@/components/Reveal";
import { Stethoscope, Scale, Building2, Briefcase, Gem, GraduationCap } from "lucide-react";

const INDUSTRIES = [
  { icon: Stethoscope, name: "Healthcare", note: "Hospitals, dental, aesthetics, clinics" },
  { icon: Scale, name: "Legal", note: "Boutique firms & senior counsel" },
  { icon: Building2, name: "Real Estate", note: "Luxury residences & developers" },
  { icon: Briefcase, name: "Professional Services", note: "Advisory, consulting, agencies" },
  { icon: Gem, name: "Premium Brands", note: "D2C, jewellery, hospitality" },
  { icon: GraduationCap, name: "Education", note: "High-ticket programs & coaching" },
];

export default function Industries() {
  return (
    <section data-testid="industries-section" className="relative bg-black py-32 md:py-44 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <Reveal><p className="overline mb-10">09 — Industries</p></Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight max-w-3xl leading-[1.05]">
            Built for businesses where trust is the entire transaction.
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/10 border border-white/10 mt-16">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.name} delay={i * 0.04}>
              <div className="bg-black p-8 md:p-12 h-full hover:bg-white/[0.04] transition-colors duration-500 group" data-testid={`industry-${ind.name.toLowerCase().replace(/\s/g, "-")}`}>
                <ind.icon className="w-8 h-8 text-white/60 group-hover:text-white transition-colors" strokeWidth={1.2} />
                <h3 className="font-display text-2xl md:text-3xl mt-8">{ind.name}</h3>
                <p className="text-sm text-white/50 mt-3">{ind.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
