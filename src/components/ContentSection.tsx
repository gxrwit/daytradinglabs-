"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const cards = [
  {
    title: "Gold Trading Mastery",
    gradient: "linear-gradient(135deg, #3d2200 0%, #1a0e00 50%, #000 100%)",
  },
  {
    title: "Forex Psychology",
    gradient: "linear-gradient(135deg, #001a3d 0%, #000d1a 50%, #000 100%)",
  },
  {
    title: "Risk Management",
    gradient: "linear-gradient(135deg, #002614 0%, #001308 50%, #000 100%)",
  },
  {
    title: "Funded Account Guide",
    gradient: "linear-gradient(135deg, #1a0033 0%, #0d001a 50%, #000 100%)",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function ContentSection() {
  return (
    <section id="content" className="relative w-full py-24 sm:py-32 overflow-hidden" style={{ background: "#000" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Learn From The Best
          </h2>
          <p className="text-text-muted text-lg sm:text-xl max-w-2xl mx-auto">
            Free content to accelerate your trading
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="group glass-card rounded-2xl overflow-hidden cursor-pointer"
            >
              <div className="relative aspect-video overflow-hidden">
                <div
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                  style={{ background: card.gradient }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.6) 100%)",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{ border: "1px solid rgba(255,255,255,0.2)" }}
                    whileHover={{ boxShadow: "0 0 40px rgba(0,153,255,0.3)" }}
                  >
                    <Play className="w-6 h-6 text-white ml-0.5" />
                  </motion.div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                  <h3 className="text-white font-semibold text-base md:text-lg">
                    {card.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
