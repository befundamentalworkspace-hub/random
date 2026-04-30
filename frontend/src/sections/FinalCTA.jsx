import { Link } from "react-router-dom";
import Reveal from "@/components/Reveal";
import { ArrowUpRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section data-testid="final-cta-section" className="relative bg-black py-32 md:py-44 border-t border-white/10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 text-center">
        <Reveal>
          <p className="overline mb-8">11 — The Next Step</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.95]">
            See what's leaking<br />
            <span className="text-white/40">in your pipeline.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-10 text-white/65 max-w-xl mx-auto leading-relaxed">
            One 45-minute strategy call. We'll map your current pipeline,
            point to the leaks, and show you what a built system would look like.
            No pitch. No deck.
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <Link to="/contact" className="btn-primary mt-12" data-testid="final-cta-button">
            Book your strategy call <ArrowUpRight className="w-4 h-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
