import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import projectsData from '../data/projects.json';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Web Development', 'Analytics', 'Core Civil Engineering'];

  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === activeFilter);

  return (
    <div className="w-full space-y-12 sm:space-y-14">
      <div className="space-y-7">
        <div className="space-y-3 max-w-2xl">
          <div className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent-rust)]">
            Built &amp; Shipped
          </div>
          <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.04em] text-[var(--text-color)]">
            Projects
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
            Small tools, dashboards and engineering systems built to solve and analyze specific problems.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-[var(--border-color)]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                activeFilter === cat
                  ? 'bg-[var(--accent-primary)] text-[#FDFFF1]'
                  : 'border border-[var(--border-color)] text-[var(--text-muted)] hover:border-[var(--border-hover)] hover:text-[var(--text-color)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col justify-between gap-6 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] hover:bg-[var(--bg-surface)] p-7 lg:p-8 transition-colors"
          >
            <div className="space-y-3">
              <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--accent-rust)]">
                {project.category}
              </div>
              <h2 className="text-xl sm:text-2xl font-medium tracking-[-0.025em] leading-snug text-[var(--text-color)]">
                {project.title}
              </h2>
              <p className="text-[15px] text-[var(--text-muted)] leading-[1.7]">
                {project.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm sm:text-[15px] font-medium pt-1">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent-primary)] hover:underline underline-offset-4 inline-flex items-center gap-1"
                >
                  GitHub <ArrowUpRight size={14} strokeWidth={2} />
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent-primary)] hover:underline underline-offset-4 inline-flex items-center gap-1"
                >
                  Live Demo <ArrowUpRight size={14} strokeWidth={2} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}