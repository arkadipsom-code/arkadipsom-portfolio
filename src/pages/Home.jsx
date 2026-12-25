import React from 'react';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import projectsData from '../data/projects.json';

export default function Home({ onNavigate, onSelectWriting, onSelectExperience }) {
  const featuredProjects = projectsData.slice(0, 3);

  const impactMetrics = [
    {
      value: '1,920',
      label: 'live traffic readings logged',
      detail: '16 hours during the Salt Lake Stadium concert with 100% API success.',
      ctaLabel: 'Read study',
      type: 'writing',
      target: 'vybk-stadium-concert-traffic-study',
    },
    {
      value: '15',
      label: 'actionable plant recommendations',
      detail: 'UltraTech Cement Dankuni audit for BIS Kolkata (10 compliance gaps found).',
      ctaLabel: 'View case study',
      type: 'experience',
      target: 'ultratech-bis-audit',
    },
    {
      value: '8',
      label: 'unique road corridors tracked',
      detail: 'Central Kolkata traffic modeling under Prof. Nandan Maiti at IIT Kharagpur.',
      ctaLabel: 'View details',
      type: 'experience',
      target: 'iit-kharagpur-traffic-research',
    },
  ];

  const spotlight = {
    label: 'Featured Insight · Dec 2026',
    title: 'Diljit came to Salt Lake Stadium. I logged the traffic jam.',
    description:
      'My professor called four hours before police curbs started. Here is how I adapted a Python logger using the TomTom API, tracked a 5 km radius for 16 straight hours, what the data showed, and where my own setup broke.',
    ctaLabel: 'Read the study',
    type: 'writing',
    target: 'vybk-stadium-concert-traffic-study',
  };

  const handleItemClick = (item) => {
    if (item.type === 'writing') {
      onSelectWriting(item.target);
    } else if (item.type === 'experience') {
      onSelectExperience(item.target);
    } else if (item.type === 'route') {
      onNavigate(item.target);
    } else if (item.type === 'external') {
      window.open(item.target, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="w-full space-y-20 sm:space-y-24">
      {/* Intro Section — Aligned Full Container Width */}
      <section className="w-full space-y-7">
        <h1 className="w-full text-4xl sm:text-5xl lg:text-[62px] font-medium tracking-[-0.03em] leading-[1.08] text-[var(--text-color)]">
          A decent, employable jack of all trade
          <span className="text-[var(--accent-dot)]">.</span>
        </h1>

        <div className="w-full space-y-5 text-base sm:text-lg text-[var(--text-muted)] leading-[1.8]">
          <p>
            Hi, I’m Arkadip, a pre-final year Civil Engineering student at{' '}
            <a
              href="https://www.iiests.ac.in/en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-color)] underline underline-offset-4 decoration-[var(--border-hover)] hover:decoration-[var(--text-color)]"
            >
              IIEST Shibpur
            </a>
            . At the core, I like solving hard, messy problems that do not have an obvious answer,
            breaking them down into plain parts, and building solutions that actually hold up in
            the real world. Even though my degree is in civil engineering, most of my day-to-day
            work is in code, machine learning and data.
          </p>

          <p>
            Right now, I’m interning at IIT Kharagpur under Prof. Nandan Maiti, writing Python and
            testing neural network models on live Kolkata traffic data to understand how city jams
            build up and spread. Earlier, I led a 3-member team auditing quality standards at the
            UltraTech Cement plant in Dankuni for BIS Kolkata, where we mapped 5 benchmarks, found
            10 compliance gaps and handed over 15 practical recommendations.
          </p>

          <p>
            I keep things honest and straightforward on this site. You can read the full problem,
            work and numbers for each role under{' '}
            <button
              onClick={() => onNavigate('experiences')}
              className="text-[var(--text-color)] underline underline-offset-4 decoration-[var(--border-hover)] hover:decoration-[var(--text-color)] cursor-pointer"
            >
              experiences
            </button>
            , see the tools and models I have built under{' '}
            <button
              onClick={() => onNavigate('projects')}
              className="text-[var(--text-color)] underline underline-offset-4 decoration-[var(--border-hover)] hover:decoration-[var(--text-color)] cursor-pointer"
            >
              projects
            </button>
            {' '} and read my blogs in{' '}
            <button
              onClick={() => onNavigate('writings')}
              className="text-[var(--text-color)] underline underline-offset-4 decoration-[var(--border-hover)] hover:decoration-[var(--text-color)] cursor-pointer"
            >
              writings
            </button>
            .
          </p>
        </div>

        {/* Clean Action Row: Resume + Email (no arrow) + LinkedIn + GitHub */}
        <div className="pt-2 flex flex-wrap items-center gap-5">
          <a
            href="/resumes/resume-consultancy-v3.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 text-[15px] font-medium rounded-full border border-[var(--border-hover)] bg-[var(--bg-surface)] text-[var(--text-color)] hover:bg-[var(--bg-surface-hover)] inline-flex items-center gap-1.5"
          >
            Resume <ArrowUpRight size={15} strokeWidth={1.75} />
          </a>

          <div className="flex flex-wrap items-center gap-5 text-[15px] text-[var(--text-muted)]">
            <a
              href="mailto:arkadipsom@gmail.com"
              className="hover:text-[var(--text-color)]"
            >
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
      </section>

      {/* Selected Impact — Accent Numbers with Direct Source Links */}
      <section className="w-full space-y-10 border-t border-[var(--border-color)] pt-14">
        <h2 className="text-center text-xs font-medium tracking-[0.16em] uppercase text-[var(--text-subtle)]">
          Selected Impact
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border-color)]">
          {impactMetrics.map((item) => (
            <div
              key={item.value + item.label}
              className="py-7 first:pt-0 last:pb-0 md:py-2 md:first:pt-2 md:last:pb-2 md:px-10 text-center flex flex-col justify-between items-center gap-4"
            >
              <div className="space-y-2.5">
                <div className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[var(--accent-dot)]">
                  {item.value}
                </div>
                <div className="text-base font-medium text-[var(--text-color)]">
                  {item.label}
                </div>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-xs mx-auto">
                  {item.detail}
                </p>
              </div>

              <button
                onClick={() => handleItemClick(item)}
                className="text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] inline-flex items-center gap-1 cursor-pointer"
              >
                {item.ctaLabel} <ArrowRight size={14} strokeWidth={1.75} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Insight Band */}
      <section className="w-full space-y-8 border-t border-[var(--border-color)] pt-14">
        <h2 className="text-center text-xs font-medium tracking-[0.16em] uppercase text-[var(--text-subtle)]">
          Featured Insight
        </h2>

        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-8 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-dot)]" />
              <span>{spotlight.label}</span>
            </div>

            <button
              onClick={() => handleItemClick(spotlight)}
              className="text-left group cursor-pointer"
            >
              <h3 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] leading-[1.2] text-[var(--text-color)] inline">
                {spotlight.title}
              </h3>
              <ChevronRight
                size={24}
                strokeWidth={1.75}
                className="inline-block ml-1 -mt-1 text-[var(--accent-dot)] group-hover:translate-x-0.5 transition-transform"
              />
            </button>

            <p className="text-[15px] sm:text-base text-[var(--text-muted)] leading-[1.75]">
              {spotlight.description}
            </p>
          </div>

          <button
            onClick={() => handleItemClick(spotlight)}
            className="text-[15px] font-medium text-[var(--text-color)] hover:opacity-80 inline-flex items-center gap-1.5 shrink-0 w-fit cursor-pointer"
          >
            {spotlight.ctaLabel} <ArrowRight size={16} strokeWidth={1.75} />
          </button>
        </div>
      </section>

      {/* Selected Work Index — Full Descriptions, No Trailing Bottom Line */}
      <section className="w-full space-y-6 border-t border-[var(--border-color)] pt-14">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-medium tracking-[0.16em] uppercase text-[var(--text-subtle)]">
            Selected Work
          </h2>
          <button
            onClick={() => onNavigate('projects')}
            className="text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] inline-flex items-center gap-1 cursor-pointer"
          >
            View all <ArrowRight size={15} strokeWidth={1.75} />
          </button>
        </div>

        <div className="border-t border-[var(--border-color)] divide-y divide-[var(--border-color)]">
          {featuredProjects.map((project) => {
            const targetUrl = project.live || project.github;

            return (
              <div
                key={project.id}
                className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-8"
              >
                <div className="space-y-1.5 min-w-0 max-w-4xl">
                  <div className="text-lg font-medium text-[var(--text-color)]">
                    {project.title}
                  </div>
                  <p className="text-[15px] text-[var(--text-muted)] leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                {targetUrl && (
                  <a
                    href={targetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] inline-flex items-center gap-1 shrink-0 w-fit sm:pt-1"
                  >
                    View <ArrowUpRight size={15} strokeWidth={1.75} />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Quiet Closing Band */}
      <section className="w-full pt-2 text-center space-y-3">
        <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-[var(--text-color)]">
          Let’s talk.
        </h2>
        <p className="text-base text-[var(--text-muted)] leading-[1.7] max-w-2xl mx-auto">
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