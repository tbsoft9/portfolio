"use client";

import { motion } from "framer-motion";

export default function PortfolioSection() {
  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section className="py-32 px-6 max-w-7xl mx-auto" id="portfolio">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={itemVariants}
        className="mb-20"
      >
        <span className="text-[0.6875rem] uppercase tracking-[0.3em] text-tertiary font-bold mb-4 block">
          Selected Works
        </span>
        <h2 className="text-6xl font-black tracking-tighter">Case Studies</h2>
      </motion.div>

      <div className="space-y-32">
        {/* Project One */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={itemVariants}
          className="grid lg:grid-cols-12 gap-12 items-center"
        >
          <div className="lg:col-span-7">
            <div className="relative group cursor-pointer overflow-hidden rounded-[2rem] border border-outline-variant/20 shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="Nexus Protocol Dashboard"
                className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGgZXdErblz6AQCSWS80-cOrWX-wMWzNis6Fs4wSsR1GnV_eqpeii5bGypnx9n0FrKgOCeXGnAo0PnL01qlasZNFoh4Ew8lm-ApT5JTIvz0-Gc7HBT1caTQAvUsZgNDNyKC4ZaerBcN3TpgUFChnBva_jhN_WqT5OAUsHXkAq8uD80XJgYJI9T3NGNm95Fg9qE5rvl2nE7NJceFgT1thdP4up3lEnicnSn7or1ccw50i3nTj8waT28y5ddZaFCZ-QaFzSBZ3EuoZw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60"></div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="space-y-6">
              <div className="text-primary font-mono text-sm tracking-widest">
                01 / ECOSYSTEM
              </div>
              <h3 className="text-4xl font-bold text-white">Nexus Protocol</h3>
              <p className="text-on-surface-variant text-lg">
                A decentralized data orchestration engine for high-frequency
                financial platforms. Reduced latency by 45% using custom
                edge-caching logic.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <span className="text-xs uppercase font-bold tracking-widest px-3 py-1 bg-surface-container-high rounded border border-outline-variant/10">
                  Rust
                </span>
                <span className="text-xs uppercase font-bold tracking-widest px-3 py-1 bg-surface-container-high rounded border border-outline-variant/10">
                  WASM
                </span>
                <span className="text-xs uppercase font-bold tracking-widest px-3 py-1 bg-surface-container-high rounded border border-outline-variant/10">
                  Kafka
                </span>
              </div>
              <div className="pt-8">
                <button className="group flex items-center gap-3 text-white font-bold transition-all">
                  Full Technical Breakdown
                  <span className="w-8 h-[1px] bg-primary group-hover:w-12 transition-all"></span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Project Two */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={itemVariants}
          className="grid lg:grid-cols-12 gap-12 items-center"
        >
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="space-y-6 lg:text-right">
              <div className="text-tertiary font-mono text-sm tracking-widest">
                02 / INTELLIGENCE
              </div>
              <h3 className="text-4xl font-bold text-white">Ether Frame</h3>
              <p className="text-on-surface-variant text-lg">
                Generative design system that adapts UI components based on
                real-time biometric eye-tracking data.
              </p>
              <div className="pt-4 flex flex-wrap gap-4 lg:justify-end">
                <span className="text-xs uppercase font-bold tracking-widest px-3 py-1 bg-surface-container-high rounded border border-outline-variant/10">
                  PyTorch
                </span>
                <span className="text-xs uppercase font-bold tracking-widest px-3 py-1 bg-surface-container-high rounded border border-outline-variant/10">
                  React
                </span>
                <span className="text-xs uppercase font-bold tracking-widest px-3 py-1 bg-surface-container-high rounded border border-outline-variant/10">
                  Tensorflow
                </span>
              </div>
              <div className="pt-8 flex lg:justify-end">
                <button className="group flex items-center gap-3 text-white font-bold transition-all">
                  <span className="w-8 h-[1px] bg-tertiary group-hover:w-12 transition-all"></span>
                  Explore Interface
                </button>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="relative group cursor-pointer overflow-hidden rounded-[2rem] border border-outline-variant/20 shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="Ether Frame UI"
                className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPiVEAiZ6pPhU_mGQOHT51Nzknz6LlJv92N_apyCbpVSH-ve9HWcsk6GET3qBjOFIJy1Rrj_jRt1cu33n8jQrWZybWD42z0fWdv_YReTGEubiTcL4nX20IEFe17SJbxQ1PFQOpkVXlqXv_C90VKGSJ6vKpBhwMo-zCl2hzGaFDCAPfMOh3sMClm_b1yOZWb7_3U6UOqMBLk1oIAjlyZ1llqGJRjNLqJSazskAX9gTI4mTpbMY_82uZ59-c7lW5o4G-5rDzQzxABgk"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
