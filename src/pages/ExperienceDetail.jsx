import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import experiencesData from '../data/experiences.json';

export default function ExperienceDetail({
  slug,
  onBack,
  onSelectWriting,
  onSelectExperience,
}) {
  const currentIndex = experiencesData.findIndex((item) => item.slug === slug);
  const exp = experiencesData[currentIndex];

  if (!exp) {
    return (
      <div className="space-y-5 py-12 max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[var(--text-color)]">
          Experience not found
        </h1>
        <button
          onClick={onBack}
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
        >
          <ArrowLeft
            size={15}
            strokeWidth={2}
            className="group-hover:-translate-x-0.5 transition-transform"
          />
          <span>Back to Experiences</span>
        </button>
      </div>
    );
  }

  const prevExp = currentIndex > 0 ? experiencesData[currentIndex - 1] : null;
  const nextExp =
    currentIndex < experiencesData.length - 1
      ? experiencesData[currentIndex + 1]
      : null;

  return (
    <article className="w-full max-w-4xl mx-auto pb-12">
      <div className="mb-10">
        <button
          onClick={onBack}
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
        >
          <ArrowLeft
            size={15}
            strokeWidth={2}
            className="group-hover:-translate-x-0.5 transition-transform"
          />
          <span>All experiences</span>
        </button>
      </div>

      {/* Editorial Header */}
      <header className="text-center space-y-5 pb-10">
        <div className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--accent-rust)]">
          {exp.role}
        </div>

        <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.04em] leading-[1.08] text-[var(--text-color)]">
          {exp.company}
        </h1>

        <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-3xl mx-auto">
          {exp.description}
        </p>

        <div className="pt-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[var(--text-subtle)]">
          <div>
            {exp.period} {exp.location && `· ${exp.location}`}
          </div>

          {exp.url && (
            <a
              href={exp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[var(--accent-primary)] hover:underline underline-offset-4 inline-flex items-center justify-center gap-1 w-fit mx-auto sm:mx-0"
            >
              Website <ArrowUpRight size={14} strokeWidth={2} />
            </a>
          )}
        </div>
      </header>

      {/* Reading Column */}
      <div className="space-y-12 text-base sm:text-[17px] text-[var(--text-color)]/90 leading-[1.82]">
        <section className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[var(--text-color)]">
            The Problem
          </h2>
          <p>{exp.problem}</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[var(--text-color)]">
            What I Did
          </h2>
          <p>{exp.action}</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[var(--text-color)]">
            Outcome &amp; Impact
          </h2>
          <ul className="space-y-3">
            {exp.impact.map((point, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-3 h-1.5 w-1.5 rounded-full bg-[var(--accent-rust)] shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {exp.relatedWriting && (
          <section className="pt-4">
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1">
                <div className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--accent-rust)]">
                  Related Article
                </div>
                <div className="text-lg sm:text-xl font-medium tracking-[-0.02em] text-[var(--text-color)]">
                  {exp.relatedWriting.label}
                </div>
              </div>

              <button
                onClick={() => onSelectWriting(exp.relatedWriting.slug)}
                className="px-5 py-2.5 rounded-full border border-[var(--accent-primary)] text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[#FDFFF1] text-sm font-medium inline-flex items-center gap-1.5 shrink-0 w-fit transition-colors cursor-pointer"
              >
                Read article <ArrowRight size={15} strokeWidth={2} />
              </button>
            </div>
          </section>
        )}

        {exp.report && (
          <section className="pt-4">
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1">
                <div className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--accent-rust)]">
                  Official Submission
                </div>
                <div className="text-lg sm:text-xl font-medium tracking-[-0.02em] text-[var(--text-color)]">
                  {exp.report.label}
                </div>
              </div>

              <a
                href={exp.report.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full border border-[var(--accent-primary)] text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[#FDFFF1] text-sm font-medium inline-flex items-center gap-1.5 shrink-0 w-fit transition-colors"
              >
                View report <ArrowRight size={15} strokeWidth={2} />
              </a>
            </div>
          </section>
        )}
      </div>

      {/* Bottom Prev / Next Experience Navigation */}
      {(prevExp || nextExp) && onSelectExperience && (
        <nav className="mt-16 pt-8 border-t border-[var(--border-color)] flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <div className="flex-1">
            {prevExp && (
              <button
                onClick={() => onSelectExperience(prevExp.slug)}
                className="text-left group space-y-1.5 cursor-pointer"
              >
                <div className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--accent-rust)] inline-flex items-center gap-1">
                  <ArrowLeft size={13} /> Previous
                </div>
                <div className="text-base sm:text-lg font-medium tracking-[-0.02em] text-[var(--text-color)] group-hover:text-[var(--accent-primary)] transition-colors">
                  {prevExp.company}
                </div>
              </button>
            )}
          </div>

          <div className="flex-1 sm:text-right">
            {nextExp && (
              <button
                onClick={() => onSelectExperience(nextExp.slug)}
                className="sm:text-right group space-y-1.5 cursor-pointer sm:ml-auto block"
              >
                <div className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--accent-rust)] inline-flex items-center gap-1">
                  Next <ArrowRight size={13} />
                </div>
                <div className="text-base sm:text-lg font-medium tracking-[-0.02em] text-[var(--text-color)] group-hover:text-[var(--accent-primary)] transition-colors">
                  {nextExp.company}
                </div>
              </button>
            )}
          </div>
        </nav>
      )}
    </article>
  );
}