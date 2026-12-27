import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import Home from './pages/Home';
import Experiences from './pages/Experiences';
import ExperienceDetail from './pages/ExperienceDetail';
import Projects from './pages/Projects';
import Writings from './pages/Writings';
import WritingDetail from './pages/WritingDetail';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';

function parseRoute(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/') return { tab: 'home', slug: null };
  if (clean === '/experiences') return { tab: 'experiences', slug: null };
  if (clean.startsWith('/experiences/')) {
    return {
      tab: 'experience-detail',
      slug: decodeURIComponent(clean.replace('/experiences/', '')),
    };
  }
  if (clean === '/projects') return { tab: 'projects', slug: null };
  if (clean === '/writings') return { tab: 'writings', slug: null };
  if (clean.startsWith('/writings/')) {
    return {
      tab: 'writing-detail',
      slug: decodeURIComponent(clean.replace('/writings/', '')),
    };
  }
  if (clean === '/contact') return { tab: 'contact', slug: null };
  if (clean === '/privacy') return { tab: 'privacy', slug: null };

  return { tab: 'home', slug: null };
}

function buildPath(tab, slug = null) {
  switch (tab) {
    case 'home':
      return '/';
    case 'experiences':
      return '/experiences';
    case 'experience-detail':
      return slug ? `/experiences/${encodeURIComponent(slug)}` : '/experiences';
    case 'projects':
      return '/projects';
    case 'writings':
      return '/writings';
    case 'writing-detail':
      return slug ? `/writings/${encodeURIComponent(slug)}` : '/writings';
    case 'contact':
      return '/contact';
    case 'privacy':
      return '/privacy';
    default:
      return '/';
  }
}

