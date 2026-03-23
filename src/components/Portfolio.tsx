"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Eye, Plus } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";

const projects = [
  {
    title: "Celestial Redesign",
    description: "Distinct identity systems crafted for modern businesses.",
    image: "/work-1.jpg",
    tags: ["Branding", "UI/UX"],
    color: "from-blue-600 to-indigo-600"
  },
  {
    title: "Neuro Synth",
    description: "Visual narratives that capture attention and communicate.",
    image: "/work-2.png",
    tags: ["Graphic", "Interactive"],
    color: "from-purple-600 to-pink-600"
  },
  {
    title: "Obelisk Arch",
    description: "Premium stationery that leaves a lasting impression.",
    image: "/work-3.jpg",
    tags: ["Branding", "Graphic"],
    color: "from-emerald-600 to-teal-600"
  },
  {
    title: "Altruisty Corporate",
    description: "Conversion-focused digital experiences for enterprises.",
    image: "/altruisty.png",
    tags: ["Web Design", "UI/UX"],
    color: "from-orange-600 to-red-600"
  },
  {
    title: "Flow State App",
    description: "Engaging digital interfaces that prioritize user flow.",
    image: "/work-4.jpeg",
    tags: ["App", "Interactive", "UI/UX"],
    color: "from-cyan-600 to-blue-600"
  },
  {
    title: "Dads Biryani",
    description: "Bespoke digital solutions for food & hospitality.",
    image: "/dads-biryani.png",
    tags: ["Web Design", "Branding"],
    color: "from-amber-600 to-orange-600"
  },
];

const categories = ["All", "UI/UX", "Branding", "Web Design", "Interactive", "Graphic", "App"];

export default function Portfolio() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  
  const [filter, setFilter] = useState("All");
  const filteredProjects = projects.filter(p => filter === "All" || p.tags.includes(filter));

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const headerOpacity = useTransform(scrollYProgress, [0.6, 0.9], [1, 0]);

  // Horizontal scroll buttons
  const scrollNext = () => {
    if (scrollTrackRef.current) {
      scrollTrackRef.current.scrollBy({ left: 600, behavior: "smooth" });
    }
  };

  const scrollPrev = () => {
    if (scrollTrackRef.current) {
      scrollTrackRef.current.scrollBy({ left: -600, behavior: "smooth" });
    }
  };

  return (
    <section id="portfolio" ref={containerRef} className="py-32 bg-black relative overflow-hidden flex flex-col">
      {/* Abstract Background Lights */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.25] pointer-events-none mix-blend-overlay z-[2] mix-blend-screen" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-40">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-blue-900/40 blur-[150px]"
        />
        <motion.div 
          animate={{ scale: [1, 1.5, 1], rotate: [0, -90, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-20%] right-[-10%] w-[70vw] h-[70vw] rounded-full bg-purple-900/30 blur-[200px]"
        />
      </div>

      <div className="w-full mx-auto px-6 md:px-12 relative z-10 flex-shrink-0">
        <motion.div 
          style={{ opacity: headerOpacity }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 max-w-7xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-12 h-[2px] bg-gradient-to-r from-blue-500 to-transparent" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400">
                Curated Masterpieces
              </span>
            </div>
            <h3 className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tighter text-white leading-[0.9]">
              Where Art Meets <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-300 to-neutral-600 italic pr-[0.1em] -mr-[0.1em] pb-[0.1em]">Precision.</span>
            </h3>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="flex flex-col items-end gap-6"
          >
            {/* Category Filters */}
            <div className="flex flex-wrap justify-end gap-2 max-w-sm">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-[10px] uppercase font-black tracking-[0.2em] transition-all duration-300 border ${
                    filter === cat 
                    ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.3)]" 
                    : "bg-black/50 text-neutral-400 border-white/10 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="flex items-center gap-4 hidden md:flex">
              <button 
                onClick={scrollPrev}
                className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 active:scale-95 text-white"
              >
                <ArrowLeft size={20} />
              </button>
              <button 
                onClick={scrollNext}
                className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 active:scale-95 text-white"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Horizontal Scroll Gallery */}
      <div className="w-full relative z-10 py-10">
        <div 
          ref={scrollTrackRef}
          className="flex overflow-x-auto gap-8 px-6 md:px-12 pb-12 pt-4 snap-x snap-mandatory hide-scroll-bar scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                key={project.title}
                className="flex-shrink-0 w-[85vw] md:w-[60vw] lg:w-[45vw] aspect-[4/3] rounded-[40px] snap-center group relative overflow-hidden bg-neutral-900 border border-white/10 cursor-pointer"
              >
                {/* Background Image Image */}
                <motion.div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-110"
                  style={{ backgroundImage: `url(${project.image})` }}
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                
                {/* Ambient Colored glow on hover */}
                <div className={`absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t ${project.color} opacity-0 group-hover:opacity-40 transition-opacity duration-700 mix-blend-overlay blur-xl`} />

                {/* Top Tags */}
                <div className="absolute top-8 left-8 right-8 flex justify-between items-start">
                  <div className="flex gap-2 flex-wrap max-w-[70%]">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-4 py-2 bg-black/40 backdrop-blur-md rounded-full text-[9px] uppercase tracking-[0.2em] font-black text-white border border-white/10 shadow-2xl overflow-hidden relative">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* Decorative Plus */}
                  <div className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 group-hover:scale-100 scale-50 transition-all duration-500 rotate-90 group-hover:rotate-0">
                    <Plus size={20} />
                  </div>
                </div>

                {/* Bottom Content Area */}
                <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row md:items-end justify-between gap-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <div>
                    <h4 className="text-3xl md:text-5xl font-black text-white mb-3 tracking-tighter drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] inline-block relative pr-[0.1em] -mr-[0.1em]">
                      {project.title}
                    </h4>
                    <p className="text-neutral-300 text-sm md:text-base font-light max-w-sm drop-shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      {project.description}
                    </p>
                  </div>
                  
                  {/* View Project Button */}
                  <div className="relative overflow-hidden rounded-full shadow-2xl">
                    <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
                    <button className="relative z-10 flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white group-hover:text-black transition-colors duration-500 font-black text-[10px] uppercase tracking-[0.2em]">
                      View Masterpiece <Eye size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Mobile Swipe Indicator */}
      <div className="w-full flex justify-center mt-4 md:hidden opacity-50 relative z-20">
        <span className="text-[10px] font-black uppercase tracking-[0.3em] font-mono">Swipe to explore</span>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scroll-bar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </section>
  );
}
