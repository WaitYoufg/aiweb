"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Languages,
  Eye,
  BookOpen,
  Navigation,
  Bell,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Languages,
    title: "实时翻译",
    desc: "直接在耳边听到任何语言的翻译。支持 40 种以上语言，零延迟。",
    color: "#6366f1",
    glow: "rgba(99,102,241,0.2)",
  },
  {
    icon: Eye,
    title: "视觉理解",
    desc: "将目光指向任何事物——菜单、标识、面孔——让 AI 即时解释、识别或描述。",
    color: "#8b5cf6",
    glow: "rgba(139,92,246,0.2)",
  },
  {
    icon: BookOpen,
    title: "会议记忆",
    desc: "自动转录并总结每一段对话，精准区分发言人。",
    color: "#06b6d4",
    glow: "rgba(6,182,212,0.2)",
  },
  {
    icon: Navigation,
    title: "导航叠加",
    desc: "逐向导航仅对你可见，直接叠加在你眼前的真实世界之上。",
    color: "#a78bfa",
    glow: "rgba(167,139,250,0.2)",
  },
  {
    icon: Bell,
    title: "场景感知通知",
    desc: "智能提醒知道何时该打扰你，何时该保持安静。",
    color: "#34d399",
    glow: "rgba(52,211,153,0.2)",
  },
  {
    icon: ShieldCheck,
    title: "隐私优先 AI",
    desc: "所有神经网络运算在本地完成。物理 LED 灯实时显示传感器激活状态。",
    color: "#f472b6",
    glow: "rgba(244,114,182,0.2)",
  },
];

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="features"
      className="relative py-32 lg:py-40 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #000 0%, #03030a 100%)" }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.3), transparent)" }}
      />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 lg:mb-20"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-widest uppercase mb-6"
            style={{
              background: "rgba(99,102,241,0.1)",
              border: "1px solid rgba(99,102,241,0.25)",
              color: "#a5b4fc",
            }}
          >
            核心功能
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
            六种方式，让 AI
            <br />
            改变你感知现实的方式。
          </h2>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
                className="group relative glass card-glow rounded-2xl p-6 lg:p-7 cursor-default overflow-hidden"
                style={{ border: "1px solid rgba(255,255,255,0.07)" }}
              >
                {/* Corner glow on hover */}
                <div
                  className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, ${feature.glow} 0%, transparent 70%)`,
                    filter: "blur(20px)",
                  }}
                />

                {/* Icon */}
                <div
                  className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    background: `${feature.glow}`,
                    border: `1px solid ${feature.color}30`,
                  }}
                >
                  <Icon size={22} style={{ color: feature.color }} />
                </div>

                {/* Content */}
                <h3 className="text-base font-semibold text-white/90 mb-3 tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-sm text-white/45 leading-relaxed">
                  {feature.desc}
                </p>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${feature.color}60, transparent)` }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
