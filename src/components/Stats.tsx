"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";

interface StatItem {
  target: number;
  suffix: string;
  label: string;
  prefix?: string;
}

const stats: StatItem[] = [
  { target: 10, suffix: "M+", label: "Funded Capital", prefix: "$" },
  { target: 5000, suffix: "+", label: "Students Trained" },
  { target: 50, suffix: "+", label: "Elite Traders" },
  { target: 100, suffix: "M+", label: "Community Views" },
];

function AnimatedCounter({ stat }: { stat: StatItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let rafId: number;
    const duration = 2000;
    const startTime = performance.now();

    function animate(time: number) {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * stat.target));

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        setCount(stat.target);
      }
    }

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, stat.target]);

  return (
    <div ref={ref}>
      <p className="text-5xl md:text-6xl font-bold text-white leading-none">
        {stat.prefix}
        {count.toLocaleString()}
        {stat.suffix}
      </p>
      <p className="text-sm text-text-muted mt-3">{stat.label}</p>
    </div>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function Stats() {
  return (
    <section className="w-full bg-black">
      <AnimatedSection
        id="stats"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-y-12"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="relative flex items-center justify-center"
            >
              {i > 0 && (
                <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 h-12 w-px bg-white/10" />
              )}
              <AnimatedCounter stat={stat} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatedSection>
    </section>
  );
}
