"use client";
 
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Search, Cpu } from "lucide-react";
 
interface ProjectItem {
  _id?: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  imageUrl: string;
  featured: boolean;
  order: number;
}
 
export default function Projects() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch("/api/projects");
        const data = await res.json();
        if (data.success && data.projects) {
          setProjects(data.projects);
        }
      } catch (err) {
        console.error("Failed to fetch projects:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);
 
  const filteredProjects = projects.filter((project) => {
    const matchText = search.toLowerCase();
    return (
      project.title.toLowerCase().includes(matchText) ||
      project.description.toLowerCase().includes(matchText) ||
      project.technologies.some((tech) => tech.toLowerCase().includes(matchText))
    );
  });
 
  if (loading) {
    return (
      <section id="projects" className="py-0 relative overflow-hidden px-6 md:px-12 flex justify-center">
        <div className="w-full max-w-4xl relative z-10">
          <div className="glass-panel p-12 md:p-20 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.03)] min-h-[400px] flex items-center justify-center">
            <span className="w-8 h-8 border-4 border-neutral-800 border-t-transparent rounded-full animate-spin" />
          </div>
        </div>
      </section>
    );
  }
 
  if (projects.length === 0) return null;
 
  return (
    <section id="projects" className="py-0 relative overflow-hidden px-6 md:px-12 flex justify-center">
      {/* Background radial glow */}
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-[50vw] h-[50vw] rounded-full bg-neutral-900/2 blur-[150px] pointer-events-none" />
 
      <div className="w-full max-w-4xl relative z-10">
        <div className="glass-panel p-12 md:p-20 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.03)]">
          
          {/* Section Header */}
          <div className="flex flex-col items-center text-center mb-12 gap-6">
            <div>
              <p className="text-xs font-mono text-black uppercase tracking-widest mb-2 font-bold">
                PORTFOLIO SHOWCASE
              </p>
              <h2 className="text-3xl md:text-5xl font-display font-black text-[#1c1c1e]">
                Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-dark to-gold">Creations</span>
              </h2>
            </div>
 
            {/* Centered Search bar */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-neutral-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by technology..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-neutral-200/80 border border-neutral-300/40 rounded font-mono text-xs text-[#1c1c1e] placeholder-neutral-600 focus:bg-neutral-100 focus:border-gold focus:shadow-[0_0_10px_rgba(212,175,55,0.15)] focus:outline-none transition-smooth"
              />
            </div>
          </div>
 
          {/* Projects Grid */}
          <div className="flex flex-wrap justify-center gap-6">
            <AnimatePresence mode="wait">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ duration: 0.3 }}
                  className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] max-w-sm rounded-lg overflow-hidden glass-card bg-white/82 flex flex-col group h-full"
                >
                  {/* Thumbnail */}
                  <div className="h-44 relative overflow-hidden border-b border-black/5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.imageUrl || "/placeholder-project.png"}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 filter brightness-95 group-hover:brightness-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent opacity-30" />
                    
                    {project.featured && (
                      <span className="absolute top-4 left-4 px-2 py-1 rounded-sm text-[9px] font-mono text-gold bg-black/90 border border-gold/40 flex items-center gap-1 backdrop-blur-md shadow-sm font-bold">
                        <Cpu className="w-3 h-3" /> FEATURED
                      </span>
                    )}
                  </div>
 
                  {/* Content */}
                  <div className="p-5 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="text-[#1c1c1e] font-display font-bold text-lg mb-2 group-hover:text-neutral-500 transition-smooth">
                        {project.title}
                      </h3>
                      <p className="text-neutral-800 text-xs leading-relaxed mb-6">
                        {project.description}
                      </p>
                    </div>
 
                    <div>
                      {/* Technology tags */}
                      <div className="flex flex-wrap gap-1 mb-4">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-sm text-[9px] font-mono text-neutral-800 bg-neutral-100/80 border border-gold/15 hover:border-gold/45 hover:text-gold transition-all duration-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
 
                      {/* Action buttons */}
                      <div className="flex items-center gap-4 pt-3 border-t border-neutral-200/40">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-[11px] font-mono text-neutral-700 hover:text-gold hover:scale-105 transition-smooth"
                          >
                            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                            </svg>
                            <span>Code</span>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-[11px] font-mono text-neutral-700 hover:text-gold hover:scale-105 transition-smooth"
                          >
                            <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
 
          {/* Empty Search Fallback */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-neutral-700 font-mono text-sm">
                No creations match the selected search query.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
