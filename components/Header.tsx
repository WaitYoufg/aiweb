"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "产品", href: "#product" },
  { label: "功能", href: "#features" },
  { label: "愿景", href: "#vision" },
  { label: "参数", href: "#specs" },
  { label: "联系我们", href: "#contact" },
];

interface HeaderProps {
  onBookDemo: () => void;
}

export default function Header({ onBookDemo }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(0,0,0,0.75)"
            : "rgba(0,0,0,0.3)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderBottom: scrolled
            ? "1px solid rgba(255,255,255,0.07)"
            : "1px solid transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <motion.a
              href="#"
              className="flex items-center gap-2 group"
              whileHover={{ scale: 1.02 }}
            >
              {/* Logo mark */}
              <div className="relative w-8 h-8">
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4)",
                  }}
                />
                <div
                  className="absolute inset-[2px] rounded-full bg-black flex items-center justify-center"
                >
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{
                      background: "linear-gradient(135deg, #6366f1, #06b6d4)",
                    }}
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
            </motion.a>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="text-sm text-white/60 hover:text-white transition-colors duration-200 tracking-wide cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* CTA button */}
            <div className="hidden md:flex items-center">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={onBookDemo}
                className="relative px-5 py-2.5 text-sm font-medium rounded-full cursor-pointer overflow-hidden group"
                style={{
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                }}
              >
                <span className="relative z-10 text-white">预约演示</span>
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: "linear-gradient(135deg, #818cf8, #a78bfa)",
                  }}
                />
              </motion.button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-white/70 hover:text-white transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-16 left-0 right-0 z-40 md:hidden glass-strong"
            style={{
              background: "rgba(0,0,0,0.9)",
              backdropFilter: "blur(30px)",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left text-white/70 hover:text-white transition-colors py-2 text-base cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => { setMobileOpen(false); onBookDemo(); }}
                className="mt-2 btn-primary rounded-full px-5 py-3 text-sm font-medium text-white cursor-pointer"
              >
                预约演示
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
