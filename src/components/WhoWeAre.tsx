"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function WhoWeAre() {
  return (
    <section className="relative w-full bg-black">
      <AnimatedSection
        id="who-we-are"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-32"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.span
              variants={itemVariants}
              className="text-xs tracking-[0.2em] uppercase text-text-muted"
            >
              WHO WE ARE
            </motion.span>

            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6 leading-tight">
              <span className="inline-flex flex-wrap justify-center lg:justify-start gap-x-[0.3em]">
                {"Built By Real Traders.".split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.08, ease: "easeOut" }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </h2>

<motion.div variants={itemVariants} className="space-y-4">
              <p className="text-text-muted leading-relaxed">
                We are a community of funded traders who have been where you are.
                We&apos;ve failed challenges, blown accounts, and learned the
                hard way. Now we help others skip the struggle.
              </p>
              <p className="text-text-muted leading-relaxed">
                With over $10M in funded capital and thousands of successful
                students, our framework focuses on what actually works:
                psychology, risk management, and consistency over luck.
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              className="mt-6 grid grid-cols-3 gap-6"
            >
              {[
                { value: "10M+", label: "Funded Capital" },
                { value: "5000+", label: "Traders Mentored" },
                { value: "50+", label: "Elite Traders" },
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  className="text-center lg:text-left"
                >
                  <p className="text-white text-xl sm:text-2xl font-bold">
                    {stat.value}
                  </p>
                  <p className="text-text-muted text-xs sm:text-sm mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="relative aspect-[4/3] lg:aspect-auto lg:h-[520px] rounded-2xl overflow-hidden"
            style={{ background: "#050505", border: "1px solid rgba(255,255,255,0.03)" }}
          >
            {/* MT5 Title Bar */}
            <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 py-2.5" style={{ background: "#080808", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#0099ff]" />
                  <span className="text-[11px] font-semibold text-white tracking-wide">DayTradingLabs</span>
                </div>
                <span className="text-[8px] text-[#0099ff] font-mono px-1.5 py-0.5 rounded" style={{ background: "rgba(0,153,255,0.08)" }}>MT5</span>
              </div>
              <div className="flex items-center gap-2 text-[9px] text-[#444] font-mono">
                <span>M1</span><span>M5</span><span>M15</span><span>H1</span><span className="text-[#0099ff]">H4</span><span>D1</span>
              </div>
            </div>

            {/* Account Info Bar */}
            <div className="absolute top-10 left-0 right-0 flex items-center px-4 py-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
              <div className="flex items-center gap-6 text-[10px] font-mono">
                <div>
                  <span className="text-[#555]">Balance: </span>
                  <span className="text-white font-medium">$1,847,320.00</span>
                </div>
                <div>
                  <span className="text-[#555]">Equity: </span>
                  <span className="text-white font-medium">$1,859,752.00</span>
                </div>
                <div>
                  <span className="text-[#555]">Free: </span>
                  <span className="text-white font-medium">$1,327,890.00</span>
                </div>
              </div>
            </div>

            {/* P&L Display */}
            <div className="absolute top-[72px] left-0 right-0 flex items-center justify-between px-4">
              <div className="flex items-center gap-8">
                <div>
                  <p className="text-[8px] text-[#555] uppercase tracking-widest">Realized P&L</p>
                  <motion.p
                    className="text-lg font-bold font-mono tracking-tight"
                    style={{
                      color: "#0099ff",
                      textShadow: "0 0 40px rgba(0,153,255,0.15), 0 0 80px rgba(0,153,255,0.05)",
                    }}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                  >
                    +$342,100.00
                  </motion.p>
                </div>
                <div>
                  <p className="text-[8px] text-[#555] uppercase tracking-widest">Today</p>
                  <motion.p
                    className="text-lg font-bold font-mono tracking-tight"
                    style={{
                      color: "#0099ff",
                      textShadow: "0 0 40px rgba(0,153,255,0.15)",
                    }}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                  >
                    +$12,432.50
                  </motion.p>
                </div>
              </div>
              <motion.div
                className="text-right"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9, duration: 0.5 }}
              >
                <p className="text-[8px] text-[#555] uppercase tracking-widest">Win Rate</p>
                <p className="text-lg font-bold font-mono tracking-tight text-white">89.3%</p>
              </motion.div>
            </div>

            {/* Video Background */}
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src="/tradingvideo.mp4" type="video/mp4" />
            </video>

            {/* Dark overlay for readability */}
            <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.6) 100%)" }} />
            <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.2)" }} />
          </motion.div>
        </div>
      </AnimatedSection>

      <div className="h-px bg-surface" />
    </section>
  );
}
