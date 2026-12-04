import '@fontsource-variable/syne';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/instrument-serif';
import '@fontsource/instrument-serif/400-italic.css';
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { LiveContentProvider, useLiveContent } from './LiveContent';
import CvPage from './CvText';
import AdminPortal from './GithubDashboard';
import Appearance from './Appearance';
import './styles.css';
import { ThemeProvider } from '@/components/portfolio/ThemeProvider';
import { LanguageProvider } from './LanguageProvider';
import Nav from './Nav';
import Hero from '@/components/portfolio/Hero';
import Stats from '@/components/portfolio/Stats';
import Profile from '@/components/portfolio/Profile';
import Intent from '@/components/portfolio/Intent';
import Expertise from '@/components/portfolio/Expertise';
import Projects from '@/components/portfolio/Projects';
import Sheets from '@/components/portfolio/Sheets';
import Experience from '@/components/portfolio/Experience';
import Films from '@/components/portfolio/Films';
import Recommendations from './LocalizedRecommendations';
import Toolkit from '@/components/portfolio/Toolkit';
import LinkedIn from '@/components/portfolio/LinkedIn';
import Contact from '@/components/portfolio/Contact';
import ProjectDetail from '@/components/ProjectDetail';

function App() {
  const { snapshot } = useLiveContent();
  const recommendations = (snapshot?.records || []).filter((r) => r.entity === 'Recommendation');
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const isAdmin = hash.startsWith('#/admin');
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (isAdmin || reduced) {
      window.__lenis = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    window.__lenis = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      if (window.__lenis === lenis) window.__lenis = null;
    };
  }, [hash.startsWith('#/admin')]);

  useEffect(() => {
    const change = () => {
      setHash(window.location.hash);
      requestAnimationFrame(() => {
        if (window.location.hash.startsWith('#/projects/') || window.location.hash.startsWith('#/admin')) {
          if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
          else window.scrollTo(0, 0);
        } else {
          const target = document.getElementById(window.location.hash.slice(1) || 'top');
          if (target) {
            if (window.__lenis) window.__lenis.scrollTo(target, { offset: -84 });
            else target.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    };
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);

  const project = hash.match(/^#\/projects\/([^/?#]+)$/);

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider>
          <Appearance />
          {hash.startsWith('#/admin') ? (
            <AdminPortal />
          ) : project ? (
            <ProjectDetail slug={decodeURIComponent(project[1])} />
          ) : hash === '#/cv/ar' ? (
            <CvPage />
          ) : (
            <div className="relative overflow-x-clip">
              <Nav />
              <main>
                <Hero />
                <Stats />
                <Profile />
                <Intent />
                <Expertise />
                <Projects />
                <Sheets />
                <Experience />
                <Films />
                <Recommendations items={recommendations} />
                <Toolkit />
                <LinkedIn />
                <Contact />
              </main>
            </div>
          )}
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')).render(
  <LiveContentProvider>
    <App />
  </LiveContentProvider>,
);
