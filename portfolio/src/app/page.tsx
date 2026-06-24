import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import ThreeHeroScene from "@/components/ThreeHeroScene";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Resume from "@/components/sections/Resume";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#0a0a0a] text-white selection:bg-neutral-800 selection:text-white">
        
        {/* Dynamic 3D Hero background scene */}
        <ThreeHeroScene />

        {/* Global Navigation bar */}
        <Navbar />

        {/* Sections Wrapper */}
        <main className="relative z-10 w-full flex flex-col gap-16 md:gap-24 pb-24">
          {/* Landing Hero */}
          <Hero />

          {/* About Section */}
          <About />

          {/* Skills Section */}
          <Skills />

          {/* Projects Section */}
          <Projects />

          {/* Experience Section */}
          <Experience />

          {/* Resume Section */}
          <Resume />

          {/* Contact Section */}
          <Contact />
        </main>

        {/* Footer */}
        <footer className="relative z-10 py-12 border-t border-white/5 bg-[#0a0a0a]">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="font-mono text-[10px] text-white tracking-wider">
              © {new Date().getFullYear()} TASHIF WALI. ALL RIGHTS RESERVED.
            </div>
            <div className="flex gap-6 font-mono text-[10px] text-white uppercase tracking-wider">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-neutral-300 transition-smooth">
                GitHub
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-neutral-300 transition-smooth">
                LinkedIn
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-neutral-300 transition-smooth">
                Twitter
              </a>
            </div>
          </div>
        </footer>

      </div>
    </SmoothScroll>
  );
}
