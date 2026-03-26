"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 pt-20 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-8"
        >
          <div className="mb-6 inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-surface-container-high border border-outline-variant/20">
            <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
            <span className="text-[0.65rem] uppercase tracking-[0.2em] font-bold text-primary">
              Available for Strategic Orchestration
            </span>
          </div>
          <h1 className="text-[clamp(3rem,8vw,5.5rem)] leading-[0.9] font-black tracking-[-0.04em] text-white mb-8">
            Engineering <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-tertiary to-primary-container">
              Sentience
            </span>{" "}
            <br />
            in Code.
          </h1>
          <p className="text-xl md:text-2xl text-on-surface-variant max-w-2xl font-light leading-relaxed mb-10">
            15 years of elite web architecture and AI orchestration. I build
            digital ecosystems that don&apos;t just scale—they evolve.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 rounded-full liquid-gradient text-on-primary-container font-bold tracking-tight hover:shadow-[0_0_30px_rgba(62,144,255,0.4)] transition-all">
              View Ecosystems
            </button>
            <button className="px-8 py-4 rounded-full bg-surface-container-high border border-outline-variant/30 text-white font-bold tracking-tight hover:bg-surface-container-highest transition-all">
              Expertise Brief
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="lg:col-span-4 relative group"
        >
          <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-full group-hover:bg-primary/20 transition-all duration-700"></div>
          <div className="relative aspect-square rounded-[2.5rem] overflow-hidden border border-outline-variant/20 bg-surface-container shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Professional portrait"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3rC_FycVeIaQ01XQC6K35ytk6dMl_G7U_-sK7gvceOa7lpvtg2SanRHz23xVmdF3iLEQoNDeNecIkVoj5fMC_r0pLTh0TwB4zGlhI8U7LyPMjTXjtR30DTeFQgfvCJObwVwRF_f_hxjFBc2q2SQFbyMLW99BX__M3Rr2Dv-6Z0ay49iTVPw0JiVNQROdOFh8jeSpcQvO0OBF6t9oO-U3rwAOuXDlgSxr_TD2Qhs7ZfL7JKapJcCJzub_ZkcClRbnrKP9aE3ykPFQ"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="absolute -bottom-6 -left-6 glass-panel p-6 rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-4">
              <div className="text-4xl font-black text-primary">15+</div>
              <div className="text-[0.65rem] uppercase tracking-widest text-on-surface-variant leading-tight">
                Years of
                <br />
                Execution
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
