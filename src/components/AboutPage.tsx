"use client";
import { motion } from "framer-motion";
import { Sparkles, Brain } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative min-h-screen flex items-center py-32 px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        
        {/* Silky Image/Art Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "circOut" }}
          className="relative group"
        >
          <div className="absolute -inset-10 bg-linear-to-r from-cyan-500/20 to-purple-600/20 blur-[120px] rounded-full group-hover:opacity-100 transition-opacity" />
          <div className="relative p-1 rounded-[3rem] bg-linear-to-b from-white/20 to-transparent">
            <div className="bg-slate-900/90 backdrop-blur-3xl rounded-[2.9rem] p-16 flex flex-col items-center text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="mb-10"
              >
                <Brain size={80} className="text-cyan-400 opacity-60" />
              </motion.div>
              <h3 className="text-3xl text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.9)] italic mb-2 tracking-tighter">Riffat Ismail</h3>
              <p className="text-white/70 font-mono text-[10px] uppercase tracking-[0.4em]">The Neural Architect</p>
            </div>
          </div>
        </motion.div>

        {/* Content Side */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-cyan-400 font-bold text-[10px] tracking-widest uppercase"
          >
            <Sparkles size={14} /> Design Philosophy
          </motion.div>
          <h2 className="text-6xl font-black tracking-tighter leading-none">
            Where Intelligence <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-300 via-white to-indigo-400">Meets Aesthetics.</span>
          </h2>
          <p className="text-white/60 text-xl leading-relaxed max-w-lg">
            Developed by <strong>Riffat Ismail</strong>, this generator represents the peak of automated creativity. We don't just build grids; we engineer digital legacies that breathe and move.
          </p>
          <div className="flex gap-6 pt-4">
             {[ "V3 Engine", "Ultra Responsive", "Silky UX" ].map((tag) => (
               <span key={tag} className="text-[10px] font-black text-white/30 border border-white/5 px-4 py-1 rounded-full">{tag}</span>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
}