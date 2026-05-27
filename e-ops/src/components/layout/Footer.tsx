export default function Footer() {
  return (
    <footer className="bg-brand-900 border-t border-brand-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-indigo to-accent-teal flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 5H5V19H21M5 12H17" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-lg font-display font-semibold text-white tracking-wide">Elevate<span className="text-accent-teal">DO</span></span>
          </div>
          
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-300 transition-colors">Curriculum</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Projects</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">TOS</a>
          </div>
        </div>
        
        <div className="mt-8 text-center text-sm text-slate-600">
          © {new Date().getFullYear()} Elevate DevOps Platform. Engineered for excellence.
        </div>
      </div>
    </footer>
  );
}
