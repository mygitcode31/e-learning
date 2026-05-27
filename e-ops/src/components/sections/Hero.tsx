import { motion } from 'motion/react';
import { ArrowRight, Terminal } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent-indigo/20 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-800 border border-brand-700 text-accent-teal text-sm font-medium mb-6"
          >
            <Terminal size={14} />
            <span>Crack your first DevOps role in 20 Days</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-display font-bold text-white leading-tight mb-6"
          >
            Engineer your transition to <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-indigo via-accent-blue to-accent-teal">Platform Engineering</span>.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg lg:text-xl text-slate-400 mb-10"
          >
            Master Linux, Kubernetes, Terraform, and CI/CD. Build 35 real-world projects. Prepare with expert interview Q&As and analogies.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a href="#projects" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-brand-900 font-semibold hover:bg-slate-200 transition-colors flex items-center justify-center gap-2">
              Explore 35 Projects <ArrowRight size={18} />
            </a>
            <a href="#interview" className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-800 border border-brand-700 text-white font-semibold hover:bg-brand-700 transition-colors flex items-center justify-center">
              Interview Cheat Sheet
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
