import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TerminalSquare, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-brand-900/80 backdrop-blur-md border-b border-brand-800' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-indigo to-accent-teal flex items-center justify-center">
              {/* E Logo */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 5H5V19H21M5 12H17" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-xl font-display font-semibold text-white tracking-wide">Elevate<span className="text-accent-teal">DO</span></span>
          </div>

          <div className="hidden md:flex gap-8 items-center">
            <a href="#curriculum" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Curriculum</a>
            <a href="#projects" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Projects</a>
            <a href="#interview" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Interview Guide</a>
            <a href="#pro" className="text-sm font-medium px-4 py-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all">Go Pro</a>
          </div>

          <div className="md:hidden flex items-center">
             <button onClick={() => setMobileOpen(!mobileOpen)} className="text-slate-300">
               {mobileOpen ? <X /> : <Menu />}
             </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
