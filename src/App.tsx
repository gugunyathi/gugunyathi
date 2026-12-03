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
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#141413]">
      <TopNav />

      <main className="flex-1">
        <HeroSection />
        <CompetenciesSection />
        <ExperienceSection />
        <DeploymentsSection />
        <PolicyAndGrantsSection />
        <StackAndContactSection />
      </main>

      <footer className="border-t border-[#E5E0D8] bg-[#FAF9F6] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E]">
          <div>
            {PROFILE_META.fullName} · {PROFILE_META.location}
          </div>
          <div className="flex items-center gap-4">
            <a href="#top" className="hover:text-[#141413] transition-colors">
              Back to Top
            </a>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => {
                void downloadCvPdf();
              }}
              className="hover:text-[#141413] transition-colors cursor-pointer"
            >
              Download PDF CV
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
