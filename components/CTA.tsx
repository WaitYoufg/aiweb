"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, CheckCircle, Loader } from "lucide-react";
import { supabase } from "@/lib/supabase";

type EarlyStatus = "idle" | "loading" | "success" | "error";

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [email, setEmail] = useState("");
  const [earlyStatus, setEarlyStatus] = useState<EarlyStatus>("idle");
  const [earlyError, setEarlyError] = useState("");

  const handleEarlyAccess = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEarlyStatus("loading");
    setEarlyError("");

    const { error } = await supabase.from("early_access").insert({ email: email.trim() });

    if (error) {
      if (error.code === "23505") {
        // unique violation — email already registered
        setEarlyError("该邮箱已申请过早期体验。");
      } else {
        setEarlyError("提交失败，请稍后重试。");
      }
      setEarlyStatus("error");
    } else {
      setEarlyStatus("success");
    }
  };

  return (
    <section
      id="contact"
      className="relative py-32 lg:py-48 overflow-hidden"
      style={{ background: "#000" }}
    >
      {/* Dramatic background */}
      <div className="absolute inset-0">
        {/* Central radial glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, rgba(139,92,246,0.08) 30%, transparent 65%)",
            filter: "blur(60px)",
          }}
        />
        {/* Secondary glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        {/* Top beam */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-48 opacity-30"
          style={{ background: "linear-gradient(to bottom, rgba(99,102,241,0.8), transparent)" }}
        />
        {/* Bottom beam */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-48 opacity-20"
          style={{ background: "linear-gradient(to top, rgba(99,102,241,0.6), transparent)" }}
        />
      </div>

      {/* Grid */}
      <div className="absolute inset-0 grid-bg opacity-20" />

      {/* Top divider */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.4), rgba(6,182,212,0.3), transparent)" }}
      />

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-10"
        >
          <div
            className="px-4 py-2 rounded-full text-xs font-medium tracking-widest uppercase"
            style={{
              background: "rgba(99,102,241,0.1)",
              border: "1px solid rgba(99,102,241,0.3)",
              color: "#a5b4fc",
            }}
          >
            早期体验
          </div>
        </motion.div>

        {/* Headline */}
        <div className="overflow-hidden mb-3">
          <motion.h2
            initial={{ y: "100%" }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight"
            style={{
              background: "linear-gradient(135deg, #fff 0%, #c7d2fe 60%, #a5b4fc 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            未来不在
          </motion.h2>
        </div>
        <div className="overflow-hidden mb-3">
          <motion.h2
            initial={{ y: "100%" }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight"
            style={{
              background: "linear-gradient(135deg, #fff 0%, #c7d2fe 60%, #a5b4fc 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            你的屏幕里。
          </motion.h2>
        </div>
        <div className="overflow-hidden mb-10">
          <motion.h2
            initial={{ y: "100%" }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight"
            style={{
              background: "linear-gradient(135deg, #67e8f9 0%, #a5b4fc 50%, #c084fc 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            它就在你的视野之中。
          </motion.h2>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-lg text-white/45 mb-12 max-w-xl mx-auto leading-relaxed"
        >
          加入下一代可穿戴 AI 体验的行列。早期名额有限，先到先得。
        </motion.p>

        {/* CTA — Early Access form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex flex-col items-center gap-4 w-full max-w-md mx-auto"
        >
          {earlyStatus === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3 py-6"
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center"
                style={{ background: "rgba(52,211,153,0.15)", border: "1px solid rgba(52,211,153,0.3)" }}
              >
                <CheckCircle size={28} style={{ color: "#34d399" }} />
              </div>
              <p className="text-white font-semibold">申请成功！</p>
              <p className="text-white/40 text-sm">我们会在产品上线前第一时间通知你。</p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleEarlyAccess}
              className="flex flex-col sm:flex-row gap-3 w-full"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="输入你的邮箱地址"
                className="flex-1 px-5 py-4 rounded-full text-sm text-white placeholder-white/30 outline-none transition-all duration-200"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(99,102,241,0.5)")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)")}
              />
              <motion.button
                type="submit"
                disabled={earlyStatus === "loading"}
                whileHover={{ scale: earlyStatus === "loading" ? 1 : 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="group relative flex items-center justify-center gap-2 px-7 py-4 rounded-full font-semibold text-white cursor-pointer text-sm overflow-hidden shrink-0"
                style={{
                  background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)",
                  boxShadow: "0 0 40px rgba(99,102,241,0.3)",
                  opacity: earlyStatus === "loading" ? 0.7 : 1,
                }}
              >
                {earlyStatus === "loading" ? (
                  <Loader size={16} className="animate-spin" />
                ) : (
                  <>
                    <span>申请早期体验</span>
                    <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                      initial={{ x: "-100%" }}
                      animate={{ x: "200%" }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
                    />
                  </>
                )}
              </motion.button>
            </form>
          )}

          {/* Error message */}
          {earlyStatus === "error" && (
            <p className="text-sm text-red-400">{earlyError}</p>
          )}
        </motion.div>

        {/* Fine print */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.85 }}
          className="mt-4 text-xs text-white/20"
        >
          无需付款 · 预计 2025 年第三季度发货 · 随时可取消
        </motion.p>

        {/* Decorative rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full"
            style={{ border: "1px solid rgba(99,102,241,0.06)" }}
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            className="absolute inset-8 rounded-full"
            style={{ border: "1px solid rgba(139,92,246,0.05)" }}
          />
        </div>
      </div>
    </section>
  );
}
