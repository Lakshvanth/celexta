"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, MapPin, Phone, SendHorizontal } from "lucide-react";
import { useRef, useState } from "react";
import Magnetic from "./Magnetic";

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const contentOpacity = useTransform(scrollYProgress, [0.7, 0.95], [1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const [isHovered, setIsHovered] = useState(false);

  return (
    <section id="contact" ref={containerRef} className="py-32 md:py-48 relative bg-black overflow-hidden border-t border-white/5 min-h-[100vh] flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div 
          style={{ scale: bgScale }}
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2669&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/50 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10" />
        <div className="absolute top-0 right-0 w-3/4 h-3/4 bg-blue-500/10 blur-[150px] mix-blend-screen z-10 pointer-events-none" />
      </div>

      <motion.div 
        style={{ opacity: contentOpacity }}
        className="max-w-7xl mx-auto px-6 md:px-12 relative z-20 w-full"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-12 h-[2px] bg-gradient-to-r from-blue-500 to-transparent" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400">
                Let's Collaborate
              </span>
            </div>
            
            <h3 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-10 text-white drop-shadow-2xl">
              Start your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600 italic">next chapter.</span>
            </h3>

            <p className="text-lg md:text-xl text-neutral-400 font-light mb-16 max-w-xl leading-relaxed drop-shadow-md">
              Ready to elevate your digital presence? We combine high-end aesthetics with technical precision to build systems that dominate the digital landscape.
            </p>

            <div className="space-y-10 group">
              <div className="flex items-center gap-6 group/item transition-all hover:translate-x-4 duration-500 cursor-pointer">
                <div className="w-16 h-16 rounded-[20px] bg-neutral-900 border border-white/10 flex items-center justify-center group-hover/item:border-blue-500/50 group-hover/item:bg-blue-500/10 transition-all duration-500 shadow-2xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity" />
                  <Mail size={24} className="text-neutral-400 group-hover/item:text-blue-400 transition-colors" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 font-black mb-1">Inquiries</p>
                  <p className="text-xl md:text-2xl font-bold text-white tracking-tight relative inline-block">
                    celextadesign@gmail.com
                    <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-500 transition-all duration-500 group-hover/item:w-full" />
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-6 group/item transition-all hover:translate-x-4 duration-500 cursor-pointer">
                <div className="w-16 h-16 rounded-[20px] bg-neutral-900 border border-white/10 flex items-center justify-center group-hover/item:border-blue-500/50 group-hover/item:bg-blue-500/10 transition-all duration-500 shadow-2xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity" />
                  <Phone size={24} className="text-neutral-400 group-hover/item:text-blue-400 transition-colors" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 font-black mb-1">Direct Line</p>
                  <p className="text-xl md:text-2xl font-bold text-white tracking-tight relative inline-block">
                    +91 8667839838
                    <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-500 transition-all duration-500 group-hover/item:w-full" />
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 group/item transition-all hover:translate-x-4 duration-500 cursor-pointer">
                <div className="w-16 h-16 rounded-[20px] bg-neutral-900 border border-white/10 flex items-center justify-center group-hover/item:border-blue-500/50 group-hover/item:bg-blue-500/10 transition-all duration-500 shadow-2xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity" />
                  <MapPin size={24} className="text-neutral-400 group-hover/item:text-blue-400 transition-colors" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 font-black mb-1">Studio</p>
                  <p className="text-lg md:text-xl font-bold text-white tracking-tight max-w-[300px]">
                    Besant Nagar, Chennai, TN
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="p-8 md:p-12 rounded-[40px] bg-white/[0.03] border border-white/10 backdrop-blur-xl shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden group/form"
          >
            {/* Subtle card glow tracking mouse */}
            <div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1)_0,transparent_50%)] pointer-events-none opacity-50" />
            
            <form className="flex flex-col gap-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2 relative">
                  <label className="text-[9px] font-black uppercase tracking-[0.2em] text-neutral-500 ml-2">First Name</label>
                  <input type="text" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 focus:bg-white/5 focus:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all placeholder:text-neutral-700" placeholder="John" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[9px] font-black uppercase tracking-[0.2em] text-neutral-500 ml-2">Last Name</label>
                  <input type="text" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 focus:bg-white/5 focus:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all placeholder:text-neutral-700" placeholder="Doe" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[9px] font-black uppercase tracking-[0.2em] text-neutral-500 ml-2">Email Address</label>
                <input type="email" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 focus:bg-white/5 focus:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all placeholder:text-neutral-700" placeholder="john@design.com" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[9px] font-black uppercase tracking-[0.2em] text-neutral-500 ml-2">Project Ambition</label>
                <textarea className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 focus:bg-white/5 focus:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all min-h-[160px] resize-none placeholder:text-neutral-700" placeholder="Describe the scale and scope of your vision..." />
              </div>

              <Magnetic intensity={0.2}>
                <button 
                  className="group relative w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.3em] overflow-hidden transition-all active:scale-[0.98] flex items-center justify-center gap-3 mt-4"
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  {/* Ripple & Glow */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  {isHovered && (
                    <motion.div 
                      layoutId="ripple"
                      initial={{ scale: 0, opacity: 0.5 }}
                      animate={{ scale: 4, opacity: 0 }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="absolute inset-0 bg-white rounded-full pointer-events-none"
                    />
                  )}
                  
                  <span className="relative z-10 transition-transform duration-500 group-hover:translate-x-[-10px]">Launch Project</span>
                  <SendHorizontal className="relative z-10 opacity-0 -translate-x-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0" size={18} />
                  
                  {/* Glossy top edge */}
                  <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent pointer-events-none mix-blend-overlay z-10" />
                </button>
              </Magnetic>
            </form>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
