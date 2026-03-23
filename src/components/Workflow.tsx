"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    num: "01",
    title: "Discovery & Strategy",
    description: "We begin every project with a thorough discovery phase, diving deep into understanding your brand, goals, and audience.",
    color: "from-orange-500 to-amber-500",
    shadow: "shadow-orange-500"
  },
  {
    num: "02",
    title: "Concept Development",
    description: "Once we understand your vision, we move into conceptualization and wireframing structural foundations.",
    color: "from-amber-500 to-yellow-500",
    shadow: "shadow-amber-500"
  },
  {
    num: "03",
    title: "Design & Iteration",
    description: "Our design process is iterative, focusing on pixel-perfect details and highly engaging micro-interactions.",
    color: "from-yellow-500 to-lime-500",
    shadow: "shadow-yellow-500"
  },
  {
    num: "04",
    title: "Development & Execution",
    description: "With designs finalized, our development team brings them to life using modern, scalable tech stacks.",
    color: "from-lime-500 to-green-500",
    shadow: "shadow-lime-500"
  },
];

export default function Workflow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const pathLength = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });
  
  const { scrollYProgress: fadeProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const headerOpacity = useTransform(fadeProgress, [0.6, 0.9], [1, 0]);

  return (
    <section id="workflow" ref={containerRef} className="py-32 relative bg-black border-t border-white/5 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-orange-500/5 blur-[150px] pointer-events-none mix-blend-screen" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.2] pointer-events-none mix-blend-overlay z-[1]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          style={{ opacity: headerOpacity }}
          className="flex flex-col md:flex-row items-start md:items-end justify-between mb-32 gap-8 text-center md:text-left"
        >
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6 justify-center md:justify-start"
            >
              <div className="w-12 h-[2px] bg-gradient-to-r from-orange-500 to-transparent" />
              <span className="text-xs font-black uppercase tracking-[0.4em] text-orange-500 pl-[0.4em]">
                Our Methodology
              </span>
            </motion.div>
            <motion.h3
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-none"
            >
              How we create <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-300 to-neutral-500 italic pr-[0.1em] -mr-[0.1em] pb-[0.1em]">digital magic.</span>
            </motion.h3>
          </div>
        </motion.div>

        <div className="relative pt-10 pb-20">
          {/* Animated Connecting Timeline (Desktop) */}
          <div className="absolute top-[3.25rem] left-0 w-full h-[2px] bg-white/5 hidden lg:block rounded-full overflow-hidden">
            <motion.div 
              style={{ scaleX: pathLength, transformOrigin: "left" }}
              className="w-full h-full bg-gradient-to-r from-orange-500 via-yellow-500 to-lime-500"
            />
          </div>
          
          {/* Animated Connecting Timeline (Mobile) */}
          <div className="absolute top-0 bottom-0 left-[3.25rem] w-[2px] bg-white/5 lg:hidden rounded-full overflow-hidden">
             <motion.div 
              style={{ scaleY: pathLength, transformOrigin: "top" }}
              className="w-full h-full bg-gradient-to-b from-orange-500 via-yellow-500 to-lime-500"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, margin: "-50px" }}
                className="relative group h-full flex flex-row lg:flex-col gap-8 lg:gap-12"
              >
                {/* Active Indicator Node */}
                <div className="relative w-14 h-14 lg:w-16 lg:h-16 flex-shrink-0 rounded-full bg-black border-2 border-white/10 flex items-center justify-center transition-all duration-700 group-hover:border-transparent group-hover:scale-110 z-10 shadow-2xl">
                   {/* Gradient glow bg on hover */}
                   <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${step.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                   
                   <span className="relative z-10 font-black text-white text-lg lg:text-xl font-mono tracking-tighter">
                     {step.num}
                   </span>
                   
                   {/* Expanding pulse */}
                   <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${step.color} -z-10 group-hover:animate-ping opacity-0 group-hover:opacity-40`} />
                </div>

                {/* Card Container */}
                <div className="relative p-8 lg:p-10 rounded-[40px] border border-white/5 bg-neutral-900/40 backdrop-blur-md transition-all duration-700 group-hover:bg-neutral-800/80 group-hover:border-white/10 group-hover:-translate-y-4 flex-grow shadow-[0_0_40px_rgba(0,0,0,0.5)]">
                  
                  {/* Subtle Top Glow */}
                  <div className={`absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                  <h4 className={`text-2xl lg:text-3xl font-black mb-4 tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r ${step.color} transition-all duration-500 drop-shadow-sm pr-[0.1em] -mr-[0.1em] pb-[0.1em]`}>
                    {step.title}
                  </h4>
                  <p className="text-neutral-400 group-hover:text-neutral-300 leading-relaxed text-sm md:text-base font-light transition-colors duration-500">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
