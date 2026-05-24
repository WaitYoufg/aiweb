"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Plane, Users, GraduationCap, MapPin, Lightbulb } from "lucide-react";

const scenarios = [
  {
    icon: Plane,
    title: "旅行出行",
    desc: "实时导航陌生城市。读懂标识、点餐下单、翻译对话——全程无需触碰手机。",
    color: "#6366f1",
    bg: "rgba(99,102,241,0.08)",
    border: "rgba(99,102,241,0.2)",
    lines: ["rgba(99,102,241,0.4)", "rgba(139,92,246,0.2)"],
  },
  {
    icon: Users,
    title: "会议办公",
    desc: "NeuraLens 捕捉每一个字，自动提炼关键决策。你全心投入当下，它帮你处理记录。",
    color: "#8b5cf6",
    bg: "rgba(139,92,246,0.08)",
    border: "rgba(139,92,246,0.2)",
    lines: ["rgba(139,92,246,0.4)", "rgba(99,102,241,0.2)"],
  },
  {
    icon: GraduationCap,
    title: "学习探索",
    desc: "对眼前任何事物发问，即时获取背景知识、解释与定义，不打断你的思维流。",
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.08)",
    border: "rgba(6,182,212,0.2)",
    lines: ["rgba(6,182,212,0.4)", "rgba(99,102,241,0.2)"],
  },
  {
    icon: MapPin,
    title: "城市导航",
    desc: "逐向指引悄然投影在视野一角。抬头看路，双手自由，始终在轨。",
    color: "#a78bfa",
    bg: "rgba(167,139,250,0.08)",
    border: "rgba(167,139,250,0.2)",
    lines: ["rgba(167,139,250,0.4)", "rgba(139,92,246,0.2)"],
  },
  {
    icon: Lightbulb,
    title: "创意工作",
    desc: "口述想法，捕捉灵感，随时随地搜索研究。NeuraLens 是消除创作摩擦的终极工具。",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.08)",
    border: "rgba(245,158,11,0.2)",
    lines: ["rgba(245,158,11,0.4)", "rgba(251,191,36,0.2)"],
  },
];

function ScenarioCard({ scenario, i, inView }: { scenario: (typeof scenarios)[0]; i: number; inView: boolean }) {
  const Icon = scenario.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 + i * 0.09 }}
      className="group relative rounded-2xl p-6 lg:p-7 cursor-default overflow-hidden flex flex-col gap-5 card-glow"
      style={{
        background: scenario.bg,
        border: `1px solid ${scenario.border}`,
        minHeight: 220,
      }}
    >
      {/* Abstract background lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
        {[0, 1, 2].map((j) => (
          <div
            key={j}
            className="absolute"
            style={{
              bottom: `${20 + j * 30}%`,
              left: 0,
              right: 0,
              height: 1,
              background: `linear-gradient(90deg, transparent 0%, ${scenario.lines[0]} 30%, ${scenario.lines[1]} 70%, transparent 100%)`,
              opacity: 0.3 - j * 0.08,
            }}
          />
        ))}
        {/* Corner accent */}
        <div
          className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle, ${scenario.color} 0%, transparent 70%)`,
            filter: "blur(30px)",
          }}
        />
      </div>

      {/* Icon */}
      <div
        className="relative w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
        style={{
          background: `${scenario.color}20`,
          border: `1px solid ${scenario.color}40`,
        }}
      >
        <Icon size={20} style={{ color: scenario.color }} />
      </div>

      {/* Text */}
      <div className="relative flex flex-col gap-2 flex-1">
        <h3 className="text-base font-semibold text-white/90">{scenario.title}</h3>
        <p className="text-sm text-white/45 leading-relaxed">{scenario.desc}</p>
      </div>

      {/* Bottom hover line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${scenario.color}80, transparent)` }}
      />
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="experience"
      className="relative py-32 lg:py-40 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #03030a 0%, #000 100%)" }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.25), transparent)" }}
      />
      <div className="absolute inset-0 grid-bg opacity-20" />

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
            使用场景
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
            一副眼镜。
            <br />
            每一个当下。
          </h2>
          <p className="mt-5 text-white/40 max-w-xl mx-auto text-lg">
            NeuraLens 无缝融入你一天中的每一个时刻。
          </p>
        </motion.div>

        {/* Scenario cards — 3 + 2 grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {scenarios.slice(0, 3).map((s, i) => (
            <ScenarioCard key={s.title} scenario={s} i={i} inView={inView} />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5 mt-4 lg:mt-5">
          {scenarios.slice(3).map((s, i) => (
            <ScenarioCard key={s.title} scenario={s} i={i + 3} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
