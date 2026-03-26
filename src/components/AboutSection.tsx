"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto" id="experience">
      <div className="grid lg:grid-cols-2 gap-24 items-start">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[0.6875rem] uppercase tracking-[0.3em] text-tertiary font-bold mb-4 block">
            Evolutionary Path
          </span>
          <h2 className="text-5xl font-bold tracking-tight mb-8">
            The Technical <br />
            Evolution
          </h2>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8 text-lg text-on-surface-variant leading-relaxed"
        >
          <p>
            My journey began in the era of monolithic architectures, where I
            learned the discipline of clean, rigid structure. As the web shifted
            towards microservices, my focus pivoted to the fluidity of
            distributed systems.
          </p>
          <p>
            Today, I architect at the intersection of{" "}
            <span className="text-white font-medium">
              Generative Intelligence
            </span>{" "}
            and{" "}
            <span className="text-white font-medium">
              Global Cloud Infrastructure
            </span>
            . I don&apos;t just write code; I design systems that anticipate
            user intent and self-optimize through neural integration.
          </p>
          
          <div className="grid grid-cols-2 gap-8 pt-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-xl bg-surface-container-low border border-outline-variant/10"
            >
              <div className="text-white font-bold mb-2">
                Architectural Integrity
              </div>
              <div className="text-sm opacity-60">
                Ensuring 99.99% resilience across high-concurrency SaaS
                platforms.
              </div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-xl bg-surface-container-low border border-outline-variant/10"
            >
              <div className="text-white font-bold mb-2">Neural Synergy</div>
              <div className="text-sm opacity-60">
                Embedding custom-trained LLMs into legacy enterprise workflows.
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
