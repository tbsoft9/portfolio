"use client";

import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="glass-panel p-12 md:p-24 rounded-[3rem] relative overflow-hidden text-center"
      >
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-0 left-0 w-64 h-64 bg-primary blur-[120px]"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-tertiary blur-[120px]"></div>
        </div>
        <div className="relative z-10">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 text-white">
            Let&apos;s Build the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-tertiary">
              Next Frontier
            </span>
          </h2>
          <p className="text-xl text-on-surface-variant max-w-2xl mx-auto mb-12">
            Currently accepting strategic collaborations and high-stakes
            architecture roles.
          </p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-6">
            <a
              className="w-full md:w-auto px-10 py-5 rounded-full liquid-gradient text-on-primary-container font-black text-lg hover:shadow-[0_0_50px_rgba(62,144,255,0.4)] transition-all"
              href="mailto:hello@architect.ai"
            >
              Initialize Brief
            </a>
            <div className="flex gap-4">
              <a
                className="p-4 rounded-full bg-surface-container hover:bg-surface-container-highest border border-outline-variant/20 transition-all flex items-center justify-center"
                href="#"
              >
                <span className="material-symbols-outlined text-white">
                  mail
                </span>
              </a>
              <a
                className="p-4 rounded-full bg-surface-container hover:bg-surface-container-highest border border-outline-variant/20 transition-all flex items-center justify-center"
                href="#"
              >
                <span className="material-symbols-outlined text-white">
                  link
                </span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
