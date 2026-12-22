import React from 'react';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import projectsData from '../data/projects.json';

export default function Home({ onNavigate, onSelectWriting }) {
  const featuredProjects = projectsData.slice(0, 3);
  const spotlight = {
  label: 'Latest · Dec 2026', // or just 'Latest' / 'Just out'
  title: 'Diljit came to Salt Lake Stadium. I logged the traffic jam.',
  description:
    'A two-hour rush job with the TomTom API turned into 16 hours of live Kolkata traffic data. What moved, what froze and where my own setup broke.',
  ctaLabel: 'Check it out',
  type: 'writing',
  target: 'vybk-stadium-concert-traffic-study',
};

const handleSpotlightClick = () => {
  if (spotlight.type === 'writing') {
    onSelectWriting(spotlight.target);
  } else if (spotlight.type === 'route') {
    onNavigate(spotlight.target);
  } else if (spotlight.type === 'external') {
    window.open(spotlight.target, '_blank', 'noopener,noreferrer');
  }
};

  return (
    <div className="w-full space-y-16 sm:space-y-20">
      {/* Full-Width Intro Section */}
      <section className="w-full space-y-7">
        <h1 className="w-full text-4xl sm:text-5xl lg:text-[60px] font-medium tracking-[-0.03em] leading-[1.08] text-[var(--text-color)]">
          A decent, employable jack of all trade
          <span className="text-[var(--accent-dot)]">.</span>
        </h1>

        <div className="w-full space-y-5 text-base sm:text-lg text-[var(--text-muted)] leading-[1.75]">
          <p>
            Hi, I’m Arkadip, a Civil Engineering undergrad in my pre-final year at{' '}
            <a
              href="https://www.iiests.ac.in/en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-color)] underline underline-offset-4 decoration-[var(--border-hover)] hover:decoration-[var(--text-color)]"
            >
              IIEST Shibpur
            </a>
            . I focus on engineering sustainable and scalable solutions across technology, business
            strategy and infrastructure.
          </p>

          <p>
            Currently, I am interning at IIT Kharagpur under Prof. Nandan Maiti on intelligent
            traffic systems, looking at network-level congestion and corridor bottlenecks using live
            traffic data and machine learning. Before this, I built forecasting models for urban
            water and pavement infrastructure alongside full-stack web tools meant for everyday
            campus use. I like picking up problems where engineering meets code and turning rough
            ideas into something practical people can actually use. If you want to know more about
            what I have worked on so far, check out my experience{' '}
            <button
              onClick={() => onNavigate('experiences')}
              className="text-[var(--text-color)] underline underline-offset-4 decoration-[var(--border-hover)] hover:decoration-[var(--text-color)] cursor-pointer"
            >
              here
            </button>
            .
          </p>
        </div>

        {/* Actions & Direct Links */}
        <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-5">
          <a
            href="/resumes/resume-consultancy-v3.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 text-[15px] font-medium rounded-full border border-[var(--border-hover)] bg-[var(--bg-surface)] text-[var(--text-color)] hover:bg-[var(--bg-surface-hover)] inline-flex items-center gap-1.5"
          >
            Resume <ArrowUpRight size={16} strokeWidth={1.75} />
          </a>

          <button
            onClick={() => onNavigate('contact')}
            className="px-5 py-2.5 text-[15px] font-medium rounded-full bg-[var(--text-color)] text-[#111110] hover:opacity-90 inline-flex items-center gap-1.5 cursor-pointer"
          >
            Get in touch <ArrowRight size={16} strokeWidth={1.75} />
          </button>

          <div className="flex flex-wrap items-center gap-5 text-[15px] text-[var(--text-muted)] sm:pl-3">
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
            <a
              href="mailto:arkadipsom@gmail.com"
              className="hover:text-[var(--text-color)] inline-flex items-center gap-1"
            >
              Email <ArrowUpRight size={15} strokeWidth={1.75} />
            </a>
          </div>
        </div>

        <div className="text-sm text-[var(--text-subtle)] flex items-center gap-1.5 pt-1">
          <MapPin size={15} strokeWidth={1.75} className="shrink-0" />
          <span>Kolkata, India • Open to Internships and Full-time roles</span>
        </div>
      </section>

      {/* Featured Proposal / Research Highlight */}
      {/* Latest Highlight Card */}
    <section className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          {spotlight.label && (
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-dot)]" />
              <span>{spotlight.label}</span>
            </div>
          )}

          <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-[var(--text-color)]">
            {spotlight.title}
          </h3>
          <p className="text-[15px] sm:text-base text-[var(--text-muted)] leading-relaxed">
            {spotlight.description}
          </p>
        </div>

        <button
          onClick={handleSpotlightClick}
          className="text-[15px] font-medium text-[var(--text-color)] hover:opacity-80 inline-flex items-center gap-1.5 shrink-0 w-fit cursor-pointer"
        >
          {spotlight.ctaLabel} <ArrowRight size={16} strokeWidth={1.75} />
        </button>
      </section>

      {/* Selected Work Index */}
      <section className="w-full space-y-5">
        <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3.5">
          <h2 className="text-base font-medium text-[var(--text-color)]">
            Selected Work
          </h2>
          <button
            onClick={() => onNavigate('projects')}
            className="text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] inline-flex items-center gap-1 cursor-pointer"
          >
            View all <ArrowRight size={15} strokeWidth={1.75} />
          </button>
        </div>

        <div className="divide-y divide-[var(--border-color)] border-b border-[var(--border-color)]">
          {featuredProjects.map((project) => {
            const targetUrl = project.live || project.github;

            return (
              <div
                key={project.id}
                className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-8"
              >
                <div className="space-y-1 min-w-0">
                  <div className="text-lg font-medium text-[var(--text-color)]">
                    {project.title}
                  </div>
                  <p className="text-[15px] text-[var(--text-muted)] line-clamp-1">
                    {project.summary}
                  </p>
                </div>

                {targetUrl && (
                  <a
                    href={targetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] inline-flex items-center gap-1 shrink-0 w-fit"
                  >
                    View <ArrowUpRight size={15} strokeWidth={1.75} />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Closing Reach-Out Note */}
      <section className="w-full pt-2">
        <p className="text-base sm:text-lg text-[var(--text-muted)] leading-[1.75]">
          For any queries, opportunities or anything you want to discuss, please feel free to reach
          out via{' '}
          <a
            href="mailto:arkadipsom@gmail.com"
            className="text-[var(--text-color)] underline underline-offset-4 decoration-[var(--border-hover)] hover:decoration-[var(--text-color)]"
          >
            Email
          </a>
          ,{' '}
          <a
            href="https://linkedin.com/in/arkadip-som"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-color)] underline underline-offset-4 decoration-[var(--border-hover)] hover:decoration-[var(--text-color)]"
          >
            LinkedIn
          </a>{' '}
          or{' '}
          <a
            href="https://www.instagram.com/arkadipsom"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-color)] underline underline-offset-4 decoration-[var(--border-hover)] hover:decoration-[var(--text-color)]"
          >
            Instagram
          </a>
          .
        </p>
      </section>
    </div>
  );
}