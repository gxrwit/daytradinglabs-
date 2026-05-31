"use client";

import { motion } from "framer-motion";
import { Wallet, TrendingUp, Target, BarChart3 } from "lucide-react";

const statCards = [
  { label: "Balance", value: "$45,200", icon: Wallet },
  { label: "Win Rate", value: "78%", icon: Target },
  { label: "RR Ratio", value: "1:2.8", icon: TrendingUp },
  { label: "Total Trades", value: "342", icon: BarChart3 },
];

const pnlData = [
  { pnl: "+$320", positive: true, value: 320 },
  { pnl: "+$215", positive: true, value: 215 },
  { pnl: "+$450", positive: true, value: 450 },
  { pnl: "+$280", positive: true, value: 280 },
  { pnl: "-$120", positive: false, value: 120 },
  { pnl: "+$175", positive: true, value: 175 },
  { pnl: "+$390", positive: true, value: 390 },
];
const maxPnl = Math.max(...pnlData.map(d => d.value));



export default function TradingJournal() {
  return (
    <section id="journal" className="relative w-full py-24 px-4 sm:px-6 lg:px-8 overflow-hidden" style={{ background: "#000" }}>
      <div className="mx-auto max-w-7xl relative">
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Trading Dashboard
          </motion.h2>
          <motion.p
            className="text-[#666] text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Track everything. Improve consistently.
          </motion.p>
        </div>

        <div className="space-y-6">
          <div
            className="rounded-2xl p-5 md:p-7 space-y-7"
            style={{ background: "#0a0a0a", border: "1px solid rgba(255,255,255,0.04)" }}
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {statCards.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-xl p-4"
                    style={{ background: "rgba(255,255,255,0.02)" }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-1.5 rounded-lg" style={{ background: "rgba(0,153,255,0.08)" }}>
                        <Icon size={14} className="text-[#0099ff]" />
                      </div>
                      <span className="text-[11px] text-[#666] uppercase tracking-wider font-medium">{stat.label}</span>
                    </div>
                    <p className="text-xl font-bold text-white font-mono tracking-tight">{stat.value}</p>
                  </div>
                );
              })}
            </div>

            <div>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-white font-semibold text-sm">Performance Analytics</h3>
                <span className="text-[10px] text-[#666] font-mono">Daily P/L</span>
              </div>
              <div className="flex items-end gap-2 sm:gap-3 h-48">
                {pnlData.map((bar, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-2">
                    <span className="text-[10px] font-mono font-medium" style={{ color: bar.positive ? "#33ff66" : "#ff4444" }}>
                      {bar.pnl}
                    </span>
                    <div className="w-full relative" style={{ height: "60%" }}>
                      <div
                        className="absolute bottom-0 inset-x-0 rounded-sm"
                        style={{
                          height: `${(bar.value / maxPnl) * 100}%`,
                          background: bar.positive
                            ? "linear-gradient(to top, rgba(51,255,102,0.3), rgba(51,255,102,0.05))"
                            : "linear-gradient(to top, rgba(255,68,68,0.3), rgba(255,68,68,0.05))",
                          borderTop: `1px solid ${bar.positive ? "rgba(51,255,102,0.3)" : "rgba(255,68,68,0.3)"}`,
                          animation: `barGrow 0.6s ease-out ${i * 0.08}s both`,
                          transformOrigin: "bottom center",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-4" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes barGrow {
          from { transform: scaleY(0); }
          to { transform: scaleY(1); }
        }
      `}</style>
    </section>
  );
}
