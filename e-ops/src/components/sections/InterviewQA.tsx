import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, MessageSquareQuote } from 'lucide-react';
import { qna } from '../../data';

export default function InterviewQA() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="interview" className="py-24 bg-brand-800/30 border-y border-brand-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">DevOps Interview Guide</h2>
          <p className="text-slate-400">Master the STAR method with real-world analogies and practical troubleshooting steps.</p>
        </div>

        <div className="space-y-4">
          {qna.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div 
                key={idx}
                className={`border ${isOpen ? 'border-brand-700 bg-brand-800' : 'border-brand-800 bg-brand-900'} rounded-2xl overflow-hidden transition-colors`}
              >
                <button 
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full text-left px-6 py-5 flex justify-between items-center"
                >
                  <span className="font-semibold text-white pr-8">{item.question}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-6"
                    >
                      <div className="p-4 rounded-xl bg-accent-indigo/10 border border-accent-indigo/20 mb-6 relative">
                        <MessageSquareQuote className="absolute top-4 right-4 text-accent-indigo/30 w-8 h-8" />
                        <h4 className="text-xs font-bold uppercase tracking-wider text-accent-indigo mb-2">Real-World Analogy</h4>
                        <p className="text-slate-300 text-sm leading-relaxed">{item.analogy}</p>
                      </div>

                      <h4 className="text-white font-medium mb-2">Ideal Response:</h4>
                      <p className="text-slate-400 text-sm mb-6 leading-relaxed">{item.answer}</p>

                      <div className="mb-6">
                        <h4 className="text-white font-medium mb-2 flex items-center gap-2">Commands <span className="bg-brand-900 text-xs px-2 py-1 rounded text-slate-400">Terminal</span></h4>
                        <div className="flex flex-wrap gap-2">
                          {item.commands.map(cmd => (
                            <code key={cmd} className="px-3 py-1.5 rounded-lg bg-brand-900 border border-brand-700 text-accent-teal text-sm font-mono">
                              {cmd}
                            </code>
                          ))}
                        </div>
                      </div>

                      {item.troubleshooting && (
                        <div className="pl-4 border-l-2 border-accent-teal py-2">
                          <h4 className="text-sm font-bold text-accent-teal mb-1">Follow-up: {item.troubleshooting.question}</h4>
                          <p className="text-sm text-slate-400">{item.troubleshooting.answer}</p>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
}
