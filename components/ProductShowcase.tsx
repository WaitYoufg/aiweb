"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const highlights = [
  {
    label: "32g",
    sublabel: "超轻镜架",
    desc: "钛合金镜架工程设计，重量比普通眼镜还轻。",
    pos: "top-6 left-0 lg:-left-8",
    color: "#6366f1",
  },
  {
    label: "AI",
    sublabel: "实时助手",
    desc: "常驻上下文智能，随时问随时听，零等待。",
    pos: "top-6 right-0 lg:-right-8",
    color: "#8b5cf6",
  },
  {
    label: "360°",
    sublabel: "空间音频",
    desc: "骨传导定向音频，听见 AI 的声音，不遮挡现实世界。",
    pos: "bottom-6 left-0 lg:-left-8",
    color: "#06b6d4",
  },
  {
    label: "0%",
    sublabel: "云端依赖",
    desc: "私密本地神经网络处理，数据永远不离开你的镜架。",
    pos: "bottom-6 right-0 lg:-right-8",
    color: "#a78bfa",
  },
];

function ProductRing() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Outer pulse ring */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.15, 0.05, 0.15] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[340px] h-[340px] rounded-full"
        style={{ border: "1px solid rgba(99,102,241,0.4)" }}
      />
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.1, 0.03, 0.1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute w-[400px] h-[400px] rounded-full"
        style={{ border: "1px solid rgba(99,102,241,0.2)" }}
      />

      {/* Center glow */}
      <div
        className="absolute w-[260px] h-[260px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.08) 50%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />

      {/* Glasses SVG */}
      <div className="relative z-10">
        <svg viewBox="0 0 500 200" className="w-[300px] sm:w-[360px]" style={{ filter: "drop-shadow(0 0 40px rgba(99,102,241,0.6))" }}>
          <defs>
            <linearGradient id="pg-lensGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="pg-frameGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a5b4fc" />
              <stop offset="50%" stopColor="#fff" />
              <stop offset="100%" stopColor="#a5b4fc" />
            </linearGradient>
            <filter id="pg-glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <line x1="2" y1="95" x2="70" y2="95" stroke="url(#pg-frameGrad)" strokeWidth="4" strokeLinecap="round" filter="url(#pg-glow)" />
          <line x1="498" y1="95" x2="430" y2="95" stroke="url(#pg-frameGrad)" strokeWidth="4" strokeLinecap="round" filter="url(#pg-glow)" />
          <rect x="70" y="55" width="150" height="80" rx="30" fill="url(#pg-lensGrad)" fillOpacity="0.35" stroke="url(#pg-frameGrad)" strokeWidth="2.5" filter="url(#pg-glow)" />
          <rect x="280" y="55" width="150" height="80" rx="30" fill="url(#pg-lensGrad)" fillOpacity="0.35" stroke="url(#pg-frameGrad)" strokeWidth="2.5" filter="url(#pg-glow)" />
          <path d="M 220 95 Q 250 75 280 95" fill="none" stroke="url(#pg-frameGrad)" strokeWidth="2.5" strokeLinecap="round" filter="url(#pg-glow)" />

          {/* Scan line animation */}
          <g opacity="0.6">
            <clipPath id="lClip"><rect x="75" y="60" width="140" height="70" rx="25" /></clipPath>
            <g clipPath="url(#lClip)">
              <line x1="80" y1="80" x2="210" y2="80" stroke="#67e8f9" strokeWidth="0.8" strokeDasharray="5,8" />
              <line x1="80" y1="95" x2="210" y2="95" stroke="#818cf8" strokeWidth="0.8" strokeDasharray="5,8" />
              <line x1="80" y1="110" x2="210" y2="110" stroke="#67e8f9" strokeWidth="0.8" strokeDasharray="5,8" />
              <path d="M 82 63 L 82 76 M 82 63 L 97 63" stroke="#a5b4fc" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 208 63 L 208 76 M 208 63 L 193 63" stroke="#a5b4fc" strokeWidth="1.5" strokeLinecap="round" />
            </g>
          </g>
        </svg>

        {/* Orbiting dot */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="relative w-full h-full">
            <motion.div
              className="absolute w-3 h-3 rounded-full"
              style={{
                top: "50%",
                left: "100%",
                transform: "translate(-50%, -50%)",
                background: "#06b6d4",
                boxShadow: "0 0 10px rgba(6,182,212,0.8)",
              }}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function ProductShowcase() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="product" className="relative py-32 lg:py-40 overflow-hidden" style={{ background: "#000" }}>
      {/* Subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20 lg:mb-28"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-widest uppercase mb-6"
            style={{
              background: "rgba(99,102,241,0.1)",
              border: "1px solid rgba(99,102,241,0.25)",
              color: "#a5b4fc",
            }}
          >
            产品
          </div>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight"
            style={{
              background: "linear-gradient(135deg, #fff 0%, #c7d2fe 60%, #a5b4fc 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            消失于无形。
            <br />
            生来为你理解世界。
          </h2>
        </motion.div>

        {/* Product visual + info tags */}
        <div className="relative max-w-2xl mx-auto h-[400px] lg:h-[480px]">
          {/* Highlight info cards */}
          {highlights.map((h, i) => (
            <motion.div
              key={h.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className={`absolute z-20 card-glow glass rounded-xl px-4 py-3 min-w-[140px] ${h.pos}`}
              style={{ border: `1px solid rgba(${h.color === "#6366f1" ? "99,102,241" : h.color === "#8b5cf6" ? "139,92,246" : h.color === "#06b6d4" ? "6,182,212" : "167,139,250"},0.25)` }}
            >
              <div
                className="text-xl font-bold mb-0.5"
                style={{
                  background: `linear-gradient(135deg, ${h.color}, rgba(255,255,255,0.9))`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {h.label}
              </div>
              <div className="text-xs font-semibold text-white/80 mb-1">{h.sublabel}</div>
              <div className="text-xs text-white/40 leading-snug hidden sm:block">{h.desc}</div>
            </motion.div>
          ))}

          {/* Center glasses */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute inset-0"
          >
            <ProductRing />
          </motion.div>
        </div>

        {/* Bottom feature row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { title: "全天舒适佩戴", desc: "人体工学设计，支持 12 小时以上持续佩戴" },
            { title: "微型 AR 显示", desc: "仅你可见的清晰叠加画面" },
            { title: "语音优先交互", desc: "无需屏幕，无需触碰，开口即用" },
            { title: "隐私默认保护", desc: "物理 AI 采集指示灯，随时可见" },
          ].map((item) => (
            <div
              key={item.title}
              className="glass card-glow rounded-xl p-5"
              style={{ border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div className="text-sm font-semibold text-white/90 mb-2">{item.title}</div>
              <div className="text-xs text-white/40 leading-relaxed">{item.desc}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
