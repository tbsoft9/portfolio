"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function TopNavBar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 w-full z-50 bg-slate-950/60 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]"
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-4">
        <div className="text-xl font-black tracking-tighter text-blue-200 uppercase">
          ARCHITECT.AI
        </div>
        <div className="hidden md:flex items-center gap-8 font-sans tracking-tight text-sm font-medium">
          <Link
            className="text-slate-400 hover:text-white transition-colors"
            href="#experience"
          >
            Experience
          </Link>
          <Link
            className="text-slate-400 hover:text-white transition-colors"
            href="#services"
          >
            Services
          </Link>
          <Link
            className="text-slate-400 hover:text-white transition-colors"
            href="#portfolio"
          >
            Portfolio
          </Link>
          <Link
            className="text-slate-400 hover:text-white transition-colors"
            href="#insights"
          >
            Insights
          </Link>
        </div>
        <button className="px-6 py-2.5 rounded-full liquid-gradient text-on-primary-container font-bold text-sm hover:scale-105 active:scale-95 transition-all">
          Contact Me
        </button>
      </div>
    </motion.nav>
  );
}
