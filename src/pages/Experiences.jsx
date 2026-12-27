import React from 'react';
import { ArrowRight } from 'lucide-react';
import experiencesData from '../data/experiences.json';

function parseLatestDate(period = '') {
  const parts = period.split(/[-–—to]+/i).map((p) => p.trim()).filter(Boolean);
  const lastPart = parts[parts.length - 1] || period;

  if (/present|current|now|ongoing/i.test(lastPart)) {
    return Date.now();
  }

  const parsed = Date.parse(lastPart);
  if (!Number.isNaN(parsed)) return parsed;

  const yearMatch = lastPart.match(/\d{4}/);
  if (yearMatch) return new Date(Number(yearMatch[0]), 0, 1).getTime();

  return 0;
}

export default function Experiences({ onSelectExperience }) {
  const sortedExperiences = [...experiencesData].sort(
    (a, b) => parseLatestDate(b.period) - parseLatestDate(a.period)
  );

  return (
    <div className="w-full space-y-12 sm:space-y-14">
      <div className="space-y-3 max-w-2xl">
        <div className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent-rust)]">
          Work &amp; Research
        </div>
        <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.04em] text-[var(--text-color)]">
          Experiences
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
          Internships, plant audits and hands-on field work.
        </p>
      </div>

      <div className="border-t border-[var(--border-color)] divide-y divide-[var(--border-color)]">
        {sortedExperiences.map((exp) => (
          <article
            key={exp.id}
            className="py-9 sm:py-11 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-10 items-start"
          >
            <div className="md:col-span-4 space-y-1.5">
              <div className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent-rust)]">
                {exp.period}
              </div>
              <button
                onClick={() => onSelectExperience(exp.slug)}
                className="text-left text-xl sm:text-2xl font-medium tracking-[-0.025em] text-[var(--text-color)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
              >
                {exp.company}
              </button>
              <div className="text-sm sm:text-[15px] text-[var(--text-muted)]">
                {exp.role} {exp.location && `· ${exp.location}`}
              </div>
            </div>

            <div className="md:col-span-8 space-y-4">
              <p className="text-[15px] sm:text-base lg:text-[17px] text-[var(--text-muted)] leading-[1.7] max-w-3xl">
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
    </div>
  );
}