import React, { useState, useEffect } from 'react';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import projectsData from '../data/projects.json';
import experiencesData from '../data/experiences.json';

export default function Home({ onNavigate, onSelectWriting, onSelectExperience }) {
  const featuredProjects = projectsData.slice(0, 3);
  const featuredExperiences = experiencesData.slice(0, 2);

  const [kolkataTime, setKolkataTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date().toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
      setKolkataTime(now.toUpperCase());
    };

    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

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
    label: 'Latest · Dec 2026',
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
      {/* Intro Section — Balanced 2-Column Editorial Hero */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
        {/* Left: Headline + Compact Live Status Card + Action Row */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-8">
          <div className="space-y-8">
            <h1 className="font-geist-serif text-4xl sm:text-5xl xl:text-[90px] font-normal tracking-[-0.025em] leading-[1.06] text-[var(--text-color)]">
              A decent, employable jack of all trade
              <span className="text-[var(--accent-dot)]">.</span>
            </h1>

            {/* Compact Live Status Card (Kolkata Time + Availability) */}
            <div className="max-w-md rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2.5 text-sm text-[var(--text-color)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent-dot)] shrink-0" />
                <span>Open to Summer Internship ’27 (17 May - 16 July '27)</span>
              </div>

              <div className="text-xs sm:text-[13px] text-[var(--text-subtle)] shrink-0">
                Kolkata{kolkataTime ? ` · ${kolkataTime} IST` : ''}
              </div>
            </div>
          </div>

          {/* Action Row Aligned with Bottom of Bio */}
          <div className="flex flex-wrap items-center gap-6 pt-1">
            <a
              href="/resumes/resume-consultancy-v3.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3 text-base font-medium rounded-full bg-[var(--text-color)] text-[#111110] hover:opacity-90 inline-flex items-center gap-2 transition-opacity"
            >
              Resume <ArrowUpRight size={17} strokeWidth={1.85} />
            </a>

            <div className="flex flex-wrap items-center gap-6 text-base text-[var(--text-muted)]">
              <a
                href="mailto:arkadipsom@gmail.com"
                className="hover:text-[var(--text-color)] transition-colors"
              >
                Email
              </a>
              <a
                href="https://linkedin.com/in/arkadip-som"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text-color)] inline-flex items-center gap-1 transition-colors"
              >
                LinkedIn <ArrowUpRight size={16} strokeWidth={1.75} />
              </a>
              <a
                href="https://github.com/arkadipsom-code"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text-color)] inline-flex items-center gap-1 transition-colors"
              >
                GitHub <ArrowUpRight size={16} strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Intro Bio */}
        <div className="lg:col-span-6 space-y-5 text-base sm:text-[17px] text-[var(--text-muted)] leading-[1.78] lg:pt-2">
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
      </section>

      {/* Selected Impact — Aligned 3-Column Accent Numbers */}
      <section className="w-full space-y-10 border-t border-[var(--border-color)] pt-14">
        <h2 className="font-sans text-center text-xs font-medium tracking-[0.16em] uppercase text-[var(--text-subtle)]">
          Selected Impact
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border-color)]">
          {impactMetrics.map((item) => (
            <div
              key={item.value + item.label}
              className="py-7 first:pt-0 last:pb-0 md:py-2 md:first:pt-2 md:last:pb-2 md:px-10 text-center flex flex-col justify-between items-center gap-4"
            >
              <div className="space-y-2.5">
                <div className="font-geist-serif text-5xl sm:text-6xl font-normal tracking-[-0.02em] text-[var(--accent-dot)]">
                  {item.value}
                </div>
                <div className="text-base sm:text-lg font-medium text-[var(--text-color)]">
                  {item.label}
                </div>
                <p className="text-sm sm:text-[15px] text-[var(--text-muted)] leading-relaxed max-w-sm mx-auto">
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

      {/* Latest Writing / Featured Insight */}
      <section className="w-full space-y-6 border-t border-[var(--border-color)] pt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-geist-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-[-0.015em] text-[var(--text-color)]">
            Latest Writing
          </h2>
          <button
            onClick={() => onNavigate('writings')}
            className="text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] inline-flex items-center gap-1 cursor-pointer pb-1"
          >
            View all <ArrowRight size={15} strokeWidth={1.75} />
          </button>
        </div>

        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-dot)]" />
              <span>{spotlight.label}</span>
            </div>

            <button
              onClick={() => handleItemClick(spotlight)}
              className="text-left group cursor-pointer"
            >
              <h3 className="font-geist-serif text-2xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.015em] leading-[1.12] text-[var(--text-color)] inline">
                {spotlight.title}
              </h3>
              <ChevronRight
                size={26}
                strokeWidth={1.75}
                className="inline-block ml-1.5 -mt-1 text-[var(--accent-dot)] group-hover:translate-x-0.5 transition-transform"
              />
            </button>

            <p className="text-[15px] sm:text-lg text-[var(--text-muted)] leading-[1.75]">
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

      {/* Experiences Preview — Top 2 Roles */}
      <section className="w-full space-y-6 border-t border-[var(--border-color)] pt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-geist-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-[-0.015em] text-[var(--text-color)]">
            Experiences
          </h2>
          <button
            onClick={() => onNavigate('experiences')}
            className="text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] inline-flex items-center gap-1 cursor-pointer pb-1"
          >
            View all <ArrowRight size={15} strokeWidth={1.75} />
          </button>
        </div>

        <div className="border-t border-[var(--border-color)] divide-y divide-[var(--border-color)]">
          {featuredExperiences.map((exp) => (
            <div
              key={exp.id}
              className="py-6 sm:py-8 flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-10"
            >
              <div className="space-y-1.5 min-w-0 max-w-5xl">
                <button
                  onClick={() => onSelectExperience(exp.slug)}
                  className="font-geist-serif text-left text-2xl sm:text-[28px] font-normal text-[var(--text-color)] hover:opacity-80 cursor-pointer"
                >
                  {exp.company}
                </button>
                <div className="text-sm sm:text-[15px] text-[var(--text-subtle)]">
                  {exp.role} · {exp.period}
                </div>
                <p className="text-[15px] sm:text-base text-[var(--text-muted)] leading-relaxed pt-0.5">
                  {exp.description}
                </p>
              </div>

              <button
                onClick={() => onSelectExperience(exp.slug)}
                className="text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] inline-flex items-center gap-1 shrink-0 w-fit sm:pt-1.5 cursor-pointer"
              >
                Read details <ArrowRight size={15} strokeWidth={1.75} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Work Index — Full Descriptions, No Trailing Bottom Line */}
      <section className="w-full space-y-6 border-t border-[var(--border-color)] pt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-geist-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-[-0.015em] text-[var(--text-color)]">
            Selected Work
          </h2>
          <button
            onClick={() => onNavigate('projects')}
            className="text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] inline-flex items-center gap-1 cursor-pointer pb-1"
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
                className="py-6 sm:py-8 flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-10"
              >
                <div className="space-y-1.5 min-w-0 max-w-5xl">
                  <div className="font-geist-serif text-2xl sm:text-[28px] font-normal text-[var(--text-color)]">
                    {project.title}
                  </div>
                  <p className="text-[15px] sm:text-base text-[var(--text-muted)] leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                {targetUrl && (
                  <a
                    href={targetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] inline-flex items-center gap-1 shrink-0 w-fit sm:pt-1.5"
                  >
                    View <ArrowUpRight size={15} strokeWidth={1.75} />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Grounded Contact Preview Card */}
      <section className="w-full border-t border-[var(--border-color)] pt-14">
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-8 sm:p-11 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-geist-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-[-0.015em] text-[var(--text-color)]">
              Let’s talk.
            </h2>
            <p className="text-[15px] sm:text-base text-[var(--text-muted)] leading-relaxed">
              Open to internships, full-time roles, and honest conversations about interesting
              problems.
            </p>
          </div>

          <button
            onClick={() => onNavigate('contact')}
            className="px-6 py-2.5 text-[15px] font-medium rounded-full border border-[var(--border-hover)] bg-[var(--bg-color)] text-[var(--text-color)] hover:bg-[var(--bg-surface-hover)] inline-flex items-center gap-2 shrink-0 w-fit cursor-pointer"
          >
            Get in touch <ArrowRight size={15} strokeWidth={1.75} />
          </button>
        </div>
      </section>
    </div>
  );
}