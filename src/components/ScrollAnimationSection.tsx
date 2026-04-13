"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ScrollAnimationSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position within this 300vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Animations mapped to scroll progress (0 to 1)
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 3, 12]);
  
  const opacityText1 = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
  const opacityText2 = useTransform(scrollYProgress, [0.3, 0.5, 0.6], [0, 1, 0]);
  const opacityText3 = useTransform(scrollYProgress, [0.6, 0.8, 1], [0, 1, 1]);
  
  const backgroundColor = useTransform(
    scrollYProgress, 
    [0, 0.5, 1], 
    ["var(--color-background)", "var(--color-foreground)", "var(--color-background)"]
  );
  
  const textColor = useTransform(
    scrollYProgress, 
    [0, 0.5, 1], 
    ["var(--color-foreground)", "var(--color-background)", "var(--color-foreground)"]
  );

  return (
    <section ref={containerRef} className="relative h-[300vh] w-full border-b border-foreground">
      {/* Sticky Inner Container */}
      <motion.div 
        className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden"
        style={{ backgroundColor, color: textColor }}
      >
        
        {/* Background expanding shape */}
        <motion.div
          style={{ scale }}
          className="absolute w-32 md:w-64 aspect-square border border-[var(--color-accent)] rounded-full z-0"
        />

        <div className="relative z-10 text-center px-4 mix-blend-difference text-[var(--color-background)]">
          <motion.h2 
            style={{ opacity: opacityText1, position: "absolute", left: 0, right: 0, top: "50%", y: "-50%" }}
            className="text-5xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase whitespace-nowrap"
          >
            Don't Settle
          </motion.h2>
          
          <motion.h2 
            style={{ opacity: opacityText2, position: "absolute", left: 0, right: 0, top: "50%", y: "-50%" }}
            className="text-5xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase whitespace-nowrap"
          >
            For Template
          </motion.h2>

          <motion.h2 
            style={{ opacity: opacityText3, position: "absolute", left: 0, right: 0, top: "50%", y: "-50%" }}
            className="text-5xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase text-[var(--color-accent)] whitespace-nowrap mix-blend-normal"
          >
            SLOP.
          </motion.h2>
        </div>
      </motion.div>
    </section>
  );
}
