"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const [email, setEmail] = useState("");

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      <div className="absolute inset-0 w-full h-[40vh]">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/tradinghomepage.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black z-[1]" />
      </div>

      <div className="relative z-20 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 text-center">
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="w-20 h-20 rounded-full bg-gray-800 flex items-center justify-center mb-4"
          >
            <span className="text-white text-xl font-semibold tracking-wide">
              DTL
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-2xl font-semibold text-white"
          >
            DayTradingLabs
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="flex items-center justify-center mt-1"
          >
            <span className="text-text-muted">@daytradinglabs</span>
            <span className="blue-verified">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={3}
                width="10"
                height="10"
              >
                <path
                  d="M5 13l4 4L19 7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white max-w-3xl leading-tight mt-4">
            <span className="inline-flex flex-wrap justify-center gap-x-[0.2em]">
              {"I Trade And Help Others Become Profitable.".split(" ").map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.4 + i * 0.08,
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85, ease: "easeOut" }}
            className="text-text-muted max-w-xl text-center mt-4 text-base md:text-lg leading-relaxed"
          >
            Helping traders master psychology, risk management, and funded
            trading through a serious community of elite traders.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center gap-3 mt-5 w-full max-w-md"
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full sm:w-72 bg-transparent border border-white/10 rounded px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors"
            />
            <button className="btn-primary whitespace-nowrap">
              Join Community
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
