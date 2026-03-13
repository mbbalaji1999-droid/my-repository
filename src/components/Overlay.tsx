"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

export function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  // Section 1 logic (0 to 25%)
  const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.25], [0, -150]);

  // Section 2 logic (30% to 55%)
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.45, 0.55], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.2, 0.55], [100, -150]);

  // Section 3 logic (60% to 85%)
  const opacity3 = useTransform(scrollYProgress, [0.5, 0.6, 0.75, 0.85], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.5, 0.85], [100, -150]);

  return (
    <div className="relative h-full w-full pointer-events-none p-6 md:p-12 lg:p-24 selection:bg-white/30 text-white">
      
      {/* Intro Center */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center"
      >
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50 pb-4 mix-blend-plus-lighter">
          BALAJI M B
        </h1>
        <p className="text-lg md:text-xl text-zinc-400 font-light tracking-widest uppercase mt-4">
          PhD Research Scholar • Biotechnology
        </p>
      </motion.div>

      {/* Philosophy Left */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-y-0 left-6 md:left-24 flex max-w-xl flex-col justify-center"
      >
        <h2 className="text-4xl md:text-6xl font-medium leading-[1.1] tracking-tight text-white mix-blend-plus-lighter">
          Translational
          <br />
          <span className="text-zinc-500">Biomedical</span>
          <br />
          Research
        </h2>
      </motion.div>

      {/* Detail Right */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-y-0 right-6 md:right-24 flex max-w-xl flex-col justify-center items-end text-right"
      >
        <h2 className="text-4xl md:text-6xl font-medium leading-[1.1] tracking-tight text-zinc-500">
          Developing
          <br />
          Therapeutic
          <br />
          <span className="text-white mix-blend-plus-lighter">Hydrogel</span>
          <br />
          <span className="text-white mix-blend-plus-lighter">Systems</span>
        </h2>
      </motion.div>

    </div>
  );
}
