"use client";
import { motion } from "framer-motion";

export default function TemplateGrid() {
  const templates = ["Cyber", "Minimal", "Executive", "Fusion"];
  
  return (
    <section className="py-24 px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {templates.map((name, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 0.98 }}
            className="relative h-96 rounded-4xl bg-white/5 border border-white/5 overflow-hidden group"
          >
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent z-10" />
            <div className="absolute bottom-8 left-8 z-20">
              <p className="text-white/40 text-[10px] font-black tracking-widest uppercase">Template</p>
              <h4 className="text-2xl font-bold text-white">{name}</h4>
            </div>
            {/* Animated Hover Reveal */}
            <div className="absolute inset-0 bg-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}