import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Link2, Check } from 'lucide-react';
import { writings } from '../data/writingsData';

export default function WritingDetail({ slug, onBack, onSelectWriting }) {
  const [copied, setCopied] = useState(false);

  const currentIndex = writings.findIndex((w) => w.slug === slug);
  const writing = writings[currentIndex];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!writing) {
    return (
      <div className="space-y-5 py-12 max-w-[680px] mx-auto">
        <h1 className="text-3xl font-medium tracking-tight text-[var(--text-color)]">
          Writing not found
        </h1>
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] cursor-pointer"
        >
          <ArrowLeft size={15} strokeWidth={1.75} />
          <span>Back to Writings</span>
        </button>
      </div>
    );
  }

  const prevWriting = currentIndex > 0 ? writings[currentIndex - 1] : null;
  const nextWriting =
    currentIndex < writings.length - 1 ? writings[currentIndex + 1] : null;

  return (
    <article className="w-full pb-10">
      {/* Top Back Link */}
      <div className="max-w-3xl mx-auto mb-10">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] cursor-pointer"
        >
          <ArrowLeft size={15} strokeWidth={1.75} />
          <span>All writings</span>
        </button>
      </div>

      {/* Centered McKinsey-Style Article Header */}
      <header className="max-w-3xl mx-auto text-center space-y-5 pb-10">
        {writing.tags && writing.tags.length > 0 && (
          <div className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--text-subtle)]">
            {writing.tags[0]}
          </div>
        )}

        <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.12] text-[var(--text-color)]">
          {writing.title}
        </h1>

        {writing.description && (
          <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-2xl mx-auto">
            {writing.description}
          </p>
        )}

        <div className="pt-4 border-t border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[var(--text-subtle)]">
          <div>
            {writing.date} · {writing.readTime}
          </div>

          <button
            onClick={handleCopyLink}
            className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-color)] cursor-pointer w-fit mx-auto sm:mx-0"
          >
            {copied ? (
              <>
                <Check size={14} />
                <span>Link copied</span>
              </>
            ) : (
              <>
                <Link2 size={14} />
                <span>Copy link</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Narrow Centered Reading Column */}
      <div className="max-w-[680px] mx-auto space-y-6 text-base sm:text-[17px] text-[var(--text-color)]/90 leading-[1.82]">
        {writing.content.map((block, index) => {
          if (block.type === 'paragraph') {
            return <p key={index}>{block.text}</p>;
          }
          if (block.type === 'heading') {
            return (
              <h2
                key={index}
                className="text-2xl sm:text-[26px] font-medium tracking-[-0.02em] leading-snug text-[var(--text-color)] pt-7"
              >
                {block.text}
              </h2>
            );
          }
          if (block.type === 'image') {
            return (
              <figure key={index} className="my-10 space-y-2.5 lg:-mx-12">
                <img
                  src={block.url}
                  alt={block.caption || 'Article image'}
                  className="w-full h-auto rounded-xl border border-[var(--border-color)]"
                />
                {block.caption && (
                  <figcaption className="text-sm text-center text-[var(--text-muted)] px-2">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
          }
          if (block.type === 'video') {
            return (
              <figure key={index} className="my-10 space-y-2.5 lg:-mx-12">
                <div className="w-full rounded-xl overflow-hidden border border-[var(--border-color)] bg-black/50">
                  <video
                    src={block.url}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full max-h-[480px] object-cover"
                  />
                </div>
                {block.caption && (
                  <figcaption className="text-sm text-center text-[var(--text-muted)] px-2">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
          }
          return null;
        })}

        {/* Tags Footer */}
        {writing.tags && writing.tags.length > 0 && (
          <div className="pt-8 flex flex-wrap gap-2">
            {writing.tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-xs px-3 py-1 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-muted)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Prev / Next Post Navigation */}
      {(prevWriting || nextWriting) && onSelectWriting && (
        <nav className="max-w-3xl mx-auto mt-16 pt-8 border-t border-[var(--border-color)] flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <div className="flex-1">
            {prevWriting && (
              <button
                onClick={() => onSelectWriting(prevWriting.slug)}
                className="text-left group space-y-1 cursor-pointer"
              >
                <div className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--text-subtle)] inline-flex items-center gap-1">
                  <ArrowLeft size={13} /> Previous
                </div>
                <div className="text-base font-medium text-[var(--text-color)] group-hover:opacity-80">
                  {prevWriting.title}
                </div>
              </button>
            )}
          </div>

          <div className="flex-1 sm:text-right">
            {nextWriting && (
              <button
                onClick={() => onSelectWriting(nextWriting.slug)}
                className="sm:text-right group space-y-1 cursor-pointer sm:ml-auto block"
              >
                <div className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--text-subtle)] inline-flex items-center gap-1">
                  Next <ArrowRight size={13} />
                </div>
                <div className="text-base font-medium text-[var(--text-color)] group-hover:opacity-80">
                  {nextWriting.title}
                </div>
              </button>
            )}
          </div>
        </nav>
      )}
    </article>
  );
}