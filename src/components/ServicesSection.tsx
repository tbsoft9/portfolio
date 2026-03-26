"use client";

import { motion } from "framer-motion";

export default function ServicesSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section className="py-32 px-6 max-w-7xl mx-auto" id="services">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="text-center mb-20"
        variants={itemVariants}
      >
        <span className="text-[0.6875rem] uppercase tracking-[0.3em] text-tertiary font-bold mb-4 block">
          Core Capabilities
        </span>
        <h2 className="text-5xl font-black tracking-tight">
          Systematic Mastery
        </h2>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {/* Large Card */}
        <motion.div
          variants={itemVariants}
          className="md:col-span-2 group relative overflow-hidden rounded-3xl bg-surface-container border border-outline-variant/10 p-10 hover:border-primary/30 transition-all duration-500"
        >
          <div className="relative z-10">
            <span className="material-symbols-outlined text-primary text-4xl mb-6">
              architecture
            </span>
            <h3 className="text-3xl font-bold mb-4">Web Architecture</h3>
            <p className="text-on-surface-variant max-w-md mb-8">
              Building the skeletal framework of the modern web. From
              edge-computed runtimes to globally distributed database layers.
            </p>
            <ul className="flex flex-wrap gap-3">
              <li className="px-4 py-1.5 rounded-full bg-surface-container-highest text-xs font-bold uppercase tracking-wider">
                Next.js
              </li>
              <li className="px-4 py-1.5 rounded-full bg-surface-container-highest text-xs font-bold uppercase tracking-wider">
                Kubernetes
              </li>
              <li className="px-4 py-1.5 rounded-full bg-surface-container-highest text-xs font-bold uppercase tracking-wider">
                GraphQL
              </li>
            </ul>
          </div>
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all"></div>
        </motion.div>

        {/* Vertical Card */}
        <motion.div
          variants={itemVariants}
          className="group bg-gradient-to-br from-surface-container to-surface-container-low rounded-3xl border border-outline-variant/10 p-10 flex flex-col justify-between hover:border-tertiary/30 transition-all duration-500"
        >
          <div>
            <span className="material-symbols-outlined text-tertiary text-4xl mb-6">
              psychology
            </span>
            <h3 className="text-2xl font-bold mb-4">AI Integration</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Strategic deployment of RAG systems and autonomous agents within
              commercial ecosystems.
            </p>
          </div>
          <div className="mt-8 flex justify-end">
            <span className="material-symbols-outlined text-on-surface-variant group-hover:text-tertiary group-hover:translate-x-2 transition-all">
              arrow_forward
            </span>
          </div>
        </motion.div>

        {/* Regular Card */}
        <motion.div
          variants={itemVariants}
          className="group bg-surface-container rounded-3xl border border-outline-variant/10 p-10 hover:border-primary-container/30 transition-all duration-500"
        >
          <span className="material-symbols-outlined text-primary-container text-4xl mb-6">
            dynamic_feed
          </span>
          <h3 className="text-2xl font-bold mb-4">Scalable SaaS</h3>
          <p className="text-sm text-on-surface-variant">
            Designing for growth. Systems that handle 10k users today and 10m
            tomorrow without code debt.
          </p>
        </motion.div>

        {/* Wide Card */}
        <motion.div
          variants={itemVariants}
          className="md:col-span-2 group relative overflow-hidden rounded-3xl glass-panel p-10 flex flex-col md:flex-row items-center gap-10"
        >
          <div className="md:w-1/2">
            <h3 className="text-2xl font-bold mb-4">Technical Strategy</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
              Consulting for C-suite executives on technology roadmaps that
              align perfectly with fiscal targets and market windows.
            </p>
            <button className="text-primary text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
              Request Audit{" "}
              <span className="material-symbols-outlined text-sm">
                north_east
              </span>
            </button>
          </div>
          <div className="md:w-1/2 w-full h-48 bg-surface-container-highest rounded-2xl border border-outline-variant/10 overflow-hidden relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent absolute"></div>
              <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-primary/30 to-transparent absolute"></div>
              <div className="text-[0.6rem] font-mono text-primary/40 uppercase tracking-[0.5em]">
                System Matrix
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
