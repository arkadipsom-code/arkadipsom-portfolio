import React from 'react';
import { ArrowRight } from 'lucide-react';
import experiencesData from '../data/experiences.json';

export default function Experiences({ onSelectExperience }) {
  return (
    <div className="w-full space-y-12">
      <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[var(--text-color)]">
        Experiences
      </h1>

      <div className="border-t border-[var(--border-color)] divide-y divide-[var(--border-color)]">
        {experiencesData.map((exp) => (
          <article
            key={exp.id}
            className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-2.5 md:gap-12"
          >
            <div className="text-sm text-[var(--text-subtle)] pt-1">
              {exp.period}
            </div>

            <div className="space-y-2.5 max-w-4xl">
              <div className="space-y-1">
                <button
                  onClick={() => onSelectExperience(exp.slug)}
                  className="text-left text-xl sm:text-[22px] font-medium tracking-tight text-[var(--text-color)] hover:opacity-80 inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{exp.company}</span>
                </button>
                <div className="text-sm text-[var(--text-muted)]">
                  {exp.role} {exp.location && `· ${exp.location}`}
                </div>
              </div>

              <p className="text-[15px] sm:text-base text-[var(--text-muted)] leading-relaxed pt-1">
                {exp.description}
              </p>

              <button
                onClick={() => onSelectExperience(exp.slug)}
                className="pt-1 text-sm text-[var(--text-color)] hover:opacity-80 inline-flex items-center gap-1 cursor-pointer"
              >
                Read details <ArrowRight size={14} strokeWidth={1.75} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}