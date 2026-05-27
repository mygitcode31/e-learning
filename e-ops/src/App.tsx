import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import ModulesGrid from './components/sections/ModulesGrid';
import ProjectsTabs from './components/sections/ProjectsTabs';
import InterviewQA from './components/sections/InterviewQA';
import Pricing from './components/sections/Pricing';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-900 selection:bg-accent-indigo selection:text-white">
      <Navbar />
      <Hero />
      <ModulesGrid />
      <ProjectsTabs />
      <InterviewQA />
      <Pricing />
      <Footer />
    </div>
  );
}

