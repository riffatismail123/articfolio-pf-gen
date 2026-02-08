"use client";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send, ExternalLink } from "lucide-react";

export default function Contact() {
  const socials = [
    { 
      Icon: Github, 
      href: "https://github.com/riffatismail123", 
      label: "GitHub",
      color: "group-hover:text-white" 
    },
    { 
      Icon: Linkedin, 
      href: "https://linkedin.com/in/riffatismail", 
      label: "LinkedIn",
      color: "group-hover:text-blue-400" 
    },
    { 
      Icon: Mail, 
      href: "riffat.ismail20@gmail.com", 
      label: "Email",
      color: "group-hover:text-cyan-400" 
    },
  ];

  return (
    <section id="contact" className="py-32 px-8 relative">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto rounded-[4rem] p-px bg-linear-to-b from-white/70 to-transparent overflow-hidden"
      >
        <div className="bg-slate-950/80 backdrop-blur-3xl rounded-[3.9rem] p-12 md:p-20 flex flex-col lg:flex-row gap-16">
          
          <div className="lg:w-1/2 space-y-8">
            <div className="space-y-2">
              <h2 className="text-5xl font-black tracking-tighter italic text-white leading-tight">
                Initialize <br/><span className="text-cyan-400">Connection</span>
              </h2>
              <p className="text-white/40 text-lg font-medium">
                Direct access to Riffat Ismail's neural engineering hub.
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              {socials.map(({ Icon, href, label, color }, i) => (
                <motion.a 
                  key={i} 
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.08)" }}
                  className="p-6 rounded-3xl bg-white/5 border border-white/30 flex flex-col items-center gap-3 transition-all group"
                >
                  <Icon size={28} className={`text-white/40 transition-colors ${color}`} />
                  <span className="text-[9px] font-black uppercase tracking-widest text-white/30 group-hover:text-white transition-colors">
                    {label}
                  </span>
                </motion.a>
              ))}
            </div>
          </div>

          <form className="lg:w-1/2 space-y-4">
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="IDENTITY / NAME" 
                className="w-full bg-white/5 border border-white/40 rounded-2xl px-6 py-4 text-sm text-white focus:border-cyan-400 outline-none transition-all placeholder:text-white/20" 
              />
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="w-full bg-white/5 border border-white/40 rounded-2xl px-6 py-4 text-sm text-white focus:border-cyan-400 outline-none transition-all placeholder:text-white/20" 
              />
              <textarea 
                rows={4} 
                placeholder="PROJECT PARAMETERS" 
                className="w-full bg-white/5 border border-white/40 rounded-2xl px-6 py-4 text-sm text-white focus:border-cyan-400 outline-none transition-all placeholder:text-white/20 resize-none" 
              />
            </div>
            <motion.button 
              whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(34,211,238,0.2)" }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-5 rounded-2xl bg-linear-to-r from-cyan-500 to-indigo-600 text-white font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2"
            >
              Broadcast Signal <Send size={14} />
            </motion.button>
          </form>
        </div>
      </motion.div>

      {/* Persistence Footer */}
      <div className="mt-24 border-t border-white/5 pt-12 text-center">
        <div className="flex justify-center gap-12 mb-8">
          {socials.map(({ href, label }, i) => (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold tracking-[0.3em] text-white/20 hover:text-cyan-400 transition-colors uppercase">
              {label}
            </a>
          ))}
        </div>
        <p className="text-[8px] font-mono tracking-[1.2em] uppercase text-white/10">
          Neural Architecture by Riffat Ismail © 2026
        </p>
      </div>
    </section>
  );
}
