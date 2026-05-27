import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, ArrowRight } from 'lucide-react';
import { projects } from '../../data';

const levels = ['Beginner', 'Intermediate', 'Advanced', 'Platform'];

export default function ProjectsTabs() {
  const [activeTab, setActiveTab] = useState('Beginner');

  const filteredProjects = projects.filter(p => p.level === activeTab);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Hands-On Projects</h2>
          <p className="text-slate-400">Build 35 real-world scenarios ranging from basic bash scripts to full-blown internal developer platforms.</p>
        </div>

        <div className="flex justify-center mb-12 overflow-x-auto no-scrollbar pb-4">
          <div className="inline-flex bg-brand-800 p-1 rounded-full border border-brand-700">
            {levels.map(level => (
              <button
                key={level}
                onClick={() => setActiveTab(level)}
                className={`relative px-6 py-2.5 text-sm font-medium rounded-full transition-colors ${
                  activeTab === level ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {activeTab === level && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-brand-700 rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {level} {level === 'Platform' && <span className="flex w-2 h-2 rounded-full bg-accent-indigo" />}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 select-none md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, delay: idx * 0.05 }}
                className={`relative p-6 rounded-2xl border ${project.isPremium ? 'border-accent-indigo border-opacity-50 bg-brand-800/80' : 'border-brand-800 bg-brand-900'} overflow-hidden group`}
              >
                {project.isPremium && (
                  <div className="absolute top-4 right-4 bg-accent-indigo/20 text-accent-indigo p-2 rounded-full backdrop-blur-md">
                    <Lock size={16} />
                  </div>
                )}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tools.map(tool => (
                    <span key={tool} className="px-2.5 py-1 text-xs font-semibold rounded-md bg-brand-700 text-slate-300">
                      {tool}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">{project.description}</p>
                
                {project.isPremium ? (
                  <a href="#pro" className="inline-flex items-center text-sm font-semibold text-accent-indigo hover:text-accent-blue transition-colors">
                    Unlock with Pro <ArrowRight className="ml-1 w-4 h-4" />
                  </a>
                ) : (
                  <button className="inline-flex items-center text-sm font-semibold text-white hover:text-slate-200 transition-colors">
                    View Execution <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
