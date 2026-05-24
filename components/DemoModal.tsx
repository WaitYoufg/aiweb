"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, CheckCircle, Loader } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
}

type Status = "idle" | "loading" | "success" | "error";

export default function DemoModal({ open, onClose }: DemoModalProps) {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const { error } = await supabase.from("demo_requests").insert({
      name: form.name.trim(),
      email: form.email.trim(),
      company: form.company.trim() || null,
      message: form.message.trim() || null,
    });

    if (error) {
      setStatus("error");
      setErrorMsg("提交失败，请稍后重试。");
    } else {
      setStatus("success");
    }
  };

  const handleClose = () => {
    onClose();
    // Reset after close animation
    setTimeout(() => {
      setForm({ name: "", email: "", company: "", message: "" });
      setStatus("idle");
      setErrorMsg("");
    }, 300);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] cursor-pointer"
            style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="relative w-full max-w-lg pointer-events-auto rounded-2xl overflow-hidden"
              style={{
                background: "rgba(8,8,20,0.95)",
                border: "1px solid rgba(99,102,241,0.25)",
                boxShadow: "0 0 80px rgba(99,102,241,0.15), 0 0 0 1px rgba(255,255,255,0.04)",
              }}
            >
              {/* Header glow bar */}
              <div
                className="h-px w-full"
                style={{ background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.6), rgba(6,182,212,0.4), transparent)" }}
              />

              <div className="p-7">
                {/* Title row */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-white mb-1">预约演示</h2>
                    <p className="text-sm text-white/40">填写信息，我们将在 24 小时内联系你。</p>
                  </div>
                  <button
                    onClick={handleClose}
                    className="text-white/40 hover:text-white transition-colors p-1 cursor-pointer"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Success state */}
                {status === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center gap-4 py-10"
                  >
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{ background: "rgba(52,211,153,0.15)", border: "1px solid rgba(52,211,153,0.3)" }}
                    >
                      <CheckCircle size={32} style={{ color: "#34d399" }} />
                    </div>
                    <div className="text-center">
                      <p className="text-white font-semibold text-lg mb-1">提交成功！</p>
                      <p className="text-white/40 text-sm">我们已收到你的申请，稍后会通过邮件与你联系。</p>
                    </div>
                    <button
                      onClick={handleClose}
                      className="mt-2 px-6 py-2.5 rounded-full text-sm font-medium text-white cursor-pointer"
                      style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                    >
                      关闭
                    </button>
                  </motion.div>
                ) : (
                  /* Form */
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {/* Name + Email */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs text-white/50 font-medium tracking-wide">
                          姓名 <span className="text-indigo-400">*</span>
                        </label>
                        <input
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="张三"
                          className="w-full px-4 py-2.5 rounded-xl text-sm text-white placeholder-white/25 outline-none transition-all duration-200"
                          style={{
                            background: "rgba(255,255,255,0.05)",
                            border: "1px solid rgba(255,255,255,0.1)",
                          }}
                          onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(99,102,241,0.5)")}
                          onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs text-white/50 font-medium tracking-wide">
                          邮箱 <span className="text-indigo-400">*</span>
                        </label>
                        <input
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="zhang@company.com"
                          className="w-full px-4 py-2.5 rounded-xl text-sm text-white placeholder-white/25 outline-none transition-all duration-200"
                          style={{
                            background: "rgba(255,255,255,0.05)",
                            border: "1px solid rgba(255,255,255,0.1)",
                          }}
                          onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(99,102,241,0.5)")}
                          onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
                        />
                      </div>
                    </div>

                    {/* Company */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-white/50 font-medium tracking-wide">公司 / 机构</label>
                      <input
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="可选"
                        className="w-full px-4 py-2.5 rounded-xl text-sm text-white placeholder-white/25 outline-none transition-all duration-200"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.1)",
                        }}
                        onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(99,102,241,0.5)")}
                        onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
                      />
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs text-white/50 font-medium tracking-wide">备注</label>
                      <textarea
                        name="message"
                        rows={3}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="你对哪些功能最感兴趣？（可选）"
                        className="w-full px-4 py-2.5 rounded-xl text-sm text-white placeholder-white/25 outline-none transition-all duration-200 resize-none"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.1)",
                        }}
                        onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(99,102,241,0.5)")}
                        onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
                      />
                    </div>

                    {/* Error */}
                    {status === "error" && (
                      <p className="text-sm text-red-400 text-center">{errorMsg}</p>
                    )}

                    {/* Submit */}
                    <motion.button
                      type="submit"
                      disabled={status === "loading"}
                      whileHover={{ scale: status === "loading" ? 1 : 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="mt-1 w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-white cursor-pointer transition-opacity"
                      style={{
                        background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                        opacity: status === "loading" ? 0.7 : 1,
                      }}
                    >
                      {status === "loading" ? (
                        <>
                          <Loader size={16} className="animate-spin" />
                          提交中...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          提交申请
                        </>
                      )}
                    </motion.button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
