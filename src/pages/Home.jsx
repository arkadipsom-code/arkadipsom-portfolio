import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import projectsData from '../data/projects.json';

export default function Home({ onNavigate, onSelectWriting }) {
  const featuredProjects = projectsData.slice(0, 3);

  const spotlight = {
    label: 'Latest · Dec 2026',
    title: 'Diljit came to Salt Lake Stadium. I logged the traffic jam.',
    description:
      'A two-hour rush job with the TomTom API turned into 16 hours of live Kolkata traffic data. What moved, what froze and where my own setup broke.',
    ctaLabel: 'Check it out',
    // 'writing' | 'route' | 'external'
    type: 'writing',
    target: 'vybk-stadium-concert-traffic-study',
  };

  const secondaryBriefings = [
    {
      label: 'Research · IIT Kharagpur',
      title: 'Central Kolkata Traffic Modeling',
      description:
        'Benchmarking tabular baselines against STGCN, DCRNN and Graph WaveNet with a local Qwen reporting layer.',
      actionLabel: 'Experiences',
      type: 'route',
      target: 'experiences',
    },
    {
      label: 'Field Study · BIS & UltraTech',
      title: 'Cement Standards & Operations',
      description:
        'Evaluating OPC, PPC and PSC cement standards alongside an industrial visit to the UltraTech unit in Dankuni.',
      actionLabel: 'Experiences',
      type: 'route',
      target: 'experiences',
    },
  ];

  const pillars = [
    {
      title: 'Infrastructure Systems',
      description:
        'Intelligent traffic modeling at IIT Kharagpur, Kolkata sewage treatment capacity forecasting and NHAI-aligned pavement analytics.',
      actionLabel: 'View work',
      target: 'projects',
    },
    {
      title: 'Applied AI & Code',
      description:
        'Spatio-temporal graph models, local LLM reporting via Ollama and utility web tools built with the MERN stack and Python.',
      actionLabel: 'View projects',
      target: 'projects',
    },
    {
      title: 'Strategy & Research',
      description:
        'Industrial standards evaluation and field studies framed around practical feasibility, cost and real operational constraints.',
      actionLabel: 'View experiences',
      target: 'experiences',
    },
  ];

  const handleLinkClick = (item) => {
    if (item.type === 'writing') {
      onSelectWriting(item.target);
    } else if (item.type === 'route') {
      onNavigate(item.target);
    } else if (item.type === 'external') {
      window.open(item.target, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="w-full space-y-14 sm:space-y-16">
      {/* Intro Section */}
      <section className="w-full space-y-6">
        <h1 className="w-full text-4xl sm:text-5xl lg:text-[60px] font-medium tracking-[-0.03em] leading-[1.08] text-[var(--text-color)]">
          A decent, employable jack of all trade
          <span className="text-[var(--accent-dot)]">.</span>
        </h1>

        <div className="w-full max-w-4xl space-y-4 text-base sm:text-lg text-[var(--text-muted)] leading-[1.7]">
          <p>
            Civil Engineering undergrad at{' '}
            <a
              href="https://www.iiests.ac.in/en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-color)] underline underline-offset-4 decoration-[var(--border-hover)] hover:decoration-[var(--text-color)]"
            >
              IIEST Shibpur
            </a>
            , currently interning at IIT Kharagpur on intelligent traffic systems under Prof. Nandan
            Maiti.
          </p>

          <p>
            Most days I sit somewhere between infrastructure, data and code, building forecasting
            models, web tools and whatever else a problem calls for. You can see my past work in{' '}
            <button
              onClick={() => onNavigate('experiences')}
              className="text-[var(--text-color)] underline underline-offset-4 decoration-[var(--border-hover)] hover:decoration-[var(--text-color)] cursor-pointer"
            >
              experiences
            </button>
            , browse what I have built under{' '}
            <button
              onClick={() => onNavigate('projects')}
              className="text-[var(--text-color)] underline underline-offset-4 decoration-[var(--border-hover)] hover:decoration-[var(--text-color)] cursor-pointer"
            >
              projects
            </button>
            , or read the occasional breakdown in{' '}
            <button
              onClick={() => onNavigate('writings')}
              className="text-[var(--text-color)] underline underline-offset-4 decoration-[var(--border-hover)] hover:decoration-[var(--text-color)] cursor-pointer"
            >
              writings
            </button>
            .
          </p>
        </div>

        {/* Single Clean Action Row */}
        <div className="pt-1 flex flex-wrap items-center gap-5">
          <a
            href="/resumes/resume-consultancy-v3.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 text-[15px] font-medium rounded-full border border-[var(--border-hover)] bg-[var(--bg-surface)] text-[var(--text-color)] hover:bg-[var(--bg-surface-hover)] inline-flex items-center gap-1.5"
          >
            Resume <ArrowUpRight size={15} strokeWidth={1.75} />
          </a>

          <div className="flex flex-wrap items-center gap-5 text-[15px] text-[var(--text-muted)]">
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
      </section>

      {/* Asymmetric Briefing Grid */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-8 lg:gap-10 items-stretch">
        {/* Primary Spotlight Panel */}
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-7 sm:p-9 flex flex-col justify-between gap-8">
          <div className="space-y-3">
            {spotlight.label && (
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-dot)]" />
                <span>{spotlight.label}</span>
              </div>
            )}

            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] leading-[1.2] text-[var(--text-color)]">
              {spotlight.title}
            </h2>

            <p className="text-[15px] sm:text-base text-[var(--text-muted)] leading-relaxed max-w-xl">
              {spotlight.description}
            </p>
          </div>

          <button
            onClick={() => handleLinkClick(spotlight)}
            className="text-[15px] font-medium text-[var(--text-color)] hover:opacity-80 inline-flex items-center gap-1.5 w-fit cursor-pointer"
          >
            {spotlight.ctaLabel} <ArrowRight size={16} strokeWidth={1.75} />
          </button>
        </div>

        {/* Right Column: Quiet Stacked Anchors */}
        <div className="flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[var(--border-color)] pt-6 lg:pt-0 lg:pl-10 divide-y divide-[var(--border-color)]">
          {secondaryBriefings.map((item) => (
            <div
              key={item.title}
              className="py-5 first:pt-0 last:pb-0 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="text-xs font-medium text-[var(--text-subtle)]">
                  {item.label}
                </div>
                <h3 className="text-lg font-medium tracking-tight text-[var(--text-color)]">
                  {item.title}
                </h3>
                <p className="text-[15px] text-[var(--text-muted)] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <button
                onClick={() => handleLinkClick(item)}
                className="text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] inline-flex items-center gap-1 w-fit cursor-pointer"
              >
                {item.actionLabel} <ArrowRight size={14} strokeWidth={1.75} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Pillar Focus Areas */}
      <section className="w-full space-y-5">
        <h2 className="text-base font-medium text-[var(--text-color)]">
          What I focus on
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="border-t border-[var(--border-color)] pt-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <h3 className="text-lg font-medium tracking-tight text-[var(--text-color)]">
                  {pillar.title}
                </h3>
                <p className="text-[15px] text-[var(--text-muted)] leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <button
                onClick={() => onNavigate(pillar.target)}
                className="text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] inline-flex items-center gap-1 w-fit cursor-pointer"
              >
                {pillar.actionLabel} <ArrowRight size={14} strokeWidth={1.75} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Work Index */}
      <section className="w-full space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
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
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-8"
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

      {/* Quiet Closing Note */}
      <section className="w-full pt-1">
        <p className="text-base text-[var(--text-muted)] leading-[1.7]">
          For queries, opportunities or anything worth discussing, reach out via{' '}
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