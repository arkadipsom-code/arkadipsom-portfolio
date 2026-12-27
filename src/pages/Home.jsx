import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import projectsData from '../data/projects.json';
import experiencesData from '../data/experiences.json';

export default function Home({ onNavigate, onSelectWriting, onSelectExperience }) {
  const featuredProjects = projectsData.slice(0, 3);

  const pinnedExperiences = [
    experiencesData.find((exp) =>
      `${exp.company} ${exp.slug}`.toLowerCase().includes('kharagpur')
    ),
    experiencesData.find((exp) =>
      `${exp.company} ${exp.slug}`.toLowerCase().includes('ultratech')
    ),
  ].filter(Boolean);

  const featuredExperiences =
    pinnedExperiences.length === 2 ? pinnedExperiences : experiencesData.slice(0, 2);

  const currentMonthYear = new Date().toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });

  const nowUpdates = [
    {
      label: 'Research',
      text: 'Wrapping up a winter internship at IIT Kharagpur on Central Kolkata traffic modeling and preparing a paper for a conference.',
    },
    {
      label: 'Studies',
      text: 'Starting Semester 6 of B.Tech in Civil Engineering at IIEST Shibpur in January 2027.',
    },
    {
      label: 'Up Next',
      text: 'Looking for a two-month Summer 2027 internship in consulting, analytics or infrastructure.',
    },
  ];

  const problemSteps = [
    {
      step: '01',
      title: 'Get the ground truth',
      text: 'Look at what really happens on site first. Numbers on paper often miss the real problem.',
    },
    {
      step: '02',
      title: 'Strip out the noise',
      text: 'Most messes come down to two or three causes. Find those first and ignore the rest for now.',
    },
    {
      step: '03',
      title: 'Hand over something usable',
      text: 'Share a clear answer, a small tool or a simple note that someone can act on right away.',
    },
  ];

  const spotlight = {
    date: 'December 2026',
    title: 'Diljit came to Salt Lake Stadium. I logged the traffic jam.',
    description:
      'Four hours before police curbs started, I adapted a Python logger to track a 5 km radius for 16 straight hours. Here is what the live data showed and where my own setup broke.',
    target: 'vybk-stadium-concert-traffic-study',
  };

  return (
    <div className="w-full space-y-20 sm:space-y-24">
      {/* 1. Hero — Sharper Medium Weight Typography */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] xl:text-[60px] font-medium leading-[1.06] tracking-[-0.04em] text-[var(--text-color)]">
            A decent, employable jack of all trade. Radical optimist with a skeptic filter.
          </h1>

          <p className="text-base sm:text-lg lg:text-[19px] text-[var(--text-muted)] leading-[1.65] max-w-2xl">
            I study civil engineering, build small tools when I spot a gap and write down what worked along with what broke.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <button
              onClick={() => onNavigate('experiences')}
              className="px-7 py-3 rounded-full bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[#FDFFF1] text-[15px] font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              View Experiences <ArrowRight size={16} strokeWidth={2} />
            </button>

            <a
              href="/resumes/resume-consultancy-v3.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] font-medium text-[var(--text-color)] hover:text-[var(--accent-primary)] inline-flex items-center gap-1 transition-colors"
            >
              Resume <ArrowUpRight size={15} strokeWidth={2} />
            </a>

            <a
              href="mailto:arkadipsom@gmail.com"
              className="text-[15px] font-medium text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
            >
              Email
            </a>
          </div>
        </div>

        {/* Right: Auto-Dated "What's Underway" Card */}
        <aside className="lg:col-span-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] p-6 sm:p-7 space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-rust)]">
              What’s Underway
            </span>
            <span className="text-xs font-medium text-[var(--text-subtle)]">
              {currentMonthYear}
            </span>
          </div>

          <div className="divide-y divide-[var(--border-color)]">
            {nowUpdates.map((item) => (
              <div key={item.label} className="py-3 first:pt-0 last:pb-0 space-y-1">
                <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-color)]">
                  {item.label}
                </div>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </aside>
      </section>

      {/* 2. About Section — Simple Plain English */}
      <section className="border-t border-[var(--border-color)] pt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start">
        <div className="md:col-span-4 space-y-2">
          <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-rust)]">
            About
          </div>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[var(--text-color)]">
            A quick introduction
          </h2>
        </div>

        <div className="md:col-span-8 space-y-4 text-[15px] sm:text-base lg:text-[17px] text-[var(--text-muted)] leading-[1.75] max-w-3xl">
          <p>
            Hi, I am Arkadip, a pre-final year Civil Engineering student at IIEST Shibpur. Alongside coursework, I work with Python, data and simple web tools. So far that has meant auditing cement quality at a factory and studying traffic jams across Kolkata.
          </p>
          <p>
            I want to start my career in consulting or analyst roles where clear thinking solves real business problems. Down the line, I plan to deepen my business foundation and eventually build something of my own.
          </p>
        </div>
      </section>

      {/* 3. How I Work Through a Problem */}
      <section className="space-y-8 border-t border-[var(--border-color)] pt-14">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium tracking-[-0.03em] text-[var(--text-color)]">
          How I work through a problem
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {problemSteps.map((item) => (
            <div
              key={item.step}
              className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] p-6 sm:p-7 space-y-2.5"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-rust)]">
                {item.step}
              </div>
              <h3 className="text-lg sm:text-xl font-medium tracking-[-0.02em] text-[var(--text-color)]">
                {item.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-[var(--text-muted)] leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Experiences — IIT Kharagpur & UltraTech Cement */}
      <section className="space-y-8 border-t border-[var(--border-color)] pt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium tracking-[-0.03em] text-[var(--text-color)]">
            Experiences
          </h2>
          <button
            onClick={() => onNavigate('experiences')}
            className="text-sm sm:text-[15px] font-medium text-[var(--accent-primary)] hover:underline underline-offset-4 inline-flex items-center gap-1 cursor-pointer"
          >
            All experiences <ArrowRight size={15} strokeWidth={2} />
          </button>
        </div>

        <div className="border-t border-[var(--border-color)] divide-y divide-[var(--border-color)]">
          {featuredExperiences.map((exp) => (
            <article
              key={exp.id}
              className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 items-start"
            >
              <div className="md:col-span-4 space-y-1.5">
                <div className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent-rust)]">
                  {exp.period}
                </div>
                <h3 className="text-xl font-medium tracking-[-0.02em] text-[var(--text-color)]">
                  {exp.company}
                </h3>
                <div className="text-sm sm:text-[15px] text-[var(--text-muted)]">{exp.role}</div>
              </div>

              <div className="md:col-span-8 space-y-3.5">
                <p className="text-[15px] sm:text-base lg:text-[17px] text-[var(--text-muted)] leading-relaxed">
                  {exp.description}
                </p>
                <button
                  onClick={() => onSelectExperience(exp.slug)}
                  className="group text-sm sm:text-[15px] font-medium text-[var(--accent-primary)] inline-flex items-center gap-1 cursor-pointer"
                >
                  Read in detail
                  <ArrowRight
                    size={15}
                    strokeWidth={2}
                    className="group-hover:translate-x-0.5 transition-transform"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Selected Work — 3-Column Grid */}
      <section className="space-y-8 border-t border-[var(--border-color)] pt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium tracking-[-0.03em] text-[var(--text-color)]">
            Selected Work
          </h2>
          <button
            onClick={() => onNavigate('projects')}
            className="text-sm sm:text-[15px] font-medium text-[var(--accent-primary)] hover:underline underline-offset-4 inline-flex items-center gap-1 cursor-pointer"
          >
            All projects <ArrowRight size={15} strokeWidth={2} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {featuredProjects.map((project) => {
            const targetUrl = project.live || project.github;

            return (
              <article
                key={project.id}
                className="flex flex-col justify-between gap-6 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] hover:bg-[var(--bg-surface)] p-7 lg:p-8 transition-colors"
              >
                <div className="space-y-3">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-rust)]">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-medium tracking-[-0.02em] leading-snug text-[var(--text-color)]">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[var(--text-muted)] leading-relaxed line-clamp-4">
                    {project.summary}
                  </p>
                </div>

                {targetUrl && (
                  <a
                    href={targetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-[15px] font-medium text-[var(--accent-primary)] hover:underline underline-offset-4 inline-flex items-center gap-1 w-fit"
                  >
                    Open project <ArrowUpRight size={15} strokeWidth={2} />
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* 6. Featured Writing */}
      <section className="space-y-8 border-t border-[var(--border-color)] pt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium tracking-[-0.03em] text-[var(--text-color)]">
            Latest Writing
          </h2>
          <button
            onClick={() => onNavigate('writings')}
            className="text-sm sm:text-[15px] font-medium text-[var(--accent-primary)] hover:underline underline-offset-4 inline-flex items-center gap-1 cursor-pointer"
          >
            All writings <ArrowRight size={15} strokeWidth={2} />
          </button>
        </div>

        <article className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-8 space-y-3.5">
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-rust)]">
              Article · {spotlight.date}
            </div>
            <button
              onClick={() => onSelectWriting(spotlight.target)}
              className="text-left group cursor-pointer"
            >
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-medium tracking-[-0.03em] leading-tight text-[var(--text-color)] group-hover:text-[var(--accent-primary)] transition-colors">
                {spotlight.title}
              </h3>
            </button>
            <p className="text-[15px] sm:text-base lg:text-[17px] text-[var(--text-muted)] leading-relaxed max-w-3xl">
              {spotlight.description}
            </p>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <button
              onClick={() => onSelectWriting(spotlight.target)}
              className="px-6 py-3 rounded-full border border-[var(--accent-primary)] text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[#FDFFF1] text-sm sm:text-[15px] font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              Read article <ArrowRight size={15} strokeWidth={2} />
            </button>
          </div>
        </article>
      </section>

      {/* 7. Quiet Editorial Closing Line (Leads Directly Into Terracotta Footer) */}
      <section className="pt-8 border-t border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <p className="text-xl sm:text-2xl lg:text-[28px] font-medium tracking-[-0.03em] text-[var(--accent-rust)]">
          Have a question or a good problem in mind? Reach out anytime.
        </p>

        <button
          onClick={() => onNavigate('contact')}
          className="px-6 py-2.5 rounded-full bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[#FDFFF1] text-sm sm:text-[15px] font-medium inline-flex items-center gap-2 shrink-0 w-fit transition-colors cursor-pointer"
        >
          Get in touch <ArrowRight size={15} strokeWidth={2} />
        </button>
      </section>
    </div>
  );
}