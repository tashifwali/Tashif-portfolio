"use client";
 
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import confetti from "canvas-confetti";
 
export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
 
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
 
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setStatus("error");
      setErrorMsg("All fields are required.");
      return;
    }
 
    setLoading(true);
    setStatus("idle");
 
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
 
      const data = await res.json();
 
      if (res.ok && data.success) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        // Burst monochromatic confetti!
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#ffd700", "#d4af37", "#f3e5ab", "#ffffff"],
        });
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Failed to submit message. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMsg("An unexpected network error occurred.");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <section id="contact" className="py-0 relative overflow-hidden px-6 md:px-12 flex justify-center">
      {/* Background neon grid lines */}
      <div className="absolute right-[10%] bottom-[10%] w-[35vw] h-[35vw] rounded-full bg-neutral-900/5 blur-[130px] pointer-events-none" />
 
      <div className="w-full max-w-4xl relative z-10">
        <div className="glass-panel p-12 md:p-20 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.03)] relative">
          
          {/* Section Header */}
          <div className="text-center mb-10">
            <p className="text-xs font-mono text-black uppercase tracking-widest mb-2 font-bold">
              COMMUNICATIONS
            </p>
            <h2 className="text-3xl md:text-5xl font-display font-black text-[#1c1c1e]">
              Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-dark to-gold">Touch</span>
            </h2>
            <p className="text-neutral-800 font-mono text-xs mt-4">
              Send an encrypted transmission. Data will be saved in the database.
            </p>
          </div>
          
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center py-12 flex flex-col items-center gap-4"
              >
                <CheckCircle2 className="w-16 h-16 text-neutral-700 animate-bounce" />
                <h3 className="text-[#1c1c1e] font-display font-bold text-2xl">
                  Transmission Received!
                </h3>
                <p className="text-neutral-800 text-sm max-w-sm leading-relaxed">
                  Your message has been securely stored in the MongoDB datastore. I will review it shortly.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 px-5 py-2.5 rounded font-mono text-xs border border-neutral-300 text-neutral-600 hover:border-neutral-500 hover:text-black hover:bg-neutral-50 transition-smooth cursor-pointer"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </motion.div>
            ) : (
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* Form Errors */}
                {status === "error" && (
                  <div className="p-4 rounded bg-red-950/20 border border-red-500/20 text-red-400 text-xs font-mono flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errorMsg}</span>
                  </div>
                )}
 
                {/* Name & Email Group */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-[10px] font-mono text-gold-dark uppercase tracking-widest font-semibold">
                      Name / Identity
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3 bg-neutral-200/80 border border-neutral-300/40 focus:bg-neutral-105 focus:border-gold focus:shadow-[0_0_10px_rgba(212,175,55,0.15)] rounded font-mono text-xs text-[#1c1c1e] placeholder-neutral-600 focus:outline-none transition-smooth"
                      required
                    />
                  </div>
  
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-[10px] font-mono text-gold-dark uppercase tracking-widest font-semibold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. john@example.com"
                      className="w-full px-4 py-3 bg-neutral-200/80 border border-neutral-300/40 focus:bg-neutral-105 focus:border-gold focus:shadow-[0_0_10px_rgba(212,175,55,0.15)] rounded font-mono text-xs text-[#1c1c1e] placeholder-neutral-600 focus:outline-none transition-smooth"
                      required
                    />
                  </div>
                </div>
 
                {/* Subject */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="block text-[10px] font-mono text-gold-dark uppercase tracking-widest font-semibold">
                    Transmission Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Project Proposal"
                    className="w-full px-4 py-3 bg-neutral-200/80 border border-neutral-300/40 focus:bg-neutral-105 focus:border-gold focus:shadow-[0_0_10px_rgba(212,175,55,0.15)] rounded font-mono text-xs text-[#1c1c1e] placeholder-neutral-600 focus:outline-none transition-smooth"
                    required
                  />
                </div>
 
                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-[10px] font-mono text-gold-dark uppercase tracking-widest font-semibold">
                    Message Content
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Type your message here..."
                    className="w-full px-4 py-3 bg-neutral-200/80 border border-neutral-300/40 focus:bg-neutral-105 focus:border-gold focus:shadow-[0_0_10px_rgba(212,175,55,0.15)] rounded font-mono text-xs text-[#1c1c1e] placeholder-neutral-600 focus:outline-none transition-smooth resize-none"
                    required
                  />
                </div>
 
                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-4 rounded font-mono text-xs font-bold text-black bg-gold border border-gold-dark btn-gold-glow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      CONTACT ME <Send className="w-4.5 h-4.5" />
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
 
        </div>
      </div>
    </section>
  );
}
