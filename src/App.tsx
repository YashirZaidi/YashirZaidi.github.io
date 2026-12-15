import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { YASHIR_FLAGSHIPS } from './data/yashirData';
import { TopographicCanvas } from './components/TopographicCanvas';
import { Navbar } from './components/Navbar';
import { HeroAtelier } from './components/HeroAtelier';
import { CapabilitiesAndExperience } from './components/CapabilitiesAndExperience';
import { FlagshipSection } from './components/FlagshipSection';
import { GraphicsAndArchiveSection } from './components/GraphicsAndArchiveSection';
import { CaseStudyView } from './components/CaseStudyView';
import { ContactAndFooter } from './components/ContactAndFooter';
import { LightboxModal } from './components/LightboxModal';

function getSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/work\/([^/]+)\/?$/);
  return match ? match[1] : null;
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(
    null
  );

  useEffect(() => {
    const onPop = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const slug = getSlugFromPath(pathname);
  const activeProject = slug ? YASHIR_FLAGSHIPS.find((p) => p.slug === slug) ?? null : null;

  useEffect(() => {
    document.title = activeProject
      ? `${activeProject.title} — Case Study · Syed Yashir Raza`
      : 'Syed Yashir Raza — Data Engineer, AI/ML & Full-Stack Builder';
  }, [activeProject]);

  const navigateHome = useCallback((sectionId?: string) => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', sectionId ? `/#${sectionId}` : '/');
      setPathname('/');
      if (sectionId) {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openProject = useCallback((nextSlug: string) => {
    const nextPath = `/work/${nextSlug}`;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
      setPathname(nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const inspectImage = useCallback((src: string, caption: string) => {
    setLightboxImage({ src, caption });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] bg-[#F6F4EE] text-[#121614]">
        <TopographicCanvas />
        <Navbar isCaseStudy={Boolean(activeProject)} onNavigateHome={navigateHome} />

        <main>
          {activeProject ? (
            <CaseStudyView
              project={activeProject}
              onBackHome={navigateHome}
              onOpenProject={openProject}
              onInspectImage={inspectImage}
            />
          ) : (
            <>
              <HeroAtelier
                onExploreSystems={() => navigateHome('systems')}
                onExploreStudio={() => navigateHome('studio')}
              />
              <FlagshipSection
                onOpenProject={openProject}
                onInspectImage={inspectImage}
              />
              <GraphicsAndArchiveSection onInspectImage={inspectImage} />
              <CapabilitiesAndExperience />
            </>
          )}
          <ContactAndFooter />
        </main>

        <LightboxModal image={lightboxImage} onClose={() => setLightboxImage(null)} />
      </div>
    </MotionConfig>
  );
}
