import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { Pipeline3DCanvas } from "@/sections/Pipeline3DScene";

const STAGES = [
  {
    id: 1, label: "Attention",
    title: "Getting seen is easy.",
    sub: "Getting the right attention is not.",
    body: "Visibility without intent is just impressions. The first job of the system is to attract the people who can actually become clients.",
  },
  {
    id: 2, label: "Trust",
    title: "People don't enquire when they see you.",
    sub: "They enquire when they trust you.",
    body: "Trust isn't built by louder ads. It's built by signals — depth, specificity, evidence, and tone — placed at every surface they touch.",
  },
  {
    id: 3, label: "Enquiry",
    title: "Interest means nothing if the next step isn't clear.",
    sub: "Make the path obvious.",
    body: "Most prospects leave because the path forward is hidden. We design enquiry as a clear, friction-free invitation, not a hidden form.",
  },
  {
    id: 4, label: "Follow-up",
    title: "Most businesses don't lose leads.",
    sub: "They lose them after the enquiry.",
    body: "A 24-hour gap is enough to kill a deal. The pipeline must respond, qualify, and warm up — automatically and humanly.",
  },
  {
    id: 5, label: "Consultation",
    title: "By the time they speak to you,",
    sub: "they should already trust you.",
    body: "The consultation is not a pitch — it's a confirmation. The system has done the convincing before the call begins.",
  },
  {
    id: 6, label: "Conversion",
    title: "Conversion is not persuasion.",
    sub: "It is trust, built correctly.",
    body: "When every stage is owned, conversion becomes the natural outcome — not an event you chase but a system you operate.",
  },
];

export default function Pipeline3D() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setProgress(v);
    const idx = Math.min(STAGES.length - 1, Math.floor(v * STAGES.length * 0.999));
    setActive(idx);
  });

  const stageRanges = STAGES.map((_, i) => {
    const start = i / STAGES.length;
    const end = (i + 1) / STAGES.length;
    return [start, start + 0.05, end - 0.05, end];
  });

  return (
    <section
      ref={ref}
      data-testid="pipeline-3d-section"
      className="relative bg-black"
      style={{ height: `${STAGES.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Pipeline3DCanvas progress={progress} active={active} />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.85) 90%)" }}
          />
        </div>

        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 flex flex-col justify-between py-24 pointer-events-none">
          <div className="flex items-start justify-between">
            <div>
              <p className="overline">06 — The System Most Businesses Never Build</p>
              <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight mt-4 max-w-2xl leading-[1.05]">
                Most businesses focus on getting seen.<br />
                <span className="text-white/40">We build what happens after.</span>
              </h2>
            </div>
            <div className="hidden md:flex items-center gap-3 mt-4">
              <span className="text-white/30 text-sm tabular-nums">{String(active + 1).padStart(2, "0")}</span>
              <span className="w-12 h-px bg-white/20" />
              <span className="text-white/30 text-sm tabular-nums">{String(STAGES.length).padStart(2, "0")}</span>
            </div>
          </div>

          <div className="relative h-[260px] md:h-[280px]">
            {STAGES.map((s, i) => {
              const [s0, s1, s2, s3] = stageRanges[i];
              return (
                <StageText key={s.id} stage={s} ranges={[s0, s1, s2, s3]} scrollY={scrollYProgress} />
              );
            })}
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2">
            {STAGES.map((s, i) => (
              <div
                key={s.id}
                className={`h-1 rounded-full transition-all duration-500 ${i === active ? "w-10 bg-white" : "w-4 bg-white/20"}`}
                data-testid={`stage-dot-${i}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StageText({ stage, ranges, scrollY }) {
  const [s0, s1, s2, s3] = ranges;
  const opacity = useTransform(scrollY, [s0, s1, s2, s3], [0, 1, 1, 0]);
  const y = useTransform(scrollY, [s0, s1, s2, s3], [40, 0, 0, -30]);
  return (
    <motion.div style={{ opacity, y }} className="absolute inset-0 max-w-3xl" data-testid={`stage-${stage.label.toLowerCase()}`}>
      <div className="flex items-center gap-3 mb-4">
        <span className="overline">Stage {String(stage.id).padStart(2, "0")}</span>
        <span className="w-8 h-px bg-white/30" />
        <span className="text-white text-xs tracking-[0.24em] uppercase">{stage.label}</span>
      </div>
      <h3 className="font-display text-3xl md:text-5xl font-semibold leading-[1.05]">
        {stage.title}<br />
        <span className="text-white/50">{stage.sub}</span>
      </h3>
      <p className="mt-5 text-white/65 max-w-xl leading-relaxed">{stage.body}</p>
    </motion.div>
  );
}
