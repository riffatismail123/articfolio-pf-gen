"use client";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X } from "lucide-react";
import { useState } from "react";
import { TypeAnimation } from "react-type-animation";

export default function AIAssistant() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-10 right-10 z-100">
      <AnimatePresence>
        {open && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-6 w-72 p-6 rounded-3xl bg-slate-900/90 backdrop-blur-2xl border border-white/10 shadow-2xl"
          >
            <p className="text-xs font-bold text-cyan-400 mb-2 uppercase tracking-tighter">AI Assistant</p>
            <div className="text-sm text-white/80 leading-relaxed font-medium">
              <TypeAnimation
                sequence={["Initializing interface...", 1000, "Riffat's engine is ready.", 1000, "How can I help?", 2000]}
                repeat={Infinity}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(!open)}
        className="h-16 w-16 rounded-full bg-linear-to-br from-cyan-400 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20"
      >
        {open ? <X /> : <MessageSquare />}
      </motion.button>
    </div>
  );
}