"use client";

import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { Paintbrush, Image as ImageIcon, Instagram, Briefcase, Megaphone, ArrowUpRight, Plus } from "lucide-react";
import React, { useRef } from "react";

const services = [
  {
    title: "Logo and Poster Design",
    description: "Our logo and poster design services bring your brand to life with creative visuals that are not only eye-catching but also meaningful and aligned with your brand identity.",
    icon: Paintbrush,
    color: "from-blue-500 to-cyan-500",
    shadow: "shadow-blue-500/20"
  },
  {
    title: "Social Media Design",
    description: "Our social media design services craft engaging and visually stunning content tailored to boost your online presence and effectively connect with your audience.",
    icon: Instagram,
    color: "from-pink-500 to-rose-500",
    shadow: "shadow-pink-500/20"
  },
  {
    title: "Customized Business Design",
    description: "Our customized business design services deliver tailored solutions that perfectly align with your brand's goals, creating unique and impactful designs to elevate your business identity.",
    icon: Briefcase,
    color: "from-emerald-500 to-teal-500",
    shadow: "shadow-emerald-500/20"
  },
  {
    title: "Customized Marketing Design",
    description: "We're a full-service design agency specializing in branding, web design, and creative strategies that elevate businesses.",
    icon: Megaphone,
    color: "from-purple-500 to-indigo-500",
    shadow: "shadow-purple-500/20"
  },
  {
    title: "Other Designing Services",
    description: "We bring creativity and precision to every design project. Our custom design services ensure your brand's story is conveyed effectively across all mediums.",
    icon: ImageIcon,
    color: "from-orange-500 to-amber-500",
    shadow: "shadow-orange-500/20"
  },
];

