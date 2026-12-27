import React from 'react';
import { ArrowRight } from 'lucide-react';
import { writings } from '../data/writingsData';

export default function Writings({ onSelectWriting }) {
  return (
    <div className="w-full space-y-12 sm:space-y-14">
      <div className="space-y-3 max-w-2xl">
        <div className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent-rust)]">
          Notes & Articles
        </div>
        <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.04em] text-[var(--text-color)]">
          Writings
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
          Notes on things I built, measured or got wrong along the way.
        </p>
      </div>

      <div className="border-t border-[var(--border-color)] divide-y divide-[var(--border-color)]">
        {[...writings].reverse().map((item) => (
          <article key={item.slug} className="py-9 sm:py-11 space-y-3 max-w-3xl">
            <div className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent-rust)]">
              {item.date} · {item.readTime}
            </div>

            <button
              onClick={() => onSelectWriting(item.slug)}
              className="text-left group cursor-pointer"
            >
              <h2 className="text-2xl sm:text-[28px] font-medium tracking-[-0.03em] leading-snug text-[var(--text-color)] group-hover:text-[var(--accent-primary)] transition-colors">
                {item.title}
              </h2>
            </button>

            <p className="text-[15px] sm:text-base lg:text-[17px] text-[var(--text-muted)] leading-[1.7]">
              {item.description}
            </p>

            {item.tags && item.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {item.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--bg-surface)] text-[var(--text-muted)] border border-[var(--border-color)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <button
              onClick={() => onSelectWriting(item.slug)}
              className="group pt-2 text-sm sm:text-[15px] font-medium text-[var(--accent-primary)] inline-flex items-center gap-1 cursor-pointer"
            >
              Read article
              <ArrowRight
                size={15}
                strokeWidth={2}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}