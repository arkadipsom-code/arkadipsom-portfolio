import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Link2,
  Check,
  Mail,
  Share2,
  MessageCircle,
} from 'lucide-react';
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

  const handleNativeShare = async () => {
    const shareData = {
      title: writing.title,
      text: writing.description || writing.title,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // User cancelled share sheet
      }
    } else {
      handleCopyLink();
    }
  };

  if (!writing) {
    return (
      <div className="space-y-5 py-12 max-w-4xl mx-auto">
        <h1 className="font-geist-serif text-3xl font-normal tracking-tight text-[var(--text-color)]">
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

  const pageUrl = encodeURIComponent(window.location.href);
  const shareText = encodeURIComponent(writing.title);

  const prevWriting = currentIndex > 0 ? writings[currentIndex - 1] : null;
  const nextWriting =
    currentIndex < writings.length - 1 ? writings[currentIndex + 1] : null;

  return (
    <article className="w-full max-w-4xl mx-auto pb-10">
      <div className="mb-10">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] cursor-pointer"
        >
          <ArrowLeft size={15} strokeWidth={1.75} />
          <span>All writings</span>
        </button>
      </div>

      {/* Centered Editorial Header */}
      <header className="text-center space-y-5 pb-10">
        {writing.tags && writing.tags.length > 0 && (
          <div className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--text-subtle)]">
            {writing.tags[0]}
          </div>
        )}

        <h1 className="font-geist-serif text-3xl sm:text-5xl font-normal tracking-[-0.02em] leading-[1.1] text-[var(--text-color)]">
          {writing.title}
        </h1>

        {writing.description && (
          <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-3xl mx-auto">
            {writing.description}
          </p>
        )}

        {/* McKinsey-Style Date & Share Bar */}
        <div className="pt-5 border-t border-[var(--border-color)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-[var(--text-subtle)]">
          <div>
            {writing.date} · {writing.readTime}
          </div>

          <div className="flex items-center justify-center sm:justify-end gap-2.5">
            <span className="text-xs text-[var(--text-muted)] mr-1">Share</span>

            {/* LinkedIn */}
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on LinkedIn"
              title="Share on LinkedIn"
              className="h-8 w-8 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-color)] hover:border-[var(--border-hover)] inline-flex items-center justify-center text-[11px] font-semibold"
            >
              in
            </a>

            {/* X / Twitter */}
            <a
              href={`https://twitter.com/intent/tweet?url=${pageUrl}&text=${shareText}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on X"
              title="Share on X"
              className="h-8 w-8 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-color)] hover:border-[var(--border-hover)] inline-flex items-center justify-center text-xs font-medium"
            >
              𝕏
            </a>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/?text=${shareText}%20${pageUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on WhatsApp"
              title="Share on WhatsApp"
              className="h-8 w-8 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-color)] hover:border-[var(--border-hover)] inline-flex items-center justify-center"
            >
              <MessageCircle size={14} strokeWidth={1.75} />
            </a>

            {/* Email */}
            <a
              href={`mailto:?subject=${shareText}&body=${shareText}%0A%0A${pageUrl}`}
              aria-label="Share via Email"
              title="Share via Email"
              className="h-8 w-8 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-color)] hover:border-[var(--border-hover)] inline-flex items-center justify-center"
            >
              <Mail size={14} strokeWidth={1.75} />
            </a>

            {/* Native Device Share (Instagram, Messages, etc.) */}
            <button
              onClick={handleNativeShare}
              aria-label="More share options"
              title="Share to Instagram or other apps"
              className="h-8 w-8 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-color)] hover:border-[var(--border-hover)] inline-flex items-center justify-center cursor-pointer"
            >
              <Share2 size={14} strokeWidth={1.75} />
            </button>

            <span className="h-5 w-px bg-[var(--border-color)] mx-0.5" />

            {/* Copy Link */}
            <button
              onClick={handleCopyLink}
              aria-label="Copy link"
              title={copied ? 'Copied!' : 'Copy link'}
              className="h-8 w-8 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-color)] hover:border-[var(--border-hover)] inline-flex items-center justify-center cursor-pointer"
            >
              {copied ? (
                <Check size={14} strokeWidth={1.75} />
              ) : (
                <Link2 size={14} strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Flush max-w-4xl Reading Column */}
      <div className="space-y-6 text-base sm:text-[17px] text-[var(--text-color)]/90 leading-[1.82]">
        {writing.content.map((block, index) => {
          if (block.type === 'paragraph') {
            return <p key={index}>{block.text}</p>;
          }
          if (block.type === 'heading') {
            return (
              <h2
                key={index}
                className="font-geist-serif text-2xl sm:text-3xl font-normal tracking-[-0.015em] leading-snug text-[var(--text-color)] pt-7"
              >
                {block.text}
              </h2>
            );
          }
          if (block.type === 'image') {
            return (
              <figure key={index} className="my-10 space-y-2.5">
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
              <figure key={index} className="my-10 space-y-2.5">
                <div className="w-full rounded-xl overflow-hidden border border-[var(--border-color)] bg-black/50">
                  <video
                    src={block.url}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full max-h-[520px] object-cover"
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

      {/* Bottom Prev / Next Navigation */}
      {(prevWriting || nextWriting) && onSelectWriting && (
        <nav className="mt-16 pt-8 border-t border-[var(--border-color)] flex flex-col sm:flex-row sm:items-start justify-between gap-6">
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