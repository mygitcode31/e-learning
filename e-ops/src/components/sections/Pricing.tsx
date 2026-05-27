import { CheckCircle2 } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pro" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-accent-blue/10 blur-[150px] pointer-events-none rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto bg-brand-800/80 backdrop-blur-xl border border-brand-700 rounded-3xl p-8 md:p-12 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-indigo/20 text-accent-indigo text-sm font-bold mb-6 uppercase tracking-wider">
            Advance to Platform Engineering
          </div>
          
          <h2 className="text-4xl font-display font-bold text-white mb-4">Elevate<span className="text-accent-teal">PRO</span></h2>
          <p className="text-lg text-slate-400 mb-8 max-w-xl mx-auto">Unlock the ultimate Platform Engineering projects. Master GitOps preview environments and Kubernetes FinOps cost engines.</p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-10">
            <div className="flex flex-col items-center justify-center space-y-1">
              <span className="text-5xl font-display font-bold text-white">$49</span>
              <span className="text-sm font-medium text-slate-500">lifetime access</span>
            </div>
            
            <div className="h-12 w-px bg-brand-700 hidden md:block"></div>
            
            <ul className="text-left space-y-3">
              {['Access to final 2 Premium Projects', 'Personalized mock interview feedback', 'Resume & ATS parser review', 'Private Discord Community'].map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-accent-teal" /> {f}
                </li>
              ))}
            </ul>
          </div>
          
          <button className="w-full sm:w-auto px-12 py-4 bg-white text-brand-900 font-bold rounded-full hover:bg-slate-200 transition-colors">
            Subscribe Now
          </button>
        </div>
      </div>
    </section>
  );
}