const ServiceCard = ({ service, index }: { service: any; index: number }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);
  const glowX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / rect.width - 0.5;
    const yPct = mouseY / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-100px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative h-full w-full perspective-1000 z-10"
    >
      <div className="relative p-10 h-full rounded-[40px] bg-black/40 backdrop-blur-2xl border border-white/5 overflow-hidden transition-colors duration-500 group-hover:border-white/10 group-hover:bg-neutral-900/40">
        
        {/* Dynamic Glow Border Effect */}
        <motion.div 
          className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle 250px at ${glowX} ${glowY}, rgba(255,255,255,0.08), transparent 80%)`
          }}
        />

        {/* Hover Gradient Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-[0.05] transition-opacity duration-700 pointer-events-none`} />
        
        {/* Animated Icon Container */}
        <div 
          className={`relative z-10 w-16 h-16 rounded-[24px] bg-black border border-white/10 flex items-center justify-center mb-10 transition-all duration-500 group-hover:scale-110 group-hover:border-transparent ${service.shadow} group-hover:shadow-[0_0_30px_rgba(0,0,0,0.5)]`}
          style={{ transform: "translateZ(40px)" }}
        >
          {/* Inner colored background that blooms on hover */}
          <div className={`absolute inset-0 rounded-[24px] bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
          <service.icon className="relative z-10 text-white opacity-80 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" size={28} />
          
          {/* Subtle outer orbit ring */}
          <div className={`absolute inset-0 rounded-[24px] border border-white/0 group-hover:border-white/20 group-hover:scale-150 transition-all duration-700 opacity-0 group-hover:opacity-100 origin-center`} />
        </div>

        <div style={{ transform: "translateZ(30px)" }} className="relative z-10">
          <h4 className="text-2xl font-black mb-4 tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-neutral-400 transition-all duration-300 pr-[0.1em] -mr-[0.1em] pb-[0.1em]">
            {service.title}
          </h4>
          <p className="text-neutral-400 leading-relaxed font-light text-sm mb-8 group-hover:text-neutral-300 transition-colors duration-300">
            {service.description}
          </p>
        </div>

        {/* Small corner arrow */}
        <div 
          style={{ transform: "translateZ(20px)" }}
          className="absolute bottom-10 right-10 w-12 h-12 rounded-full border border-white/5 flex items-center justify-center bg-white/0 group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-500"
        >
          <ArrowUpRight className="text-neutral-500 group-hover:text-white transition-colors duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" size={20} />
        </div>
      </div>
    </motion.div>
  );
};

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const headerOpacity = useTransform(scrollYProgress, [0.6, 0.9], [1, 0]);
  const yImage = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section id="services" ref={containerRef} className="py-32 bg-black relative overflow-hidden border-t border-white/5">
      
      {/* Premium Background Imagery (Workspace) */}
      <motion.div style={{ y: yImage }} className="absolute inset-0 z-0 opacity-[0.15]">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/50 to-black z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2664&auto=format&fit=crop')] bg-cover bg-center grayscale" />
      </motion.div>

      {/* Abstract Design Shapes / Auroras */}
      <div className="absolute inset-0 pointer-events-none z-[1] overflow-hidden mix-blend-screen opacity-50">
        <motion.div 
          animate={{ rotate: 360, scale: [1, 1.2, 1] }} 
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[30%] -right-[10%] w-[800px] h-[800px] bg-blue-900/30 rounded-full blur-[150px]" 
        />
        <motion.div 
          animate={{ rotate: -360, scale: [1, 1.3, 1] }} 
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[20%] left-[0%] w-[900px] h-[900px] bg-indigo-900/20 rounded-full blur-[180px]" 
        />
      </div>

      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] pointer-events-none mix-blend-overlay z-[2]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          style={{ opacity: headerOpacity }}
          className="flex flex-col md:flex-row items-start md:items-end justify-between mb-24 gap-8"
        >
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-12 h-[2px] bg-gradient-to-r from-blue-500 to-transparent" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400">
                Core Capabilities
              </span>
            </motion.div>
            <motion.h3
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] text-white"
            >
              Strategic <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-300 to-neutral-600 italic pr-[0.1em] -mr-[0.1em] pb-[0.1em]">solutions</span>,<br />
              Digital Excellence.
            </motion.h3>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div key={index} className="h-[400px]">
              <ServiceCard service={service} index={index} />
            </div>
          ))}

          {/* Call to action card */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: "-100px" }}
            className="h-[400px] rounded-[40px] bg-white group overflow-hidden relative shadow-[0_30px_80px_-20px_rgba(255,255,255,0.2)] border border-white/20"
          >
            {/* Animated mesh inside CTA card */}
            <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-700 mix-blend-multiply">
              <motion.div 
                animate={{ scale: [1, 1.5, 1], rotate: [0, 90, 0] }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -top-1/2 -right-1/2 w-full h-full bg-blue-400 blur-[80px] rounded-full"
              />
            </div>

            <div className="relative z-10 p-10 flex flex-col h-full bg-white/20">
              <div className="flex-grow">
                <div className="w-16 h-16 rounded-[24px] bg-black border border-neutral-200 flex items-center justify-center mb-10 transition-all duration-500 group-hover:scale-110">
                   <Plus className="text-white" size={28} />
                </div>
                <h4 className="text-2xl md:text-3xl font-black mb-4 tracking-tighter leading-[1.1] text-black">
                  Need something <span className="text-blue-600 italic">bespoke?</span>
                </h4>
                <p className="text-neutral-600 leading-relaxed font-medium text-sm max-w-[240px]">
                  We craft unique digital systems tailored to your complex business ecosystem.
                </p>
              </div>
              
              <div className="mt-auto">
                <button className="group/btn relative w-full py-4 bg-black text-white rounded-full font-black text-[10px] tracking-[0.3em] uppercase overflow-hidden transition-all active:scale-[0.98] shadow-2xl flex items-center justify-center gap-3">
                  <span className="relative z-10">Start Project</span>
                  <ArrowUpRight className="relative z-10 opacity-0 -translate-x-4 transition-all group-hover/btn:opacity-100 group-hover/btn:translate-x-0" size={16} />
                  <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
