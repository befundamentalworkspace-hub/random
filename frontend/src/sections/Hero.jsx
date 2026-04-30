import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const HERO_BG = "https://static.prod-images.emergentagent.com/jobs/f9ba8fcb-de6f-462e-bb4a-aa9c9b6c9a4a/images/56a592bc3f64b86088e146a972dfeea71ea204b3995a15e7d1d418fb3de3b7cb.png";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} data-testid="hero-section" className="relative min-h-screen overflow-hidden bg-black">
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-cover bg-center opacity-60" style={{ backgroundImage: `url(${HERO_BG})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black" />
        <div className="absolute inset-0 grain" />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pt-44 md:pt-56 pb-32">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="overline"
          data-testid="hero-overline"
        >
          Fundamental.co — A consulting system, not an agency
        </motion.p>

        <h1 className="font-display font-bold tracking-tighter mt-8 text-[12vw] md:text-[8vw] lg:text-[7.4rem] leading-[0.9]">
          {["Attention", "is only", "the first step."].map((line, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.3 + i * 0.12 }}
              className="block"
            >
              {line}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 max-w-xl text-base md:text-lg text-white/70 leading-relaxed"
        >
          We build the pipeline most businesses never see — the unseen system that turns
          attention into trust, trust into enquiry, and enquiry into consultation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-wrap items-center gap-4"
        >
          <Link to="/contact" className="btn-primary" data-testid="hero-cta-primary">
            Book a strategy call <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link to="/services" className="btn-ghost" data-testid="hero-cta-secondary">
            How the system works
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 1.4 }}
          className="mt-24 flex items-center gap-3 text-white/40 text-xs tracking-[0.2em] uppercase"
        >
          <ArrowDown className="w-3 h-3 animate-bounce" /> Scroll to explore
        </motion.div>
      </motion.div>
    </section>
  );
}
