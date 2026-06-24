"use client";
 
import { motion } from "framer-motion";
import { ArrowDown, Code, ArrowRight } from "lucide-react";
 
export default function Hero() {
  const roles = [
    "AI Student",
    "Java Developer",
    "Web Designer",
    "Future Software Engineer",
  ];
 
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 bg-radial-dark pointer-events-none z-1" />
 
      {/* Floating particles back-layer overlay (Simplified neutral shadows) */}
      <div className="absolute top-[20%] left-[10%] w-[30vw] h-[30vw] rounded-full bg-neutral-800/5 blur-[120px] pointer-events-none animate-pulse-slow z-0" />
      <div className="absolute bottom-[20%] right-[10%] w-[30vw] h-[30vw] rounded-full bg-neutral-900/5 blur-[120px] pointer-events-none animate-pulse-slow z-0" />
 
      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-4"
        >
          <span className="px-4 py-1.5 rounded-full text-xs font-mono text-gold bg-neutral-900/50 border border-gold/45 flex items-center gap-1.5 backdrop-blur-md shadow-[0_0_15px_rgba(212,175,55,0.05)]">
            <Code className="w-3.5 h-3.5" /> DEVELOPER PORTFOLIO
          </span>
        </motion.div>
 
        <motion.h1
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-display font-black tracking-tighter text-white mb-6 select-none"
        >
          TASHIF <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-dark via-gold to-gold-light text-neon-glow select-none">WALI</span>
        </motion.h1>
 
        {/* Roles list */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 mb-10 text-base md:text-xl font-mono text-neutral-100"
        >
          {roles.map((role, idx) => (
            <div key={role} className="flex items-center gap-3">
              {idx > 0 && <span className="text-gold/60 hidden md:inline">•</span>}
              <span className="hover:text-gold transition-smooth cursor-default">
                {role}
              </span>
            </div>
          ))}
        </motion.div>
 
        {/* CTA Buttons with Enhanced animations */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-4 rounded font-mono text-sm bg-gold text-black font-bold border border-gold-dark btn-gold-glow flex items-center justify-center gap-2 group cursor-pointer"
          >
            VIEW PROJECTS <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#resume"
            className="w-full sm:w-auto px-8 py-4 rounded font-mono text-sm border border-neutral-600 bg-neutral-950 text-neutral-100 hover:text-gold btn-gold-glow flex items-center justify-center gap-2 cursor-pointer"
          >
            DOWNLOAD RESUME
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 rounded font-mono text-sm bg-neutral-900 border border-neutral-650 text-neutral-200 hover:text-gold btn-gold-glow flex items-center justify-center gap-2 cursor-pointer"
          >
            CONTACT ME
          </a>
        </motion.div>
      </div>
 
      {/* Down Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 0.8, delay: 1, repeat: Infinity, repeatType: "reverse" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-10"
      >
        <span className="text-[10px] font-mono text-gold uppercase tracking-widest">
          Scroll Down
        </span>
        <ArrowDown className="w-4 h-4 text-gold" />
      </motion.div>
    </section>
  );
}
