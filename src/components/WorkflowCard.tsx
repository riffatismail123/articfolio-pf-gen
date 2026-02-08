"use client";
import { motion } from "framer-motion";

export default function WorkflowCard({ title, value, icon: Icon, color }: any) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
      }}
      whileHover={{ y: -10, transition: { duration: 0.2 } }}
      className="group relative p-8 rounded-4xl bg-white/3 border border-white/10 hover:bg-white/[0.07] hover:border-white/20 transition-all duration-500"
    >
      <div className={`absolute inset-0 bg-linear-to-br ${color} opacity-0 group-hover:opacity-5 blur-3xl transition-opacity`} />
      
      <div className={`mb-8 p-4 rounded-2xl bg-linear-to-br ${color} w-fit text-white shadow-2xl group-hover:scale-110 transition-transform`}>
        <Icon size={24} />
      </div>
      
      <p className="text-white/40 text-xs font-mono uppercase tracking-widest mb-2">{title}</p>
      <h3 className={`text-5xl font-black text-transparent bg-clip-text bg-linear-to-br ${color}`}>
        {value}
      </h3>
    </motion.div>
  );
}