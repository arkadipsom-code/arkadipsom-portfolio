import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { writings } from '../data/writingsData';

export default function WritingDetail({ slug, onBack }) {
  const writing = writings.find((w) => w.slug === slug);

  if (!writing) {
    return (
      <div className="space-y-5 py-12">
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

  return (
    <article className="space-y-9 pb-8 max-w-3xl">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] cursor-pointer"
      >
        <ArrowLeft size={15} strokeWidth={1.75} />
        <span>Back to writings</span>
      </button>

      <header className="space-y-4 pb-6 border-b border-[var(--border-color)]">
        <h1 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] leading-snug text-[var(--text-color)]">
          {writing.title}
        </h1>

        <div className="text-sm text-[var(--text-subtle)]">
          {writing.date} · {writing.readTime}
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {writing.tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-xs px-3 py-1 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-muted)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="space-y-6 text-base sm:text-[17px] text-[var(--text-color)]/90 leading-[1.8]">
        {writing.content.map((block, index) => {
          if (block.type === 'paragraph') {
            return <p key={index}>{block.text}</p>;
          }
          if (block.type === 'heading') {
            return (
              <h2
                key={index}
                className="text-2xl font-medium tracking-tight text-[var(--text-color)] pt-4"
              >
                {block.text}
              </h2>
            );
          }
          if (block.type === 'image') {
            return (
              <figure key={index} className="my-8 space-y-2.5">
                <img
                  src={block.url}
                  alt={block.caption || 'Article image'}
                  className="w-full h-auto rounded-xl border border-[var(--border-color)]"
                />
                {block.caption && (
                  <figcaption className="text-sm text-center text-[var(--text-muted)]">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
          }
          if (block.type === 'video') {
            return (
              <figure key={index} className="my-8 space-y-2.5">
                <div className="w-full rounded-xl overflow-hidden border border-[var(--border-color)] bg-black/50">
                  <video
                    src={block.url}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full max-h-[460px] object-cover"
                  />
                </div>
                {block.caption && (
                  <figcaption className="text-sm text-center text-[var(--text-muted)]">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
          }
          return null;
        })}
      </div>
    </article>
  );
}