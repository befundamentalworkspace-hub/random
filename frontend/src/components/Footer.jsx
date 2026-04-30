import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/10 pt-24 md:pt-32 overflow-hidden" data-testid="site-footer">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-20">
          <div className="md:col-span-5">
            <p className="overline mb-6">Fundamental.co</p>
            <h3 className="font-display text-3xl md:text-4xl font-semibold leading-tight max-w-md">
              The pipeline behind premium businesses.
            </h3>
            <Link to="/contact" className="btn-primary mt-10" data-testid="footer-cta">
              Start the conversation <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="md:col-span-2">
            <p className="overline mb-5">Explore</p>
            <ul className="space-y-3 text-white/70">
              <li><Link to="/" className="hover:text-white transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition">About</Link></li>
              <li><Link to="/services" className="hover:text-white transition">Services</Link></li>
              <li><Link to="/case-studies" className="hover:text-white transition">Case Studies</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="overline mb-5">Industries</p>
            <ul className="space-y-3 text-white/70">
              <li>Healthcare</li>
              <li>Legal</li>
              <li>Real Estate</li>
              <li>Premium Services</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="overline mb-5">Contact</p>
            <ul className="space-y-3 text-white/70">
              <li>hello@fundamental.co</li>
              <li>Mumbai · Bengaluru</li>
              <li>By appointment only</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative mt-8 select-none pointer-events-none" aria-hidden="true">
        <div className="font-display font-black leading-[0.85] text-center text-white/95"
             style={{ fontSize: "clamp(72px, 18vw, 280px)", letterSpacing: "-0.04em" }}>
          FUNDAMENTAL
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 py-8 border-t border-white/10 mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
        <span>© {new Date().getFullYear()} Fundamental.co — Built for trust.</span>
        <span>Crafted in matte black.</span>
      </div>
    </footer>
  );
}
