"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Scale, Battery, Monitor, Volume2, Cpu, Wifi, ShieldAlert } from "lucide-react";

const specs = [
  {
    icon: Scale,
    label: "重量",
    value: "32g",
    detail: "钛合金镜架",
    color: "#6366f1",
  },
  {
    icon: Battery,
    label: "续航",
    value: "最长 12h",
    detail: "40 分钟快充",
    color: "#8b5cf6",
  },
  {
    icon: Monitor,
    label: "显示",
    value: "微型 AR",
    detail: "1200nit 微型 OLED 镜片",
    color: "#06b6d4",
  },
  {
    icon: Volume2,
    label: "音频",
    value: "空间音频",
    detail: "骨传导定向扬声器",
    color: "#a78bfa",
  },
  {
    icon: Cpu,
    label: "AI 引擎",
    value: "混合计算",
    detail: "本地处理 + 云端备援",
    color: "#34d399",
  },
  {
    icon: Wifi,
    label: "连接",
    value: "Wi-Fi / 蓝牙",
    detail: "Wi-Fi 6E + 蓝牙 5.3",
    color: "#f59e0b",
  },
  {
    icon: ShieldAlert,
    label: "隐私",
    value: "LED 指示",
    detail: "物理采集指示灯",
    color: "#f472b6",
  },
];

export default function Specs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="specs"
      className="relative py-32 lg:py-40 overflow-hidden"
      style={{ background: "#000" }}
    >
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-25" />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(6,182,212,0.3), transparent)" }}
      />

      {/* Center glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full"
        style={{
          background: "radial-gradient(ellipse, rgba(99,102,241,0.04) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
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
              background: "rgba(6,182,212,0.1)",
              border: "1px solid rgba(6,182,212,0.25)",
              color: "#67e8f9",
            }}
          >
            技术规格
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
            与众不同的设计。
            <br />
            为生活而生的工程。
          </h2>
        </motion.div>

        {/* Specs grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {specs.slice(0, 4).map((spec, i) => {
            const Icon = spec.icon;
            return (
              <motion.div
                key={spec.label}
                initial={{ opacity: 0, y: 25 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.1 + i * 0.07 }}
                className="spec-card glass rounded-2xl p-6 flex flex-col gap-4"
                style={{ border: "1px solid rgba(255,255,255,0.07)" }}
              >
                {/* Icon row */}
                <div className="flex items-center justify-between">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{
                      background: `${spec.color}18`,
                      border: `1px solid ${spec.color}30`,
                    }}
                  >
                    <Icon size={18} style={{ color: spec.color }} />
                  </div>
                  <span
                    className="text-xs font-mono tracking-widest text-white/25 uppercase"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Values */}
                <div>
                  <div className="text-xs text-white/35 uppercase tracking-widest mb-1.5 font-mono">
                    {spec.label}
                  </div>
                  <div
                    className="text-2xl font-bold leading-none mb-1"
                    style={{
                      background: `linear-gradient(135deg, #fff, ${spec.color})`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {spec.value}
                  </div>
                  <div className="text-xs text-white/35">{spec.detail}</div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Second row — 3 cards centered */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4 lg:max-w-3xl lg:mx-auto">
          {specs.slice(4).map((spec, i) => {
            const Icon = spec.icon;
            return (
              <motion.div
                key={spec.label}
                initial={{ opacity: 0, y: 25 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.38 + i * 0.07 }}
                className="spec-card glass rounded-2xl p-6 flex flex-col gap-4"
                style={{ border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div className="flex items-center justify-between">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{
                      background: `${spec.color}18`,
                      border: `1px solid ${spec.color}30`,
                    }}
                  >
                    <Icon size={18} style={{ color: spec.color }} />
                  </div>
                  <span className="text-xs font-mono tracking-widest text-white/25 uppercase">
                    {String(i + 5).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <div className="text-xs text-white/35 uppercase tracking-widest mb-1.5 font-mono">
                    {spec.label}
                  </div>
                  <div
                    className="text-2xl font-bold leading-none mb-1"
                    style={{
                      background: `linear-gradient(135deg, #fff, ${spec.color})`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {spec.value}
                  </div>
                  <div className="text-xs text-white/35">{spec.detail}</div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center text-sm text-white/25 mt-10"
        >
          产品规格如有变动，以最终量产版本为准。
        </motion.p>
      </div>
    </section>
  );
}
