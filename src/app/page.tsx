"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WorkflowCard from "@/components/WorkflowCard";
import TemplateGrid from "@/components/TemplateGrid";
import AIAssistant from "@/components/AIAssistant";
import About from "@/components/AboutPage";
import Contact from "@/components/ContactPage";
import { Zap, Cpu, Shield, BarChart } from "lucide-react";

export default function Home() {
  const features = [
    { title: "Neural Engine", value: "99%", icon: Cpu, color: "from-cyan-400 to-blue-600" },
    { title: "Smart Protect", value: "Active", icon: Shield, color: "from-purple-500 to-pink-500" },
    { title: "Ultra Speed", value: "0.2s", icon: Zap, color: "from-amber-400 to-orange-500" },
    { title: "SEO Growth", value: "+85%", icon: BarChart, color: "from-emerald-400 to-teal-600" },
  ];

  return (
    <main className="relative bg-[#020617] selection:bg-cyan-500/30">
      <Navbar />
      <Hero />
      
      <section id="features" className="py-32 px-8 max-w-7xl mx-auto">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.2 } }
          }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((f, i) => (
            <WorkflowCard key={i} {...f} />
          ))}
        </motion.div>
      </section>

      <TemplateGrid />
      <About />
      <Contact />
      <AIAssistant />
    </main>
  );
}