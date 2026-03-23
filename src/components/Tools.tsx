"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const tools = [
  { name: "Figma", logo: "/tool-1.svg", color: "#F24E1E", size: "w-24 h-24 md:w-32 md:h-32", delay: 0 },
  { name: "Framer", logo: "/tool-2.svg", color: "#0055FF", size: "w-20 h-20 md:w-28 md:h-28", delay: 0.2 },
  { name: "Illustrator", logo: "/tool-3.svg", color: "#FF9A00", size: "w-16 h-16 md:w-24 md:h-24", delay: 0.4 },
  { name: "Adobe XD", logo: "/tool-4.svg", color: "#FF61F6", size: "w-20 h-20 md:w-24 md:h-24", delay: 0.1 },
  { name: "InDesign", logo: "/tool-5.svg", color: "#FF3366", size: "w-16 h-16 md:w-20 md:h-20", delay: 0.3 },
  { name: "Photoshop", logo: "/tool-6.svg", color: "#31A8FF", size: "w-24 h-24 md:w-32 md:h-32", delay: 0.5 },
  { name: "Lightroom", logo: "/tool-7.svg", color: "#31A8FF", size: "w-20 h-20 md:w-24 md:h-24", delay: 0.2 },
  { name: "InCopy", logo: "/tool-8.svg", color: "#FF3366", size: "w-16 h-16 md:w-20 md:h-20", delay: 0.4 },
];

export default function Tools() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const headerOpacity = useTransform(scrollYProgress, [0.6, 0.9], [1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <section id="tools" ref={containerRef} className="py-32 bg-black relative border-t border-white/5 overflow-hidden min-h-[80vh] flex flex-col justify-center">
      {/* Animated Gradient Background */}
      <motion.div 
        style={{ scale: bgScale }}
        className="absolute inset-0 pointer-events-none z-0"
      >
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.2] mix-blend-overlay z-[5] mix-blend-screen" />
        <motion.div 
          animate={{ rotate: 360, scale: [1, 1.1, 1] }} 
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen" 
        />
        <motion.div 
          animate={{ rotate: -360, scale: [1, 1.2, 1] }} 
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[10%] right-[20%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[150px] mix-blend-screen" 
        />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        <motion.div
           style={{ opacity: headerOpacity }}
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
           viewport={{ once: true }}
           className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-12 h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-purple-400 pl-[0.4em]">
              Creative Arsenal
            </span>
          </div>
          <h3 className="text-5xl md:text-8xl font-black tracking-tighter text-white leading-[0.9]">
            The instruments of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 to-neutral-500 italic pr-[0.1em] -mr-[0.1em] pb-[0.1em]">innovation.</span>
          </h3>
        </motion.div>
        
        {/* Floating Tool Badges grid */}
        <div className="relative w-full h-full min-h-[400px] flex flex-wrap justify-center items-center gap-6 md:gap-10">
          {tools.map((tool, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: tool.delay, type: "spring", bounce: 0.4 }}
              viewport={{ once: true, margin: "-50px" }}
              className={`relative group ${tool.size} rounded-[30px] md:rounded-[40px] flex items-center justify-center`}
            >
              {/* Floating animation wrapper */}
              <motion.div
                animate={{ y: [0, -15, 0], rotate: [0, 2, -2, 0] }}
                transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }}
                className="w-full h-full relative"
              >
                <div className="absolute inset-0 bg-neutral-900/40 backdrop-blur-xl border border-white/10 rounded-[30px] md:rounded-[40px] shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:bg-neutral-800/60 overflow-hidden" 
                     style={{ boxShadow: `0 0 40px ${tool.color}15` }}>
                  
                  {/* Inner glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl" style={{ backgroundColor: tool.color }} />
                  
                  {/* Glossy top edge */}
                  <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white-[0.05] to-transparent pointer-events-none mix-blend-overlay" />
                </div>
                
                {/* Icon Image */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 md:p-6 transition-transform duration-500 group-hover:scale-110">
                  <div 
                    className="w-full h-full relative drop-shadow-xl transition-all duration-300"
                    style={{ filter: `drop-shadow(0 0 10px ${tool.color}40)` }}
                  >
                    <img 
                      src={tool.logo} 
                      alt={tool.name}
                      className="w-full h-full object-contain filter "
                    />
                  </div>
                </div>
                
                {/* Tool Name Tooltip */}
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:-translate-y-2 pointer-events-none">
                  <div className="bg-white text-black px-4 py-1.5 rounded-full text-[10px] uppercase font-black tracking-widest shadow-[0_10px_30px_rgba(255,255,255,0.2)] whitespace-nowrap">
                    {tool.name}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
