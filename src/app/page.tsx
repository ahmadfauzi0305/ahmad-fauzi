import BackgroundWrapper from '@/components/BackgroundWrapper';
import IntroLoader from '@/components/IntroLoader';
import PageTransition from '@/components/PageTransition';
import MotionProvider from '@/components/MotionProvider';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import EducationSection from '@/components/EducationSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <MotionProvider>
      <div className="relative min-h-screen text-bone">
        <IntroLoader />
        <PageTransition />
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded focus:bg-signal focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-obsidian-950"
        >
          Lewati ke konten utama
        </a>
        <BackgroundWrapper />
        <Navbar />
        <main id="konten-utama">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
