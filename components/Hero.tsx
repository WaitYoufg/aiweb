"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const titleWords = ["See", "the", "world."];
const titleWords2 = ["Think", "with", "AI."];

function GlassesModel() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Outer glow ring */}
      <div
        className="absolute w-[480px] h-[480px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,0.4) 0%, rgba(139,92,246,0.2) 40%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Glasses SVG shape */}
      <svg
        viewBox="0 0 500 200"
        className="w-full max-w-[420px] relative z-10"
        style={{ filter: "drop-shadow(0 0 30px rgba(99,102,241,0.5))" }}
      >
        <defs>
          <linearGradient id="lensGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="frameGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a5b4fc" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="100%" stopColor="#a5b4fc" stopOpacity="0.9" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="lensShine" cx="30%" cy="30%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
            <stop offset="100%" stopColor="rgba(99,102,241,0.1)" />
          </radialGradient>
        </defs>

        {/* Left temple */}
        <line x1="2" y1="95" x2="70" y2="95" stroke="url(#frameGrad)" strokeWidth="3.5" strokeLinecap="round" filter="url(#glow)" />
        {/* Right temple */}
        <line x1="498" y1="95" x2="430" y2="95" stroke="url(#frameGrad)" strokeWidth="3.5" strokeLinecap="round" filter="url(#glow)" />

        {/* Left lens frame */}
        <rect x="70" y="55" width="150" height="80" rx="30" ry="30"
          fill="url(#lensGrad)" fillOpacity="0.25"
          stroke="url(#frameGrad)" strokeWidth="2.5"
          filter="url(#glow)"
        />
        {/* Left lens shine */}
        <rect x="70" y="55" width="150" height="80" rx="30" ry="30"
          fill="url(#lensShine)"
        />

        {/* Right lens frame */}
        <rect x="280" y="55" width="150" height="80" rx="30" ry="30"
          fill="url(#lensGrad)" fillOpacity="0.25"
          stroke="url(#frameGrad)" strokeWidth="2.5"
          filter="url(#glow)"
        />
        <rect x="280" y="55" width="150" height="80" rx="30" ry="30"
          fill="url(#lensShine)"
        />

        {/* Bridge */}
        <path d="M 220 95 Q 250 75 280 95"
          fill="none"
          stroke="url(#frameGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          filter="url(#glow)"
        />

        {/* AR scan lines inside left lens */}
        <g clipPath="url(#leftLensClip)" opacity="0.5">
          <clipPath id="leftLensClip">
            <rect x="75" y="60" width="140" height="70" rx="27" ry="27" />
          </clipPath>
          <line x1="90" y1="75" x2="200" y2="75" stroke="#06b6d4" strokeWidth="0.8" strokeDasharray="4,6" />
          <line x1="90" y1="90" x2="200" y2="90" stroke="#6366f1" strokeWidth="0.8" strokeDasharray="4,6" />
          <line x1="90" y1="105" x2="200" y2="105" stroke="#06b6d4" strokeWidth="0.8" strokeDasharray="4,6" />
          <line x1="90" y1="120" x2="200" y2="120" stroke="#6366f1" strokeWidth="0.8" strokeDasharray="4,6" />
          {/* Corner brackets */}
          <path d="M 85 65 L 85 78 M 85 65 L 100 65" stroke="#a5b4fc" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 205 65 L 205 78 M 205 65 L 190 65" stroke="#a5b4fc" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* AI indicator dot on right lens */}
        <circle cx="355" cy="75" r="5" fill="#06b6d4" filter="url(#glow)" />
        <circle cx="355" cy="75" r="8" fill="none" stroke="#06b6d4" strokeWidth="1" opacity="0.5" />

        {/* Subtle lens internal details right */}
        <g clipPath="url(#rightLensClip)" opacity="0.4">
          <clipPath id="rightLensClip">
            <rect x="285" y="60" width="140" height="70" rx="27" ry="27" />
          </clipPath>
          <path d="M 305 90 L 415 90" stroke="#8b5cf6" strokeWidth="0.8" strokeDasharray="3,8" />
          <path d="M 305 105 L 415 105" stroke="#8b5cf6" strokeWidth="0.8" strokeDasharray="3,8" />
        </g>
      </svg>

      {/* Floating info tags */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute left-0 top-1/4 glass rounded-xl px-3 py-2 text-xs"
        style={{ border: "1px solid rgba(99,102,241,0.3)" }}
      >
        <div className="text-indigo-400 font-mono font-medium">AI 引擎</div>
        <div className="text-white/50 mt-0.5">本地端处理</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute right-0 top-1/3 glass rounded-xl px-3 py-2 text-xs"
        style={{ border: "1px solid rgba(6,182,212,0.3)" }}
      >
        <div className="text-cyan-400 font-mono font-medium">32g</div>
        <div className="text-white/50 mt-0.5">超轻镜架</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-1/4 left-1/4 glass rounded-xl px-3 py-2 text-xs"
        style={{ border: "1px solid rgba(139,92,246,0.3)" }}
      >
        <div className="text-violet-400 font-mono font-medium">12h</div>
        <div className="text-white/50 mt-0.5">全天续航</div>
      </motion.div>
    </div>
  );
}

