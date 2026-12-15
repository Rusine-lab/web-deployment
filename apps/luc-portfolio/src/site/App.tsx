import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  CustomPhotos,
  DEFAULT_PHOTOS,
  KENNY_PROFILE,
  PORTFOLIO_PROJECTS,
  ProjectItem,
  SectionId,
  loadCustomPhotos,
  resetCustomPhotos,
  saveCustomPhotos,
} from './data/portfolioData';
import { Header } from './components/Header';
import { AmbientBackground } from './components/AmbientBackground';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HobbiesPage } from './components/HobbiesPage';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import { PhotoUploadModal } from './components/PhotoUploadModal';
import { SplashScreen } from './components/SplashScreen';

const SECTION_IDS: SectionId[] = [
  'hero',
  'about',
  'skills',
  'projects',
  'experience',
  'hobbies',
  'contact',
];

function mapLegacyHashToTarget(hash: string): SectionId {
  const clean = hash.replace('#', '').toLowerCase();
  if (clean === 'home') return 'hero';
  if (clean === 'services') return 'skills';
  if (clean === 'testimonials') return 'experience';
  if (clean === 'contacts') return 'contact';
  if (SECTION_IDS.includes(clean as SectionId)) return clean as SectionId;
  return 'hero';
}

const THEME_STORAGE_KEY = 'kenny-portfolio-theme-v2';

function loadInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage read errors
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadInitialTheme());
  const [splashVisible, setSplashVisible] = useState(true);
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [photos, setPhotos] = useState<CustomPhotos>(() => loadCustomPhotos());
  const [photoModalOpen, setPhotoModalOpen] = useState(false);

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage write errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const scrollToTarget = useCallback((target: SectionId) => {
    setActiveSection(target);
    if (window.location.hash !== `#${target}`) {
      window.history.replaceState(null, '', `#${target}`);
    }
    if (target === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Support deep links & legacy hash bookmarks cleanly on mount
  useEffect(() => {
    if (window.location.hash) {
      const target = mapLegacyHashToTarget(window.location.hash);
      if (target !== 'hero') {
        const timer = window.setTimeout(() => {
          const el = document.getElementById(target);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setActiveSection(target);
          }
        }, 120);
        return () => window.clearTimeout(timer);
      }
    }
  }, []);

  // Track active section smoothly while scrolling across all sections (including Hobbies before Contact)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id as SectionId;
          if (SECTION_IDS.includes(id)) {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleRequestService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    scrollToTarget('contact');
  };

  const handleUpdatePhotos = (updated: CustomPhotos) => {
    setPhotos(updated);
    saveCustomPhotos(updated);
  };

  const handleResetPhotos = () => {
    resetCustomPhotos();
    setPhotos(DEFAULT_PHOTOS);
  };

  const selectedIndex = PORTFOLIO_PROJECTS.findIndex((p) => p.id === selectedProjectId);
  const selectedProject: ProjectItem | null =
    selectedIndex >= 0 ? PORTFOLIO_PROJECTS[selectedIndex] : null;

  const handleNavigateCaseStudy = (direction: 'prev' | 'next') => {
    if (selectedIndex < 0) return;
    const nextIdx =
      direction === 'next'
        ? (selectedIndex + 1) % PORTFOLIO_PROJECTS.length
        : (selectedIndex - 1 + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length;
    setSelectedProjectId(PORTFOLIO_PROJECTS[nextIdx].id);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh bg-[#F3EBDD] dark:bg-[#252821] text-[#252821] dark:text-[#FAF8F3] flex flex-col transition-colors duration-200">
        <SplashScreen
          visible={splashVisible}
          onComplete={() => setSplashVisible(false)}
        />

        <AmbientBackground />

        <Header
          brandName={KENNY_PROFILE.fullName}
          theme={theme}
          onToggleTheme={toggleTheme}
          activeSection={activeSection}
          onNavigate={scrollToTarget}
        />

        <main className="relative z-10 flex-1 overflow-x-clip">
          <HeroSection
            photos={photos}
            onNavigateSection={scrollToTarget}
            onOpenPhotoUpload={() => setPhotoModalOpen(true)}
          />

          <AboutSection
            theme={theme}
            photos={photos}
            onOpenPhotoUpload={() => setPhotoModalOpen(true)}
          />

          <SkillsSection onRequestService={handleRequestService} />

          <ProjectsSection onSelectProject={(project) => setSelectedProjectId(project.id)} />

          <ExperienceSection />

          <HobbiesPage
            photos={photos}
            onNavigateSection={scrollToTarget}
            onOpenPhotoUpload={() => setPhotoModalOpen(true)}
          />

          <ContactSection preselectedService={preselectedService} />
        </main>

        <Footer
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigate={scrollToTarget}
          onOpenPhotoUpload={() => setPhotoModalOpen(true)}
        />

        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProjectId(null)}
          onNavigate={handleNavigateCaseStudy}
          hasMultiple={PORTFOLIO_PROJECTS.length > 1}
        />

        <PhotoUploadModal
          isOpen={photoModalOpen}
          photos={photos}
          onClose={() => setPhotoModalOpen(false)}
          onUpdatePhotos={handleUpdatePhotos}
          onResetPhotos={handleResetPhotos}
        />
      </div>
    </MotionConfig>
  );
}
