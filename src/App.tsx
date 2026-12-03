import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { CompetenciesSection } from './components/CompetenciesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { DeploymentsSection } from './components/DeploymentsSection';
import { PolicyAndGrantsSection } from './components/PolicyAndGrantsSection';
import { StackAndContactSection } from './components/StackAndContactSection';
import { PROFILE_META } from './data/cvData';
import { downloadCvPdf } from './utils/downloadCv';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#08090b] text-[#f4f1ea]">
      <TopNav />

      <main className="flex-1">
        <HeroSection />
        <CompetenciesSection />
        <ExperienceSection />
        <DeploymentsSection />
        <PolicyAndGrantsSection />
        <StackAndContactSection />
      </main>

      <footer className="border-t border-white/15 bg-[#08090b] py-8 text-[#a7adb6]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] tracking-[0.18em] uppercase">
          <div>
            {PROFILE_META.fullName} · {PROFILE_META.location}
          </div>
          <div className="flex items-center gap-4">
            <a href="#top" className="hover:text-[#f4f1ea] transition-colors">
              Return to Top
            </a>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => {
                void downloadCvPdf();
              }}
              className="hover:text-[#b8a58a] transition-colors uppercase cursor-pointer"
            >
              Download PDF CV
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