function FloatingOrb({ delay, size, x, y, color }: { delay: number; size: number; x: string; y: string; color: string }) {
  return (
    <motion.div
      className="absolute rounded-full glow-blob"
      style={{
        width: size,
        height: size,
        left: x,
        top: y,
        background: color,
        opacity: 0.3,
      }}
      animate={{
        y: [0, -30, 0, 20, 0],
        x: [0, 15, -10, 0],
        scale: [1, 1.1, 0.95, 1.05, 1],
      }}
      transition={{
        duration: 12 + delay * 2,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

export default function Hero() {
  const scrollToProduct = () => {
    const el = document.querySelector("#product");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden grid-bg"
      style={{ background: "#000000" }}
    >
      {/* Background orbs */}
      <FloatingOrb delay={0} size={600} x="-10%" y="-20%" color="radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)" />
      <FloatingOrb delay={2} size={500} x="60%" y="10%" color="radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)" />
      <FloatingOrb delay={4} size={400} x="30%" y="60%" color="radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)" />

      {/* Top gradient line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 opacity-40"
        style={{ background: "linear-gradient(to bottom, rgba(99,102,241,0.8), transparent)" }}
      />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full pt-24 lg:pt-16">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-12 items-center">

            {/* Left: Text content */}
            <div className="flex flex-col gap-8">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 self-start"
              >
                <div
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-widest uppercase"
                  style={{
                    background: "rgba(99,102,241,0.12)",
                    border: "1px solid rgba(99,102,241,0.3)",
                    color: "#a5b4fc",
                  }}
                >
                  <Sparkles size={12} />
                  AI 智能眼镜
                </div>
              </motion.div>

              {/* Main title */}
              <div className="flex flex-col gap-0">
                {/* Line 1 */}
                <div className="overflow-hidden">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                  >
                    <h1
                      className="text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-none"
                      style={{
                        background: "linear-gradient(135deg, #fff 0%, #c7d2fe 60%, #a5b4fc 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      看见世界。
                    </h1>
                  </motion.div>
                </div>
                {/* Line 2 */}
                <div className="overflow-hidden">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
                  >
                    <h1
                      className="text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-none"
                      style={{
                        background: "linear-gradient(135deg, #67e8f9 0%, #a5b4fc 40%, #c084fc 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      用 AI 思考。
                    </h1>
                  </motion.div>
                </div>
              </div>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.8 }}
                className="text-lg text-white/50 max-w-md leading-relaxed"
              >
                NeuraLens 将人工智能、空间感知与可穿戴设计融为一体，打造出一款几乎感觉不到存在的智能眼镜。
              </motion.p>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.button
                  onClick={scrollToProduct}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="group flex items-center justify-center gap-2 px-7 py-4 rounded-full font-medium text-white cursor-pointer btn-primary"
                >
                  探索产品
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                </motion.button>
                <motion.button
                  onClick={scrollToContact}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center px-7 py-4 rounded-full font-medium cursor-pointer btn-outline text-white/80"
                >
                  预约演示
                </motion.button>
              </motion.div>

              {/* Stats strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="flex gap-8 pt-4 border-t border-white/5"
              >
                {[
                  { value: "32g", label: "超轻佩戴" },
                  { value: "12h", label: "续航时长" },
                  { value: "40+", label: "支持语言" },
                ].map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-1">
                    <span
                      className="text-2xl font-bold"
                      style={{
                        background: "linear-gradient(135deg, #fff, #a5b4fc)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {stat.value}
                    </span>
                    <span className="text-xs text-white/40 tracking-wide">{stat.label}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: Glasses visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative h-[400px] lg:h-[500px]"
            >
              <GlassesModel />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="relative z-10 flex justify-center pb-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <div className="text-xs text-white/30 tracking-widest">向下滚动</div>
          <div
            className="w-px h-12"
            style={{ background: "linear-gradient(to bottom, rgba(99,102,241,0.6), transparent)" }}
          />
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{ background: "linear-gradient(to top, #000, transparent)" }}
      />
    </section>
  );
}