export default function App() {
  const [routeState, setRouteState] = useState(() => parseRoute(window.location.pathname));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = (tab, slug = null) => {
    const nextPath = buildPath(tab, slug);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ tab, slug }, '', nextPath);
    }
    setRouteState({ tab, slug });
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handlePopState = () => {
      setRouteState(parseRoute(window.location.pathname));
      setMobileMenuOpen(false);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [routeState]);

  const handleTabChange = (tab) => navigate(tab, null);
  const handleSelectWriting = (slug) => navigate('writing-detail', slug);
  const handleSelectExperience = (slug) => navigate('experience-detail', slug);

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
      case 'experiences':
        return <Experiences onSelectExperience={handleSelectExperience} />;
      case 'experience-detail':
        return (
          <ExperienceDetail
            slug={routeState.slug}
            onBack={() => handleTabChange('experiences')}
            onSelectWriting={handleSelectWriting}
            onSelectExperience={handleSelectExperience}
          />
        );
      case 'projects':
        return <Projects />;
      case 'writings':
        return <Writings onSelectWriting={handleSelectWriting} />;
      case 'writing-detail':
        return (
          <WritingDetail
            slug={routeState.slug}
            onBack={() => handleTabChange('writings')}
            onSelectWriting={handleSelectWriting}
          />
        );
      case 'contact':
        return <Contact />;
      case 'privacy':
        return <Privacy onBack={() => handleTabChange('home')} />;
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

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'experiences', label: 'Experiences' },
    { id: 'projects', label: 'Projects' },
    { id: 'writings', label: 'Writings' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-color)] text-[var(--text-color)]">
      {/* Sticky Minimal Header */}
      <header className="sticky top-0 z-40 w-full bg-[var(--bg-color)]/95 backdrop-blur-sm border-b border-[var(--border-color)]">
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 h-16 sm:h-[76px] flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleTabChange('home');
            }}
            className="text-left text-lg sm:text-xl font-semibold tracking-[-0.03em] text-[var(--text-color)] hover:opacity-80"
            aria-label="Arkadip Som Home"
          >
            arkadip
            <span className="text-[var(--text-muted)] font-normal">som</span>
            <span className="text-[var(--accent-rust)]">.</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-[15px]">
            {navItems.map((item) => {
              const isActive =
                routeState.tab === item.id ||
                (item.id === 'writings' && routeState.tab === 'writing-detail') ||
                (item.id === 'experiences' && routeState.tab === 'experience-detail');

              return (
                <a
                  key={item.id}
                  href={buildPath(item.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleTabChange(item.id);
                  }}
                  className={`transition-colors ${
                    isActive
                      ? 'text-[var(--accent-primary)] font-semibold'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-color)] font-medium'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleTabChange('contact');
              }}
              className="px-5 py-2 rounded-full bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[#FDFFF1] text-sm font-medium transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-1.5 -mr-1.5 text-[var(--text-color)] hover:opacity-80 cursor-pointer"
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

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <nav className="md:hidden border-t border-[var(--border-color)] bg-[var(--bg-color)] px-5 py-2 flex flex-col divide-y divide-[var(--border-color)]">
            {navItems.map((item) => {
              const isActive =
                routeState.tab === item.id ||
                (item.id === 'writings' && routeState.tab === 'writing-detail') ||
                (item.id === 'experiences' && routeState.tab === 'experience-detail');

              return (
                <a
                  key={item.id}
                  href={buildPath(item.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleTabChange(item.id);
                  }}
                  className={`py-3.5 text-left text-base ${
                    isActive
                      ? 'text-[var(--accent-primary)] font-semibold'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-color)] font-medium'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleTabChange('contact');
              }}
              className="py-3.5 text-left text-base font-semibold text-[var(--accent-primary)]"
            >
              Contact
            </a>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-12 sm:pt-16 lg:pt-20 pb-20 sm:pb-24 flex-1">
        {renderContent()}
      </main>

      {/* Full-Width Terracotta Footer */}
      <footer className="w-full bg-[#953012] text-[#FDFFF1]">
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-10 sm:pt-12 pb-10 sm:pb-12 space-y-8 sm:space-y-10">
          {/* Oversized Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleTabChange('home');
            }}
            className="block text-[clamp(2.5rem,7.5vw,5.75rem)] font-medium tracking-[-0.045em] leading-[0.95] text-[#FDFFF1] hover:opacity-90 transition-opacity"
            aria-label="Arkadip Som Home"
          >
            Arkadip Som
          </a>

          {/* Three Clean Columns Below Thin Divider */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 pt-8 border-t border-[#FDFFF1]/25">
            {/* Column 1: Pages */}
            <div className="space-y-2.5">
              <div className="text-xs font-medium uppercase tracking-[0.14em] text-[#FDFFF1]/60">
                Explore
              </div>
              <div className="flex flex-col gap-2 text-sm text-[#FDFFF1]/90">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={buildPath(item.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleTabChange(item.id);
                    }}
                    className="hover:text-[#FDFFF1] w-fit transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleTabChange('contact');
                  }}
                  className="hover:text-[#FDFFF1] w-fit transition-colors"
                >
                  Contact
                </a>
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    handleTabChange('privacy');
                  }}
                  className="hover:text-[#FDFFF1] w-fit transition-colors"
                >
                  Privacy
                </a>
              </div>
            </div>

            {/* Column 2: Connect */}
            <div className="space-y-2.5">
              <div className="text-xs font-medium uppercase tracking-[0.14em] text-[#FDFFF1]/60">
                Connect
              </div>
              <div className="flex flex-col gap-2 text-sm text-[#FDFFF1]/90">
                <a
                  href="mailto:arkadipsom@gmail.com"
                  className="hover:text-[#FDFFF1] w-fit transition-colors"
                >
                  arkadipsom@gmail.com
                </a>
                <a
                  href="https://linkedin.com/in/arkadip-som"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FDFFF1] inline-flex items-center gap-1 w-fit transition-colors"
                >
                  LinkedIn <ArrowUpRight size={13} strokeWidth={1.75} />
                </a>
                <a
                  href="https://github.com/arkadipsom-code"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FDFFF1] inline-flex items-center gap-1 w-fit transition-colors"
                >
                  GitHub <ArrowUpRight size={13} strokeWidth={1.75} />
                </a>
                <a
                  href="/resumes/resume-consultancy-v3.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FDFFF1] inline-flex items-center gap-1 w-fit transition-colors"
                >
                  Resume <ArrowUpRight size={13} strokeWidth={1.75} />
                </a>
              </div>
            </div>

            {/* Column 3: Direct Note */}
            <div className="space-y-3">
              <div className="text-xs font-medium uppercase tracking-[0.14em] text-[#FDFFF1]/60">
                Say hello
              </div>
              <p className="text-sm text-[#FDFFF1]/80 leading-relaxed max-w-xs">
                Open to Summer 2027 internships and honest feedback. I usually reply within a day.
              </p>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleTabChange('contact');
                }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#1968B4] hover:bg-[#145694] text-[#FDFFF1] text-sm font-medium transition-colors"
              >
                Send a note
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}