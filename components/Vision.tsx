"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: "98%", label: "免手持交互率", sub: "相比智能手机仅 12%" },
  { value: "40+", label: "支持语言数量", sub: "实时翻译" },
  { value: "12h", label: "日常续航时长", sub: "全力使用模式" },
];

export default function Vision() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="vision"
      className="relative py-32 lg:py-40 overflow-hidden"
      style={{ background: "#000" }}
    >
      {/* Background glow blobs */}
      <div
        className="absolute -top-20 -left-40 w-[500px] h-[500px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute -bottom-20 -right-40 w-[500px] h-[500px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      {/* Top divider */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.25), transparent)" }}
      />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: Headline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-widest uppercase mb-8"
              style={{
                background: "rgba(99,102,241,0.1)",
                border: "1px solid rgba(99,102,241,0.25)",
                color: "#a5b4fc",
              }}
            >
              我们的愿景
            </div>

            <h2
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight"
              style={{
                background: "linear-gradient(135deg, #fff 0%, #c7d2fe 50%, #a5b4fc 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              让 AI 静静地
              <br />
              活在你的视野之中。
            </h2>

            {/* Decorative line */}
            <div
              className="mt-8 w-24 h-px"
              style={{ background: "linear-gradient(90deg, rgba(99,102,241,0.6), transparent)" }}
            />

            {/* Ambient lines decoration */}
            <div className="mt-10 space-y-2 opacity-30">
              {[80, 60, 40].map((w, i) => (
                <div
                  key={i}
                  className="h-px rounded"
                  style={{
                    width: `${w}%`,
                    background: "linear-gradient(90deg, rgba(99,102,241,0.5), transparent)",
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Right: Text + stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex flex-col gap-10"
          >
            <p className="text-lg text-white/55 leading-relaxed">
              NeuraLens 为一个未来而生——在那里，智能不再被锁在手机或电脑里。它随你移动，看见你看见的，在你需要时倾听，在你不需要时悄然隐去。
            </p>

            <p className="text-base text-white/35 leading-relaxed">
              我们相信，下一个计算时代不是更大的屏幕——而是根本没有屏幕。你的眼镜成为界面，你的声音成为输入，周围的世界成为画布。
            </p>

            {/* Stats */}
            <div className="flex flex-col gap-5">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="glass rounded-xl p-5 flex items-start gap-5"
                  style={{ border: "1px solid rgba(255,255,255,0.07)" }}
                >
                  {/* Value */}
                  <div
                    className="text-3xl font-bold shrink-0 leading-none"
                    style={{
                      background: "linear-gradient(135deg, #fff, #a5b4fc)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {stat.value}
                  </div>
                  {/* Labels */}
                  <div>
                    <div className="text-sm font-semibold text-white/85 mb-1">{stat.label}</div>
                    <div className="text-xs text-white/35">{stat.sub}</div>
                  </div>
                  {/* Accent bar */}
                  <div
                    className="ml-auto self-center w-1 h-8 rounded-full shrink-0"
                    style={{ background: "linear-gradient(to bottom, #6366f1, #8b5cf6)" }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
