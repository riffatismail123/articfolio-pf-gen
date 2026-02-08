"use client";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-100 w-full max-w-fit px-4">
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center gap-6 px-6 py-3 rounded-2xl bg-slate-900/60 backdrop-blur-3xl border border-white/10 shadow-2xl"
      >
        <div className="flex flex-col">
          <span className="flex items-center gap-2 font-black text-white italic text-sm">
            <Sparkles className="text-cyan-400" size={16} /> ARTICFOLIO
          </span>
          <span className="text-[11px] text-sky-200 font-mono tracking-widest uppercase"> Riffat Ismail</span>
        </div>
        <div className="h-6 w-px bg-white/10" />
        <div className="flex gap-4">
          <a href="#features" className="text-[16px] font-bold text-white/70 hover:text-cyan-400">FEATURES</a>
          <a href="#about" className="text-[16px] font-bold text-white/70 hover:text-cyan-400">ABOUT</a>
          <a href="#contact" className="text-[16px] font-bold text-white/70 hover:text-cyan-400">CONTACT</a>
        </div>
      </motion.div>
    </nav>
  );
}