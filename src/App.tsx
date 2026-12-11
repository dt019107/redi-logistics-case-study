import { useEffect } from 'react';
import CaseStudyNav from './components/CaseStudyNav';
import CaseStudyFooter from './components/CaseStudyFooter';
import HeroSection from './sections/HeroSection';
import OverviewAndResearchSection from './sections/OverviewAndResearchSection';
import LogoAndPersonasSection from './sections/LogoAndPersonasSection';
import WireframeAndLofiSection from './sections/WireframeAndLofiSection';
import HifiScreensSection from './sections/HifiScreensSection';
import DarkModeAndSummarySection from './sections/DarkModeAndSummarySection';

export default function App() {
  useEffect(() => {
    document.title = 'Redi Logistics Mobile App — UX Case Study';
  }, []);

  return (
    <div id="top" className="min-h-dvh w-full bg-[#fff7db] text-[#1f2430] overflow-x-clip">
      <CaseStudyNav />
      <main data-node-id="1:17797" data-name="MacBook Pro 16' - 1">
        <HeroSection />
        <OverviewAndResearchSection />
        <LogoAndPersonasSection />
        <WireframeAndLofiSection />
        <HifiScreensSection />
        <DarkModeAndSummarySection />
      </main>
      <CaseStudyFooter />
    </div>
  );
}
