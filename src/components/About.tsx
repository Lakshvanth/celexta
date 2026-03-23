"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ShieldCheck, Zap, Heart } from "lucide-react";
import { useRef } from "react";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const textOpacity = useTransform(scrollYProgress, [0.6, 0.9], [1, 0]);

  return (
    <section id="about" ref={containerRef} className="py-32 relative bg-black text-white overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Column Text */}
          <motion.div
            style={{ opacity: textOpacity }}
            className="flex flex-col"
          >
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
            >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-10 h-[1px] bg-blue-500" />
              <span className="text-xs font-bold uppercase tracking-[0.4em] text-blue-500">
                The Celexta Story
              </span>
            </div>

            <h3 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] mb-10">
              Where <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-emerald-400 pr-[0.1em] -mr-[0.1em] pb-[0.1em]">
                creativity
              </span>
              <br />meets strategy.
            </h3>
            
            <p className="text-xl text-neutral-400 leading-relaxed mb-12 font-light max-w-xl">
              At Celexta, we don't just design websites—we craft digital ecosystems that resonate, inspire, and convert. We understand that your online presence is the heartbeat of your brand.
            </p>

            <div className="flex flex-wrap gap-10 mb-12 border-t border-white/5 pt-12">
              <div className="group">
                <h4 className="text-6xl font-black mb-3 text-white group-hover:text-blue-500 transition-colors duration-500 tracking-tighter">100%</h4>
                <p className="text-xs text-neutral-500 uppercase tracking-[0.3em] font-bold">Client Satisfaction</p>
              </div>
              <div className="group">
                <h4 className="text-6xl font-black mb-3 text-white group-hover:text-emerald-500 transition-colors duration-500 tracking-tighter">30+</h4>
                <p className="text-xs text-neutral-500 uppercase tracking-[0.3em] font-bold">Projects Delivered</p>
              </div>
            </div>

            <button className="relative group px-10 py-5 bg-white text-black rounded-full font-bold text-sm tracking-widest uppercase overflow-hidden transition-transform active:scale-95">
              <span className="relative z-10 flex items-center gap-2">
                Discover Our Story <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
            </button>
            </motion.div>
          </motion.div>

          {/* Right Column Visuals - Premium Stacking Cards */}
          <div className="relative perspective-1000 h-[600px] flex items-center justify-center">
            
            {/* Background floating card */}
            <motion.div
              initial={{ opacity: 0, y: 100, rotate: -10 }}
              whileInView={{ opacity: 0.1, y: 0, rotate: -5 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="absolute w-[400px] h-[500px] bg-blue-500/20 rounded-[60px] blur-3xl pointer-events-none"
            />

            {/* Main Glass Card */}
            <motion.div
              initial={{ opacity: 0, y: 50, rotate: 5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 2 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative w-full max-w-[450px] aspect-[4/5] rounded-[60px] bg-white/[0.02] border border-white/10 backdrop-blur-3xl overflow-hidden shadow-2xl group"
            >
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1635776062127-d379bfcbb9c8?q=80&w=2532&auto=format&fit=crop')] bg-cover bg-center grayscale opacity-40 transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110 group-hover:opacity-60" />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              
              <div className="absolute bottom-12 left-12 right-12">
                <div className="flex gap-2 mb-4">
                   <div className="w-12 h-1 rounded-full bg-blue-500" />
                   <div className="w-4 h-1 rounded-full bg-white/20" />
                   <div className="w-4 h-1 rounded-full bg-white/20" />
                </div>
                <h4 className="text-3xl font-black text-white leading-tight mb-4 group-hover:text-blue-400 transition-colors">
                  Design is the silent ambassador of your brand.
                </h4>
              </div>
            </motion.div>

            {/* Floating micro-cards */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-20 -right-4 md:-right-12 p-6 rounded-3xl bg-neutral-900/80 backdrop-blur-xl border border-white/10 shadow-2xl flex items-center gap-4 z-20 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                <ShieldCheck size={28} />
              </div>
              <div>
                <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-black">Quality</p>
                <p className="text-sm font-bold text-white">Pixel Perfect</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-20 -left-4 md:-left-12 p-6 rounded-3xl bg-neutral-900/80 backdrop-blur-xl border border-white/10 shadow-2xl flex items-center gap-4 z-20 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform">
                <Zap size={28} />
              </div>
              <div>
                <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-black">Speed</p>
                <p className="text-sm font-bold text-white">Ultra Fast Delivery</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
