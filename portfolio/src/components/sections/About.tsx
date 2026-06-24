"use client";
 
import { motion } from "framer-motion";
import { GraduationCap, Code2, Palette } from "lucide-react";
 
export default function About() {
  const cards = [
    {
      icon: <GraduationCap className="w-8 h-8 text-gold" />,
      title: "BS Artificial Intelligence",
      subtitle: "Academic Enrollment",
      subtitleColor: "text-gold-dark",
      description:
        "Currently pursuing a Bachelor of Science in Artificial Intelligence. Gaining expertise in neural networks, machine learning algorithms, data analysis, and cognitive science.",
      borderColor: "border-gold",
    },
    {
      icon: <Code2 className="w-8 h-8 text-gold" />,
      title: "Java Developer",
      subtitle: "Systems Engineering",
      subtitleColor: "text-gold-dark",
      description:
        "Passionate about solid software engineering principles. Proficient in Object-Oriented Programming (OOP), algorithms, data structures, and building robust backends.",
      borderColor: "border-gold",
    },
    {
      icon: <Palette className="w-8 h-8 text-gold" />,
      title: "Web Designer",
      subtitle: "Creative Architect",
      subtitleColor: "text-gold-dark",
      description:
        "Creating beautiful, high-fidelity UI/UX and web assets. Expertly blending modern tools like Next.js, React, and custom Tailwind styling into seamless applications.",
      borderColor: "border-gold",
    },
  ];
 
  const stats = [
    { value: "BS AI", label: "Enrolled Program" },
    { value: "OOP", label: "Strong Core" },
    { value: "NextJS", label: "Web Framework" },
    { value: "MongoDB", label: "NoSQL DB" },
  ];
 
  return (
    <section id="about" className="py-0 relative overflow-hidden px-6 md:px-12 flex justify-center">
      {/* Background glowing line */}
      <div className="absolute right-0 top-1/4 w-[1px] h-96 bg-gradient-to-b from-neutral-800/40 to-transparent pointer-events-none" />
 
      <div className="w-full max-w-4xl relative z-10">
        <div className="glass-panel p-12 md:p-20 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.03)]">
          
          {/* Title */}
          <div className="text-center mb-12">
            <p className="text-xs font-mono text-black uppercase tracking-widest mb-2 font-bold">
              PROFILE OVERVIEW
            </p>
            <h2 className="text-3xl md:text-5xl font-display font-black text-[#1c1c1e]">
              Pioneering The <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-dark to-gold">Digital Frontier</span>
            </h2>
          </div>
 
          {/* Bio Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Bio Text */}
            <div className="lg:col-span-7 space-y-6">
              <h3 className="text-xl md:text-2xl font-mono font-medium text-[#1c1c1e]">
                Who is Tashif Wali?
              </h3>
              <p className="text-neutral-800 leading-relaxed text-sm md:text-base">
                I am a driven software creator specializing in bridge systems between complex algorithms and immersive UI design. As an AI student, I explore deep-level neural architectures and automation pipelines, while as a web designer and developer, I write interactive, beautiful applications.
              </p>
              <p className="text-neutral-800 leading-relaxed text-sm md:text-base">
                My philosophy centers around clean OOP concepts, structural integrity in backend systems, and modern luxury design principles on the web interface. I aim to merge high-end visual aesthetics with data-driven code logic to design Vercel-level digital platforms.
              </p>
 
              {/* Statistics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
                {stats.map((stat, i) => (
                  <div
                    key={i}
                    className="p-4 rounded bg-black/5 border border-neutral-200/30 text-center sm:text-left hover:border-neutral-400 hover:bg-black/10 transition-smooth"
                  >
                    <div className="text-base md:text-lg font-display font-black text-neutral-800">
                      {stat.value}
                    </div>
                    <div className="text-[9px] font-mono text-gold-dark uppercase mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
 
            {/* Interactive Cards */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {cards.map((card, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className={`p-6 rounded-lg glass-card bg-white/82 flex gap-5 border-l-4 ${card.borderColor}`}
                >
                  <div className="flex-shrink-0 p-2 rounded bg-black/5 h-fit border border-black/5">
                    {card.icon}
                  </div>
                  <div>
                    <h4 className="text-[#1c1c1e] font-display font-semibold text-lg">
                      {card.title}
                    </h4>
                    <p className={`${card.subtitleColor} text-[10px] font-mono uppercase mb-2`}>
                      {card.subtitle}
                    </p>
                    <p className="text-neutral-800 text-xs md:text-sm leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
 
          </div>
 
        </div>
      </div>
    </section>
  );
}
