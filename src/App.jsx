import React, { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Experiences from './pages/Experiences';
import ExperienceDetail from './pages/ExperienceDetail';
import Writings from './pages/Writings';
import WritingDetail from './pages/WritingDetail';
import Contact from './pages/Contact';

export default function App() {
  const getInitialRouteState = () => {
    const path = window.location.pathname.replace(/^\/+|\/+$/g, '');
    const segments = path.split('/');

    if (segments[0] === 'writings' && segments[1]) {
      return { tab: 'writing-detail', slug: segments[1] };
    }
    if (segments[0] === 'experiences' && segments[1]) {
      return { tab: 'experience-detail', slug: segments[1] };
    }
    if (segments[0] === 'writings') return { tab: 'writings', slug: null };
    if (segments[0] === 'projects') return { tab: 'projects', slug: null };
    if (segments[0] === 'experiences') return { tab: 'experiences', slug: null };
    if (segments[0] === 'contact') return { tab: 'contact', slug: null };

    return { tab: 'home', slug: null };
  };

  const [routeState, setRouteState] = useState(getInitialRouteState);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setRouteState(getInitialRouteState());
      setMobileMenuOpen(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleTabChange = (tabId) => {
    setRouteState({ tab: tabId, slug: null });
    setMobileMenuOpen(false);
    const targetPath = tabId === 'home' ? '/' : `/${tabId}`;
    window.history.pushState({ tab: tabId }, '', targetPath);
    window.scrollTo(0, 0);
  };

  const handleSelectWriting = (slug) => {
    setRouteState({ tab: 'writing-detail', slug });
    setMobileMenuOpen(false);
    window.history.pushState({ tab: 'writing-detail', slug }, '', `/writings/${slug}`);
    window.scrollTo(0, 0);
  };

  const handleSelectExperience = (slug) => {
    setRouteState({ tab: 'experience-detail', slug });
    setMobileMenuOpen(false);
    window.history.pushState({ tab: 'experience-detail', slug }, '', `/experiences/${slug}`);
    window.scrollTo(0, 0);
  };

  const navItems = [
    { id: 'projects', label: 'Projects' },
    { id: 'experiences', label: 'Experiences' },
    { id: 'writings', label: 'Writings' },
    { id: 'contact', label: 'Contact' },
  ];

  const renderContent = () => {
    switch (routeState.tab) {
      case 'home':
        return (
          <Home
            onNavigate={handleTabChange}
            onSelectWriting={handleSelectWriting}
            onSelectExperience={handleSelectExperience}
          />
        );
      case 'projects':
        return <Projects />;
      case 'experiences':
        return <Experiences onSelectExperience={handleSelectExperience} />;
      case 'experience-detail':
        return (
          <ExperienceDetail
            slug={routeState.slug}
            onBack={() => handleTabChange('experiences')}
            onSelectWriting={handleSelectWriting}
          />
        );
      case 'writings':
        return <Writings onSelectWriting={handleSelectWriting} />;
      case 'writing-detail':
        return (
          <WritingDetail
            slug={routeState.slug}
            onBack={() => handleTabChange('writings')}
          />
        );
      case 'contact':
        return <Contact />;
      default:
        return (
          <Home
            onNavigate={handleTabChange}
            onSelectWriting={handleSelectWriting}
            onSelectExperience={handleSelectExperience}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between w-full bg-[var(--bg-color)] text-[var(--text-color)]">
      <Analytics />

      {/* Full-Width Header with Inset Underline & Mobile Hamburger */}
      {/* Full-Width Header */}
      <header className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <div className="w-full py-5 sm:py-6 border-b border-[var(--border-color)] flex items-center justify-between gap-4">
          <button
            onClick={() => handleTabChange('home')}
            className="text-left text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-color)] hover:opacity-80 cursor-pointer w-fit"
            aria-label="Arkadip Som - Home"
          >
            arkadip
            <span className="text-[var(--text-muted)] font-normal">som</span>
            <span className="text-[var(--accent-dot)]">.</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden sm:flex items-center gap-x-7 lg:gap-x-9 text-[15px] lg:text-base">
            {navItems.map((item) => {
              const isActive =
                routeState.tab === item.id ||
                (item.id === 'writings' && routeState.tab === 'writing-detail') ||
                (item.id === 'experiences' && routeState.tab === 'experience-detail');

              return (
                <button
                  key={item.id}
                  onClick={() => handleTabChange(item.id)}
                  className={`cursor-pointer ${
                    isActive
                      ? 'text-[var(--text-color)] font-medium'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-color)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="sm:hidden p-1.5 -mr-1.5 text-[var(--text-color)] hover:opacity-80 cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X size={22} strokeWidth={1.75} />
            ) : (
              <Menu size={22} strokeWidth={1.75} />
            )}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <nav className="sm:hidden border-b border-[var(--border-color)] py-2 flex flex-col divide-y divide-[var(--border-color)]">
            {navItems.map((item) => {
              const isActive =
                routeState.tab === item.id ||
                (item.id === 'writings' && routeState.tab === 'writing-detail') ||
                (item.id === 'experiences' && routeState.tab === 'experience-detail');

              return (
                <button
                  key={item.id}
                  onClick={() => handleTabChange(item.id)}
                  className={`py-3.5 text-left text-base cursor-pointer ${
                    isActive
                      ? 'text-[var(--text-color)] font-medium'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-color)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* Main Content — Full Width */}
      <main className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-10 sm:pt-14 lg:pt-20 pb-20 sm:pb-24 flex-1">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <div className="w-full py-8 border-t border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-[var(--text-muted)]">
          <div>© {new Date().getFullYear()} Arkadip Som. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-6">
            <a href="mailto:arkadipsom@gmail.com" className="hover:text-[var(--text-color)]">
              Email
            </a>
            <a
              href="https://linkedin.com/in/arkadip-som"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-color)] inline-flex items-center gap-1"
            >
              LinkedIn <ArrowUpRight size={15} strokeWidth={1.75} />
            </a>
            <a
              href="https://github.com/arkadipsom-code"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-color)] inline-flex items-center gap-1"
            >
              GitHub <ArrowUpRight size={15} strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}