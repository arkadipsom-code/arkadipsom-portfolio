import React from 'react';
import { ArrowRight } from 'lucide-react';
import experiencesData from '../data/experiences.json';

export default function Experiences({ onSelectExperience }) {
  return (
    <div className="w-full space-y-10 sm:space-y-12">
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.02em] leading-[1.06] text-[var(--text-color)]">
        Experiences
      </h1>

      <div className="border-t border-[var(--border-color)] divide-y divide-[var(--border-color)]">
        {experiencesData.map((exp) => (
          <article key={exp.id} className="py-6 sm:py-8 space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-8">
              <button
                onClick={() => onSelectExperience(exp.slug)}
                className="font-geist-serif text-left text-2xl sm:text-[26px] lg:text-[28px] font-normal tracking-[-0.015em] leading-snug text-[var(--text-color)] hover:opacity-80 cursor-pointer"
              >
                {exp.company}
              </button>

              <span className="text-sm text-[var(--text-subtle)] shrink-0">
                {exp.period}
              </span>
            </div>

            <div className="text-sm text-[var(--text-subtle)]">
              {exp.role} {exp.location && `· ${exp.location}`}
            </div>

            <p className="text-[15px] sm:text-base text-[var(--text-muted)] leading-relaxed max-w-4xl pt-0.5">
              {exp.description}
            </p>

            <button
              onClick={() => onSelectExperience(exp.slug)}
              className="pt-1 text-sm text-[var(--text-color)] hover:opacity-80 inline-flex items-center gap-1 cursor-pointer"
            >
              Read details <ArrowRight size={15} strokeWidth={1.75} />
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}