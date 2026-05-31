"use client";

import { useRef, useMemo } from "react";
import { motion, useInView } from "framer-motion";
import { MessageCircle, BookOpen } from "lucide-react";

function Particles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() * 3 + 1,
        delay: Math.random() * 5,
        duration: Math.random() * 4 + 4,
      })),
    [],
  );

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: "rgba(0, 153, 255, 0.3)",
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function FinalCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="final-cta"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #000014 0%, #000828 30%, #001a3d 60%, #002b4d 80%, #003355 100%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-1/3"
        style={{
          background:
            "linear-gradient(0deg, rgba(0,100,180,0.08) 0%, rgba(0,50,100,0.04) 50%, transparent 100%)",
        }}
      />
      <div
        className="absolute bottom-0 left-1/3 right-1/3 h-32"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,200,100,0.06) 0%, transparent 70%)",
        }}
      />
      <div className="absolute inset-0 bg-black/40 pointer-events-none" />

      <Particles />

      <motion.div
        className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div variants={itemVariants} className="mb-6 flex items-center justify-center">
          <span className="inline-block rounded-full px-5 py-2 text-xs font-semibold tracking-[0.2em] uppercase text-text-muted" style={{ border: "1px solid rgba(255,255,255,0.08)", background: "rgba(10,10,10,0.6)", backdropFilter: "blur(20px)" }}>
            Start Your Journey
          </span>
        </motion.div>

        <motion.h2
          variants={itemVariants}
          className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white"
        >
          Your Trading Journey
          <br />
          Starts Here.
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-text-muted text-lg sm:text-xl max-w-2xl mx-auto mb-10"
        >
          Join thousands of traders building consistency and financial freedom.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#" className="btn-primary inline-flex items-center gap-2.5 text-base">
            <MessageCircle className="w-5 h-5" />
            Join Discord
          </a>
          <a href="#" className="btn-outline inline-flex items-center gap-2.5 text-base">
            <BookOpen className="w-5 h-5" />
            Start Learning
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
