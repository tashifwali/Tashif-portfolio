"use client";
 
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Terminal } from "lucide-react";
 
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
 
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
 
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Resume", href: "#resume" },
    { name: "Contact", href: "#contact" },
  ];
 
  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "py-4 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-neutral-800/40 shadow-[0_4px_30px_rgba(0,0,0,0.6)]"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link href="#home" className="flex items-center gap-2 group">
          <div className="p-2 rounded bg-neutral-800/15 border border-neutral-800/40 group-hover:border-gold/50 transition-smooth">
            <Terminal className="w-5 h-5 text-gold group-hover:scale-110 transition-all" />
          </div>
          <span className="font-display font-bold text-lg tracking-wider text-white group-hover:text-gold transition-smooth">
            TASHIF<span className="text-gold font-light">.WALI</span>
          </span>
        </Link>
 
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-mono text-neutral-100 hover:text-gold transition-smooth relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-gold hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </a>
          ))}
          <Link
            href="/admin"
            className="px-4 py-2 text-xs font-mono rounded border border-neutral-600 text-neutral-100 bg-neutral-950 hover:text-gold btn-gold-glow hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 cursor-pointer"
          >
            ADMIN_PORTAL
          </Link>
        </div>
 
        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-neutral-300 hover:text-white transition-smooth cursor-pointer"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
 
      {/* Mobile Links */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#0a0a0a]/98 border-b border-neutral-800 py-6 px-6 flex flex-col gap-4 backdrop-blur-lg">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-base font-mono text-neutral-200 hover:text-gold py-2 transition-smooth"
            >
              {link.name}
            </a>
          ))}
          <Link
            href="/admin"
            onClick={() => setIsOpen(false)}
            className="px-4 py-3 text-center text-sm font-mono rounded border border-neutral-600 text-neutral-100 bg-neutral-950 hover:text-gold btn-gold-glow transition-smooth mt-2"
          >
            ADMIN_PORTAL
          </Link>
        </div>
      )}
    </nav>
  );
}
