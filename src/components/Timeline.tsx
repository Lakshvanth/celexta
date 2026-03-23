"use client";

import { motion } from "framer-motion";

const events = [
  { year: "2023", title: "Started as Freelancer", details: "Embarked on a journey to deliver creative and tailored design solutions independently." },
  { year: "2024", title: "Started as Company", details: "Transformed freelancing efforts into a professional company, building a dedicated team." },
  { year: "2024", title: "Completed 30+ Projects", details: "Achieved a major milestone by successfully completing 30 diverse projects." },
  { year: "2025", title: "Expanded Service Portfolio", details: "Introduced new services to cater to diverse client needs, ensuring comprehensive solutions." },
];

export default function Timeline() {
  return (
    <section id="timeline" className="py-24 bg-neutral-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center md:text-left mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-widest text-purple-400 mb-4"
          >
            Our Journey
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold leading-tight"
          >
            The making of <span className="text-neutral-500">Celexta.</span>
          </motion.h3>
        </div>

        <div className="relative border-l border-neutral-800 ml-4 md:ml-0 md:pl-10 lg:pl-0 lg:border-none lg:flex lg:justify-between lg:w-full space-y-12 lg:space-y-0 text-left">
          
          {/* Horizontal line for large screens */}
          <div className="hidden lg:block absolute top-[28px] left-0 w-full h-[1px] bg-neutral-800 -z-10" />

          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="relative pl-8 md:pl-0 lg:w-1/4 lg:pr-8"
            >
              {/* Dot for small/medium screens */}
              <div className="absolute -left-[4.5px] top-1.5 w-[10px] h-[10px] rounded-full bg-purple-500 lg:hidden" />
              
              {/* Dot for large screens */}
              <div className="hidden lg:block w-[14px] h-[14px] rounded-full bg-purple-500 mb-6 border-4 border-black" />

              <h4 className="text-3xl font-black text-white/20 mb-2">{event.year}</h4>
              <h5 className="text-xl font-bold mb-2">{event.title}</h5>
              <p className="text-sm text-neutral-500 leading-relaxed max-w-xs">{event.details}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
