"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    text: "Working with Rovex has been an absolute pleasure. Their creativity and attention to detail truly brought our vision to life.",
    author: "Esther Howard",
    role: "Director",
  },
  {
    text: "We couldn't be happier with the final result and have received glowing feedback from both our team and users. Rovex is a true professional.",
    author: "Arlene McCoy",
    role: "CEO",
  },
  {
    text: "Working with Rovex has been an absolute pleasure. Their creativity and attention to detail truly brought our vision to life.",
    author: "nai jex",
    role: "Director",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-32 bg-neutral-950 relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute bottom-0 right-1/4 w-[1000px] h-[600px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-emerald-500 pl-[0.4em]">
              Kind Words
            </span>
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black tracking-tighter text-white"
          >
            What our clients <br />
            <span className="text-neutral-700 italic pr-[0.1em]">say about us.</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="relative p-10 rounded-[48px] bg-white/[0.03] border border-white/5 backdrop-blur-xl flex flex-col justify-between transition-all duration-700 hover:border-emerald-500/20 group h-full"
            >
              {/* Quote Icon */}
              <div className="absolute top-8 right-10 text-emerald-500/10 group-hover:text-emerald-500/20 transition-colors duration-700">
                <Quote size={60} fill="currentColor" />
              </div>

              <div>
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="text-emerald-500" fill="currentColor" />
                  ))}
                </div>
                <p className="text-xl text-neutral-200 leading-relaxed font-light mb-12 italic relative z-10">
                  "{review.text}"
                </p>
              </div>

              <div className="flex items-center gap-4 border-t border-white/5 pt-8 relative z-10">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-neutral-800 to-neutral-700 border border-white/10 flex items-center justify-center text-white font-bold text-sm">
                  {review.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-white tracking-tight">{review.author}</h4>
                  <p className="text-sm text-neutral-500 uppercase tracking-widest font-semibold">{review.role}</p>
                </div>
              </div>

              {/* Card Glow Effect */}
              <div className="absolute inset-0 bg-emerald-500/0 rounded-[48px] group-hover:bg-emerald-500/[0.02] transition-colors duration-1000" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
