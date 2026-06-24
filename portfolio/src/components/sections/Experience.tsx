"use client";
 
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Cpu, Package, ShoppingCart, Hammer } from "lucide-react";
 
interface ExperienceItem {
  _id?: string;
  role: string;
  company: string;
  duration: string;
  description: string;
  iconType: string;
  order: number;
}
 
export default function Experience() {
  const [experiences, setExperiences] = useState<ExperienceItem[]>([]);
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    async function fetchExperiences() {
      try {
        const res = await fetch("/api/experience");
        const data = await res.json();
        if (data.success && data.experiences) {
          setExperiences(data.experiences);
        }
      } catch (err) {
        console.error("Failed to fetch experiences:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchExperiences();
  }, []);
 
  const getIconProps = (iconType: string) => {
    switch (iconType) {
      case "package":
        return {
          icon: <Package className="w-5 h-5 text-gold" />,
          glow: "border-gold/40 bg-white shadow-sm group-hover:border-gold",
        };
      case "shopping-cart":
        return {
          icon: <ShoppingCart className="w-5 h-5 text-gold" />,
          glow: "border-gold/40 bg-white shadow-sm group-hover:border-gold",
        };
      case "hammer":
        return {
          icon: <Hammer className="w-5 h-5 text-gold" />,
          glow: "border-gold/40 bg-white shadow-sm group-hover:border-gold",
        };
      case "cpu":
      default:
        return {
          icon: <Cpu className="w-5 h-5 text-gold" />,
          glow: "border-gold/40 bg-white shadow-sm group-hover:border-gold",
        };
    }
  };
 
  if (loading) {
    return (
      <section id="experience" className="py-0 relative overflow-hidden px-6 md:px-12 flex justify-center">
        <div className="w-full max-w-4xl relative z-10">
          <div className="glass-panel p-12 md:p-20 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.03)] min-h-[350px] flex items-center justify-center">
            <span className="w-8 h-8 border-4 border-neutral-800 border-t-transparent rounded-full animate-spin" />
          </div>
        </div>
      </section>
    );
  }
 
  if (experiences.length === 0) return null;
 
  return (
    <section id="experience" className="py-0 relative overflow-hidden px-6 md:px-12 flex justify-center">
      {/* Central line background glow */}
      <div className="absolute left-0 bottom-1/4 w-[1px] h-96 bg-gradient-to-t from-neutral-800/40 to-transparent pointer-events-none" />
 
      <div className="w-full max-w-4xl relative z-10">
        <div className="glass-panel p-12 md:p-20 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.03)]">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-xs font-mono text-black uppercase tracking-widest mb-2 font-bold">
              HISTORY TIMELINE
            </p>
            <h2 className="text-3xl md:text-5xl font-display font-black text-[#1c1c1e]">
              Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-dark to-gold">Timeline</span>
            </h2>
            <p className="text-neutral-800 font-mono text-xs mt-4">
              An overview of my academic achievements, retail, warehouse, and general labor work history.
            </p>
          </div>
 
          {/* Timeline Path */}
          <div className="relative border-l border-gold/25 md:ml-28 space-y-12">
            {experiences.map((exp, idx) => {
              const { icon, glow } = getIconProps(exp.iconType);
              return (
                <motion.div
                  key={exp._id || idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="relative pl-8 md:pl-12 group"
                >
                  {/* Year label for desktop */}
                  <div className="hidden md:block absolute -left-28 top-1.5 w-24 text-right font-mono text-xs text-gold-dark tracking-wider uppercase font-semibold">
                    {exp.duration}
                  </div>
 
                  {/* Icon marker bubble */}
                  <div
                    className={`absolute -left-3.5 top-0.5 p-1 border rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${glow}`}
                  >
                    {icon}
                  </div>
 
                  {/* Card Container */}
                  <div className="p-6 rounded glass-card bg-white/82 border border-gold/15 group-hover:border-gold/45 transition-smooth">
                    {/* Duration label for mobile */}
                    <div className="md:hidden inline-block mb-2 font-mono text-[10px] text-gold uppercase font-bold tracking-widest">
                      {exp.duration}
                    </div>
                    
                    <h3 className="text-[#1c1c1e] font-display font-bold text-lg md:text-xl">
                      {exp.role}
                    </h3>
                    <p className="text-gold font-mono text-xs mb-4 uppercase tracking-widest font-semibold">
                      {exp.company}
                    </p>
                    <p className="text-neutral-800 text-xs md:text-sm leading-relaxed whitespace-pre-line">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
 
        </div>
      </div>
    </section>
  );
}
