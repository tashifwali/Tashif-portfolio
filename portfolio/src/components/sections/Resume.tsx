"use client";
 
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, FileText, Eye, X } from "lucide-react";
 
export default function Resume() {
  const [isOpen, setIsOpen] = useState(false);
  const [resumeUrl, setResumeUrl] = useState("");
 
  useEffect(() => {
    async function fetchSettings() {
      try {
        const res = await fetch("/api/settings");
        const data = await res.json();
        if (data.success && data.settings.resumeUrl) {
          setResumeUrl(data.settings.resumeUrl);
        }
      } catch (err) {
        console.error("Failed to fetch resume settings:", err);
      }
    }
    fetchSettings();
  }, []);
 
  const handleDownload = () => {
    if (resumeUrl) {
      window.open(resumeUrl, "_blank");
    } else {
      // Mock download or direct print
      alert("No custom PDF uploaded yet. Launching printable HTML preview. You can save it as a PDF from your browser!");
      setIsOpen(true);
    }
  };
 
  return (
    <section id="resume" className="py-0 relative overflow-hidden px-6 md:px-12 flex justify-center">
      <div className="w-full max-w-4xl relative z-10 text-center">
        <div className="glass-panel p-12 md:p-20 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.03)]">
          
          {/* Section Header */}
          <div className="mb-10">
            <p className="text-xs font-mono text-black uppercase tracking-widest mb-2 font-bold">
              DOCUMENTATION
            </p>
            <h2 className="text-3xl md:text-5xl font-display font-black text-[#1c1c1e]">
              Curriculum <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-dark to-gold">Vitae</span>
            </h2>
            <p className="text-neutral-800 font-mono text-xs mt-4">
              Access my complete academic background, work history, and software capabilities.
            </p>
          </div>
 
          {/* Call to Actions */}
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-neutral-100 border border-gold/30 text-gold animate-float shadow-[0_0_15px_rgba(212,175,55,0.05)]">
              <FileText className="w-12 h-12" />
            </div>
          </div>
 
          <h3 className="text-[#1c1c1e] font-display font-bold text-xl mb-2">
            Tashif Wali - Resume
          </h3>
          <p className="text-gold-dark text-xs md:text-sm font-mono mb-8 font-semibold">
            PDF format • Optimized for ATS scanners & recruiters
          </p>
 
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => setIsOpen(true)}
              className="px-6 py-3.5 rounded font-mono text-xs font-bold text-neutral-750 border border-neutral-300 bg-neutral-50 hover:text-gold btn-gold-glow flex items-center justify-center gap-2 cursor-pointer"
            >
              <Eye className="w-4 h-4" /> VIEW PREVIEW
            </button>
            <button
              onClick={handleDownload}
              className="px-6 py-3.5 rounded font-mono text-xs font-bold text-black bg-gold border border-gold-dark btn-gold-glow flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" /> DOWNLOAD RESUME
            </button>
          </div>
        </div>
 
        {/* Resume Preview Modal */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex justify-center items-center p-4 md:p-10"
              onClick={() => setIsOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 30 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="w-full max-w-4xl bg-white text-[#1a1a2e] rounded-lg shadow-2xl overflow-hidden relative"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header bar */}
                <div className="bg-neutral-950 px-6 py-4 flex justify-between items-center border-b border-white/5">
                  <span className="font-mono text-xs text-neutral-200">RESUME_PREVIEW.HTML</span>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 rounded bg-white/5 hover:bg-white/15 text-white hover:text-neutral-300 transition-smooth cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
 
                {/* Dynamic Resume Content (PDF iframe or placeholder) */}
                {resumeUrl ? (
                  <iframe
                    src={resumeUrl}
                    className="w-full h-[78vh] border-none bg-white"
                    title="Resume PDF Preview"
                  />
                ) : (
                  <div className="p-16 text-center bg-neutral-950 text-white flex flex-col items-center justify-center border-t border-white/5">
                    <FileText className="w-16 h-16 text-neutral-600/30 mb-4 animate-float" />
                    <h3 className="text-xl font-display font-bold text-white mb-2">
                      No Document Uploaded
                    </h3>
                    <p className="text-white text-xs font-mono max-w-xs leading-relaxed opacity-60">
                      Please navigate to the Admin Dashboard under Portfolio Settings to upload your PDF resume file.
                    </p>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
