"use client";
 
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";
 
interface SkillItem {
  _id?: string;
  name: string;
  category: string;
  proficiency: number;
  iconName?: string;
}
 
export default function Skills() {
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    async function fetchSkills() {
      try {
        const res = await fetch("/api/skills");
        const data = await res.json();
        if (data.success && data.skills) {
          setSkills(data.skills);
        }
      } catch (err) {
        console.error("Failed to fetch skills:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchSkills();
  }, []);
 
  const categories = ["All", ...Array.from(new Set(skills.map((s) => s.category)))];
 
  const filteredSkills =
    selectedCategory === "All"
      ? skills
      : skills.filter((s) => s.category === selectedCategory);
 
  const getGlowColor = (category: string) => {
    return "hover:border-gold/60 hover:shadow-[0_4px_20px_rgba(212,175,55,0.08)] text-neutral-800";
  };
 
  const getBarColor = (category: string) => {
    switch (category.toLowerCase()) {
      case "languages":
        return "bg-gold-dark";
      case "frontend":
        return "bg-gold";
      case "backend":
        return "bg-gold-light";
      default:
        return "bg-gold";
    }
  };
 
  if (loading) {
    return (
      <section id="skills" className="py-0 relative overflow-hidden px-6 md:px-12 flex justify-center">
        <div className="w-full max-w-4xl relative z-10">
          <div className="glass-panel p-12 md:p-20 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.03)] min-h-[350px] flex items-center justify-center">
            <span className="w-8 h-8 border-4 border-neutral-800 border-t-transparent rounded-full animate-spin" />
          </div>
        </div>
      </section>
    );
  }
 
  if (skills.length === 0) return null;
 
  return (
    <section id="skills" className="py-0 relative overflow-hidden px-6 md:px-12 flex justify-center">
      <div className="w-full max-w-4xl relative z-10">
        <div className="glass-panel p-12 md:p-20 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.03)]">
          
          {/* Section Title */}
          <div className="text-center mb-12">
            <p className="text-xs font-mono text-black uppercase tracking-widest mb-2 font-bold">
              SKILLS INVENTORY
            </p>
            <h2 className="text-3xl md:text-5xl font-display font-black text-[#1c1c1e]">
              Interactive <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-dark to-gold">Capabilities</span>
            </h2>
            <p className="text-neutral-800 font-mono text-xs max-w-xl mx-auto mt-4">
              A dynamic galaxy of programming languages, design systems, databases, and AI technologies.
            </p>
          </div>
 
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center items-center gap-2 mb-10">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded font-mono text-xs border transition-all duration-300 cursor-pointer ${
                  selectedCategory === category
                    ? "bg-neutral-950 border-gold text-gold shadow-[0_4px_12px_rgba(212,175,55,0.15)] font-bold btn-gold-glow"
                    : "bg-black/5 border-black/5 text-neutral-700 hover:border-gold/50 hover:text-gold btn-gold-glow"
                }`}
              >
                {category.toUpperCase()}
              </button>
            ))}
          </div>
 
          {/* Skills Grid */}
          <div className="flex flex-wrap justify-center gap-4">
            <AnimatePresence mode="wait">
              {filteredSkills.map((skill) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.75rem)] lg:w-[calc(25%-0.75rem)] max-w-[220px] p-5 rounded-xl glass-card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[9px] font-mono text-gold-dark uppercase tracking-widest font-semibold">
                        {skill.category}
                      </span>
                      <Star className="w-3.5 h-3.5 text-gold/60 hover:text-gold fill-gold/10 hover:scale-110 transition-all cursor-pointer" />
                    </div>
                    <h3 className="text-[#1c1c1e] font-display font-bold text-base mb-4">
                      {skill.name}
                    </h3>
                  </div>
 
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-mono text-neutral-750">
                      <span>Proficiency</span>
                      <span>{skill.proficiency}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-black/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.proficiency}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={`h-full rounded-full ${getBarColor(skill.category)}`}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
 
        </div>
      </div>
    </section>
  );
}
