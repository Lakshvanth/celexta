"use client";

import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { useEffect, useRef } from "react";
import Magnetic from "./Magnetic";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse Parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const smoothMouseX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 40, damping: 20 });
  
  const backgroundX = useTransform(smoothMouseX, [-0.5, 0.5], ["-3%", "3%"]);
  const backgroundY = useTransform(smoothMouseY, [-0.5, 0.5], ["-3%", "3%"]);
  
  const floatingX1 = useTransform(smoothMouseX, [-0.5, 0.5], ["-15%", "15%"]);
  const floatingY1 = useTransform(smoothMouseY, [-0.5, 0.5], ["-15%", "15%"]);
  
  const floatingX2 = useTransform(smoothMouseX, [-0.5, 0.5], ["15%", "-15%"]);
  const floatingY2 = useTransform(smoothMouseY, [-0.5, 0.5], ["15%", "-15%"]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = e.clientX / innerWidth - 0.5;
      const y = e.clientY / innerHeight - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const headerY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0.2, 0.9], [1, 0]);

  const words1 = "Where".split(" ");
  const words2 = "creativity".split(" ");
  const words3 = "meets".split(" ");
  const words4 = "strategy".split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      }
    }
  };

  const wordVariants: any = {
    hidden: { opacity: 0, y: 30, filter: "blur(6px)", scale: 0.95 },
    visible: { 
      opacity: 1, y: 0, filter: "blur(0px)", scale: 1, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-32 pb-32 overflow-hidden bg-black"
    >
      {/* Background Image with Mouse Parallax */}
      <motion.div 
        style={{ x: backgroundX, y: backgroundY }}
        className="absolute inset-[-5%] w-[110%] h-[110%] z-0"
      >
        <div className="absolute inset-0 bg-black/70 z-10" />
        <div 
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2669&auto=format&fit=crop')] bg-cover bg-center"
          style={{ filter: "grayscale(80%) contrast(120%) brightness(40%)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black z-10" />
      </motion.div>

      {/* Animated Gradient Mesh & Spotlights */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none mix-blend-screen">
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            x: [0, 120, 0],
            y: [0, -80, 0],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "backInOut" }}
          className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-[100%] bg-blue-600/30 blur-[130px] rotate-[20deg]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.4, 1],
            x: [0, -100, 0],
            y: [0, 120, 0],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "circInOut" }}
          className="absolute bottom-[10%] -right-[10%] w-[60%] h-[60%] rounded-full bg-purple-600/20 blur-[160px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.6, 1],
            opacity: [0.1, 0.4, 0.1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[30%] left-[40%] w-[40%] h-[40%] rounded-full bg-emerald-500/10 blur-[120px]"
        />
      </div>

      {/* Floating 3D Elements */}
      <motion.div 
        style={{ x: floatingX1, y: floatingY1 }} 
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute z-[2] w-[30vw] h-[30vw] min-w-[300px] min-h-[300px] border border-white/[0.03] rounded-full top-[5%] right-[-5%] backdrop-blur-[2px] bg-white/[0.01]" 
      />
      <motion.div 
        style={{ x: floatingX2, y: floatingY2 }} 
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="absolute z-[2] w-[40vw] h-[40vw] min-w-[400px] min-h-[400px] border border-white/[0.02] rounded-full bottom-[-10%] left-[-10%] backdrop-blur-[1px] bg-white/[0.01]" 
      />

      {/* Grain & Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.25] pointer-events-none mix-blend-overlay z-[5] mix-blend-screen" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full text-center relative z-20">


        <motion.div
          style={{ opacity, y: headerY }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-14"
        >
          <div className="text-6xl sm:text-7xl md:text-8xl lg:text-[11rem] font-black tracking-tighter leading-[0.9] flex flex-col items-center justify-center relative">
            
            {/* Ambient text glow */}
            <div className="absolute inset-0 bg-blue-500/10 blur-[120px] -z-10 rounded-[100%] scale-150 pointer-events-none" />

            <div className="flex flex-wrap justify-center gap-x-4 lg:gap-x-8">
              {words1.filter(Boolean).map((word, i) => (
                <motion.span key={i} variants={wordVariants} className="text-white drop-shadow-xl inline-block">
                  {word}
                </motion.span>
              ))}
              <span className="w-full hidden md:block" />
            </div>
            
            <div className="flex flex-wrap justify-center gap-x-8">
              {words2.filter(Boolean).map((word, i) => (
                <motion.span key={i} variants={wordVariants} className="text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-200 to-neutral-600 drop-shadow-2xl inline-block pr-[0.1em] -mr-[0.1em] pb-[0.1em]">
                  {word}
                </motion.span>
              ))}
              <span className="w-full hidden md:block" />
            </div>

            <div className="flex flex-wrap justify-center gap-x-4 lg:gap-x-8">
              {words3.filter(Boolean).map((word, i) => (
                <motion.span key={i} variants={wordVariants} className="text-white drop-shadow-xl inline-block">
                  {word}
                </motion.span>
              ))}
              {words4.filter(Boolean).map((word, i) => (
                <motion.span key={i} variants={wordVariants} className="italic font-light text-neutral-400 drop-shadow-lg inline-block pr-[0.1em] -mr-[0.1em] pb-[0.1em]">
                  {word}
                </motion.span>
              ))}
            </div>

          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg sm:text-xl md:text-3xl text-neutral-400 max-w-3xl mx-auto mb-16 font-light leading-relaxed tracking-tight"
        >
          We architect digital ecosystems. <br className="hidden md:block" />
          A nexus where <span className="text-white font-medium border-b border-white/20 pb-1">high-end design</span> accelerates exponential growth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Magnetic intensity={0.3}>
            <button className="group relative px-10 py-5 bg-white text-black font-black text-[11px] uppercase tracking-[0.2em] rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.15)] flex items-center gap-3">
              <span className="relative z-10">Explore Masterpieces</span>
              <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-neutral-200 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.8)_0%,transparent_50%)] mix-blend-overlay transition-opacity duration-500 pointer-events-none" />
            </button>
          </Magnetic>
          
          <Magnetic intensity={0.15}>
            <button className="group relative px-10 py-5 bg-black/40 backdrop-blur-md border border-white/10 text-white font-black text-[11px] uppercase tracking-[0.2em] rounded-full transition-all hover:scale-105 hover:bg-white/10 hover:border-white/20 active:scale-95 flex items-center gap-3 overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)]">
              <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white transition-colors duration-500">
                <Play size={10} className="ml-0.5 text-white group-hover:text-black transition-colors" fill="currentColor" />
              </div>
              <span className="relative z-10">Showreel</span>
            </button>
          </Magnetic>
        </motion.div>
      </div>
      
      {/* Scroll indicator with dynamic height and glow */}
      <motion.div 
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-70 pointer-events-none z-20"
      >
        <span className="text-[9px] uppercase tracking-[0.5em] font-black mix-blend-difference text-white">Scroll</span>
        <div className="relative w-[1px] h-20 bg-gradient-to-b from-white/50 to-transparent">
          <motion.div 
            animate={{ top: ["0%", "100%", "0%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 -translate-x-1/2 w-[3px] h-[15px] bg-white rounded-full shadow-[0_0_12px_white]"
          />
        </div>
      </motion.div>
    </section>
  );
}
