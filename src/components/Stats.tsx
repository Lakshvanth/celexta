"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { CheckCircle, Clock, Star } from "lucide-react";

const stats = [
  { value: 98, max: 100, suffix: "%", label: "Client Satisfaction", icon: Star, color: "text-yellow-400", stroke: "stroke-yellow-400" },
  { value: 150, max: 200, suffix: "+", label: "Projects Completed", icon: CheckCircle, color: "text-emerald-400", stroke: "stroke-emerald-400" },
  { value: 12, max: 20, suffix: "+", label: "Years of Experience", icon: Clock, color: "text-blue-400", stroke: "stroke-blue-400" },
];

const RollingNumber = ({ value, suffix }: { value: number; suffix: string }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setDisplayValue(end);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {displayValue}{suffix}
    </span>
  );
};

const ProgressRing = ({ value, max, strokeClass, delay }: { value: number, max: number, strokeClass: string, delay: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const percentage = (value / max) * 100;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div ref={ref} className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <svg className="w-40 h-40 transform -rotate-90">
        <circle
          className="stroke-white/5"
          strokeWidth="4"
          fill="transparent"
          r={radius}
          cx="80"
          cy="80"
        />
        <motion.circle
          className={`${strokeClass} drop-shadow-[0_0_8px_currentColor]`}
          strokeWidth="4"
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx="80"
          cy="80"
          initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
          animate={isInView ? { strokeDashoffset } : { strokeDashoffset: circumference }}
          transition={{ duration: 2, delay, ease: "easeOut" }}
        />
      </svg>
    </div>
  );
};

export default function Stats() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const contentOpacity = useTransform(scrollYProgress, [0.7, 0.95], [1, 0]);

  return (
    <section id="stats" ref={containerRef} className="py-32 bg-black relative border-t border-white/5 overflow-hidden">
      {/* Dynamic background pulse */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.2] mix-blend-overlay z-[5] pointer-events-none" />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-500/10 blur-[150px] rounded-[100%] pointer-events-none" 
      />

      <motion.div 
        style={{ opacity: contentOpacity }}
        className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: "-50px" }}
            className="group relative flex flex-col items-center justify-center p-12 rounded-[40px] bg-white/[0.02] border border-white/10 backdrop-blur-xl transition-all duration-700 hover:bg-white/[0.04] hover:border-white/20 hover:-translate-y-2 shadow-[0_0_40px_rgba(0,0,0,0.5)]"
          >
            {/* Ambient Background Glow inside card */}
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 ${stat.color.replace('text-', 'bg-')}/20 blur-[50px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
            
            <div className="relative w-40 h-40 flex items-center justify-center mb-8">
              <ProgressRing value={stat.value} max={stat.max} strokeClass={stat.stroke} delay={index * 0.2 + 0.5} />
              
              <div className={`w-16 h-16 rounded-full bg-black border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-2xl relative z-10`}>
                <stat.icon size={24} className={`${stat.color} drop-shadow-[0_0_10px_currentColor]`} />
              </div>
            </div>

            <h4 className="text-6xl md:text-7xl font-black text-white mb-4 tracking-tighter drop-shadow-xl relative z-10">
              <RollingNumber value={stat.value} suffix={stat.suffix} />
            </h4>
            
            <div className="flex items-center gap-3 relative z-10">
              <div className={`w-2 h-2 rounded-full ${stat.color.replace('text-', 'bg-')} animate-pulse drop-shadow-[0_0_5px_currentColor]`} />
              <p className="text-xs font-black uppercase tracking-[0.3em] text-neutral-400 group-hover:text-white transition-colors duration-500 text-center pl-[0.3em]">
                {stat.label}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
