"use client";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Silky Floating Blobs */}
      <motion.div 
        animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/10 blur-[100px] rounded-full"
      />
      <motion.div 
        animate={{ x: [0, -40, 0], y: [0, 60, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 blur-[120px] rounded-full"
      />

      <div className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-cyan-400 font-mono text-[16px] tracking-[0.4em] mb-4 uppercase"
        >
          Engineered by Riffat Ismail
        </motion.div>
        
        <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-white leading-none">
          DESIGN <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-white to-pink-500">
            <TypeAnimation
              sequence={["EVOLVED", 2000, "AUTOMATED", 2000, "NEURAL", 2000]}
              repeat={Infinity}
            />
          </span>
        </h1>
      </div>
    </section>
  );
}