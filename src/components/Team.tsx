"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";

// Icon names (lucide-react) for each field: [fundingIcon, experienceIcon]
// Edit these next time to change icons per card
const traders = [
  { name: "Vardaan", role: "Gold Specialist", funding: "$2M Funded", experience: "4+ Years", initials: "VD", fundingIcon: "Award", experienceIcon: "Clock" },
  { name: "Nova", role: "Gold Specialist", funding: "$4M+ Funded", experience: "6+ Years", initials: "NV", fundingIcon: "Award", experienceIcon: "Clock" },
  { name: "Nexx", role: "Forex & Crypto Specialist", funding: "$350K Funded", experience: "5+ Years", initials: "NX", fundingIcon: "Award", experienceIcon: "Clock" },
  { name: "Bleached", role: "Crypto Specialist", funding: "$1M Funded", experience: "3+ Years", initials: "BC", fundingIcon: "Award", experienceIcon: "Clock" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const avatarGradients = [
  "linear-gradient(135deg, #0099ff, #0066cc)",
  "linear-gradient(135deg, #33adff, #0099ff)",
  "linear-gradient(135deg, #4db8ff, #0073e6)",
  "linear-gradient(135deg, #66c2ff, #0059b3)",
];

export default function Team() {
  return (
    <section id="team" className="relative py-24 md:py-32 overflow-hidden" style={{ background: "#000" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Meet The Traders
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            The people behind the community
          </p>
        </AnimatedSection>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {traders.map((trader, index) => (
            <motion.div
              key={trader.name}
              variants={cardVariants}
              className="glass-card rounded-2xl p-6 flex flex-col items-center text-center transition-all duration-300 hover:border-white/20 hover:-translate-y-0.5"
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
                style={{ background: avatarGradients[index] }}
              >
                <span className="text-xl font-bold text-white">{trader.initials}</span>
              </div>

              <h3 className="text-lg font-semibold text-white mb-1">{trader.name}</h3>
              <p className="text-sm text-text-muted mb-3">{trader.role}</p>

              <div className="w-full h-px mb-3" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)" }} />

              <div className="flex flex-col items-center gap-1">
                <span className="text-sm text-white font-medium">
                  Funding Achieved: {trader.funding}
                </span>
                <span className="text-sm text-text-muted">
                  Experience: {trader.experience}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
