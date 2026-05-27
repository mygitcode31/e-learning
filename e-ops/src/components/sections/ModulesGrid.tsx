import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { modules } from '../../data';

const IconComponent = ({ name }: { name: string }) => {
  const Icon = (Icons as any)[name] || Icons.Box;
  return <Icon className="w-6 h-6 text-accent-cyan" style={{ color: "var(--color-accent-teal)" }} />;
};

export default function ModulesGrid() {
  return (
    <section id="curriculum" className="py-20 bg-brand-900 border-t border-brand-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl font-display font-bold text-white mb-4">Core Modules</h2>
            <p className="text-slate-400 max-w-xl">Master the foundational pillars required to operate at scale. We combine theoretical foundations with hands-on labs.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((mod, i) => (
            <motion.div
              key={mod.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-brand-800/50 border border-brand-800 hover:border-brand-700 transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-900 border border-brand-800 flex items-center justify-center mb-6 group-hover:bg-brand-700 transition-colors">
                <IconComponent name={mod.icon} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{mod.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{mod.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
