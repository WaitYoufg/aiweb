"use client";

import { motion } from "framer-motion";
import { Globe, Share2, AtSign, Rss } from "lucide-react";

const navGroups = [
  {
    title: "产品",
    links: ["产品概览", "核心功能", "技术规格", "定价"],
  },
  {
    title: "公司",
    links: ["品牌愿景", "加入我们", "媒体报道", "博客"],
  },
  {
    title: "法律",
    links: ["隐私政策", "服务条款", "Cookie 设置", "安全"],
  },
];

const socials = [
  { icon: AtSign, label: "X / Twitter" },
  { icon: Globe, label: "GitHub" },
  { icon: Share2, label: "LinkedIn" },
  { icon: Rss, label: "Blog" },
];

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "#000", borderTop: "1px solid rgba(255,255,255,0.06)" }}
    >
      {/* Subtle top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">

          {/* Brand column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="relative w-8 h-8">
                <div
                  className="absolute inset-0 rounded-full"
                  style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4)" }}
                />
                <div className="absolute inset-[2px] rounded-full bg-black flex items-center justify-center">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ background: "linear-gradient(135deg, #6366f1, #06b6d4)" }}
                  />
                </div>
              </div>
              <span
                className="text-lg font-semibold tracking-tight"
                style={{
                  background: "linear-gradient(135deg, #fff 40%, #a5b4fc)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                NeuraLens
              </span>
            </div>

            <p className="text-sm text-white/35 leading-relaxed max-w-xs">
              让 AI 成为你眼前的第二大脑。可穿戴智能，全新定义。
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <motion.button
                    key={s.label}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={s.label}
                    className="w-9 h-9 rounded-lg flex items-center justify-center cursor-pointer transition-colors duration-200"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(99,102,241,0.4)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.08)";
                    }}
                  >
                    <Icon size={15} className="text-white/50" />
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Nav columns */}
          {navGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-4">
              <div className="text-xs font-semibold text-white/30 uppercase tracking-widest">
                {group.title}
              </div>
              <ul className="flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <button className="text-sm text-white/45 hover:text-white/80 transition-colors duration-200 cursor-pointer text-left">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} NeuraLens 公司 版权所有
          </p>
          <p className="text-xs text-white/15 font-mono tracking-wide">
            未来就在你的视野之中
          </p>
        </div>
      </div>
    </footer>
  );
}
