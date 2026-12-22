import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { writings } from '../data/writingsData';

export default function Writings({ onSelectWriting }) {
  return (
    <div className="w-full space-y-12">
      <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[var(--text-color)]">
        Writings
      </h1>

      <div className="border-t border-[var(--border-color)] divide-y divide-[var(--border-color)]">
        {[...writings].reverse().map((item) => (
          <article key={item.slug} className="py-6 sm:py-7 space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
              <button
                onClick={() => onSelectWriting(item.slug)}
                className="text-left text-xl sm:text-[22px] font-medium tracking-tight text-[var(--text-color)] hover:opacity-80 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{item.title}</span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.75}
                  className="text-[var(--text-muted)] shrink-0"
                />
              </button>

              <span className="text-sm text-[var(--text-subtle)] shrink-0">
                {item.date} · {item.readTime}
              </span>
            </div>

            <div className="flex flex-wrap gap-x-2 text-sm text-[var(--text-subtle)]">
              {item.tags.map((tag, idx) => (
                <span key={idx}>
                  {tag}
                  {idx < item.tags.length - 1 ? ' ·' : ''}
                </span>
              ))}
            </div>

            <p className="text-[15px] sm:text-base text-[var(--text-muted)] leading-relaxed max-w-4xl pt-0.5">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}