import React from 'react';
import { ArrowLeft } from 'lucide-react';

export default function Privacy({ onBack }) {
  const updatedMonthYear = new Date().toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="w-full max-w-3xl space-y-12">
      <button
        onClick={onBack}
        className="group text-sm font-medium text-[var(--text-muted)] hover:text-[var(--accent-primary)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
      >
        <ArrowLeft
          size={15}
          strokeWidth={2}
          className="group-hover:-translate-x-0.5 transition-transform"
        />
        Back to Home
      </button>

      <div className="space-y-3 border-b border-[var(--border-color)] pb-9">
        <div className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent-rust)]">
          Updated {updatedMonthYear}
        </div>
        <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.04em] text-[var(--text-color)]">
          Privacy Policy
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
          A plain summary of how this site handles your information.
        </p>
      </div>

      <div className="space-y-9 text-[15px] sm:text-base text-[var(--text-muted)] leading-[1.75]">
        <section className="space-y-2.5">
          <h2 className="text-xl sm:text-2xl font-medium tracking-[-0.03em] text-[var(--text-color)]">
            What this site collects
          </h2>
          <p>
            You can browse every page without creating an account or sharing personal details. I do not run advertising trackers or sell visitor data.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl sm:text-2xl font-medium tracking-[-0.03em] text-[var(--text-color)]">
            Contact form submissions
          </h2>
          <p>
            If you send a note through the Contact page, your name, email address and message go through Formspree so they can reach my inbox. I only use those details to reply to you.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl sm:text-2xl font-medium tracking-[-0.03em] text-[var(--text-color)]">
            External links
          </h2>
          <p>
            Pages on this site link to external services like GitHub, LinkedIn, Instagram and hosted project demos. Those sites follow their own privacy policies.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl sm:text-2xl font-medium tracking-[-0.03em] text-[var(--text-color)]">
            Questions
          </h2>
          <p>
            If you want a message deleted or have any question about this page, email{' '}
            <a
              href="mailto:arkadipsom@gmail.com"
              className="text-[var(--accent-primary)] underline underline-offset-4 hover:opacity-80"
            >
              arkadipsom@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}