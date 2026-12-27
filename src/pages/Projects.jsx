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
    <div className="w-full space-y-10 sm:space-y-12">
      <div className="space-y-6 sm:space-y-7">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.02em] leading-[1.06] text-[var(--text-color)]">
          Projects
        </h1>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 text-sm pb-5 border-b border-[var(--border-color)]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-1.5 rounded-full border cursor-pointer ${
                activeFilter === cat
                  ? 'border-[var(--border-hover)] bg-[var(--bg-surface)] text-[var(--text-color)] font-medium'
                  : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-color)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-[var(--border-color)]">
        {filteredProjects.map((project) => (
          <article key={project.id} className="py-6 sm:py-8 first:pt-2 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-8">
              <h2 className="font-geist-serif text-2xl sm:text-[26px] lg:text-[28px] font-normal tracking-[-0.015em] leading-snug text-[var(--text-color)]">
                {project.title}
              </h2>
              <span className="text-sm text-[var(--text-subtle)] shrink-0">
                {project.category}
              </span>
            </div>

            <p className="text-[15px] sm:text-base text-[var(--text-muted)] leading-relaxed max-w-4xl">
              {project.summary}
            </p>

            <div className="flex flex-wrap items-center gap-6 text-sm pt-1.5">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-color)] hover:opacity-80 inline-flex items-center gap-1"
                >
                  GitHub <ArrowUpRight size={15} strokeWidth={1.75} />
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-color)] hover:opacity-80 inline-flex items-center gap-1"
                >
                  Live Demo <ArrowUpRight size={15} strokeWidth={1.75} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}