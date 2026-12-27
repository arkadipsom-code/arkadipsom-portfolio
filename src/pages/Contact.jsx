import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('arkadipsom@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch('https://formspree.io/f/xeedpnbb', {
        method: 'POST',
        body: data,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setStatus('SUCCESS');
        form.reset();
      } else {
        setStatus('ERROR');
      }
    } catch {
      setStatus('ERROR');
    }
  };

  return (
    <div className="w-full space-y-12 sm:space-y-14">
      <div className="space-y-3 max-w-2xl">
        <div className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent-rust)]">
          Get in Touch
        </div>
        <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.04em] text-[var(--text-color)]">
          Contact
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
          For Summer 2027 internships, research chats or general notes. I usually reply within a day.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] gap-10 lg:gap-14 border-t border-[var(--border-color)] pt-12">
        {/* Left: Direct Info */}
        <div className="space-y-8">
          <div className="space-y-3">
            <div className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent-rust)]">
              Direct Email
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="mailto:arkadipsom@gmail.com"
                className="text-lg font-medium text-[var(--text-color)] hover:text-[var(--accent-primary)] underline underline-offset-4 decoration-[var(--border-hover)] transition-colors"
              >
                arkadipsom@gmail.com
              </a>
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-color)] hover:border-[var(--border-hover)] cursor-pointer"
                title="Copy email address"
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-[var(--accent-primary)]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} className="text-[var(--text-muted)]" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="space-y-2 pt-6 border-t border-[var(--border-color)]">
            <div className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent-rust)] pb-1">
              Elsewhere
            </div>
            <div className="flex flex-col divide-y divide-[var(--border-color)]">
              <a
                href="https://linkedin.com/in/arkadip-som"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 text-[15px] font-medium text-[var(--text-color)] hover:text-[var(--accent-primary)] inline-flex items-center justify-between transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </a>
              <a
                href="https://www.instagram.com/arkadipsom"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 text-[15px] font-medium text-[var(--text-color)] hover:text-[var(--accent-primary)] inline-flex items-center justify-between transition-colors"
              >
                <span>Instagram</span>
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </a>
              <a
                href="https://x.com/arkadip_som"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 text-[15px] font-medium text-[var(--text-color)] hover:text-[var(--accent-primary)] inline-flex items-center justify-between transition-colors"
              >
                <span>Twitter / X</span>
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Parchment Form Card */}
        {status === 'SUCCESS' ? (
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-8 sm:p-10 flex flex-col justify-center items-start gap-4 min-h-[300px]">
            <div className="h-10 w-10 rounded-full bg-[var(--accent-primary)] text-[#FDFFF1] flex items-center justify-center">
              <CheckCircle2 size={20} strokeWidth={1.75} />
            </div>

            <div className="space-y-1.5">
              <h2 className="text-2xl font-medium tracking-[-0.03em] text-[var(--text-color)]">
                Message received.
              </h2>
              <p className="text-[15px] text-[var(--text-muted)] leading-relaxed max-w-md">
                Thanks for reaching out. I will read it and get back to you soon.
              </p>
            </div>

            <button
              onClick={() => setStatus('')}
              className="mt-2 px-5 py-2 rounded-full border border-[var(--border-hover)] bg-[var(--bg-color)] text-sm font-medium text-[var(--text-color)] hover:bg-[var(--bg-surface-hover)] cursor-pointer"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:p-10 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[var(--text-color)]">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your Name"
                  className="w-full px-4 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-color)] placeholder-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)] text-[15px]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[var(--text-color)]">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="your@email.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-color)] placeholder-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)] text-[15px]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[var(--text-color)]">Message</label>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="Write your note here..."
                className="w-full px-4 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-color)] placeholder-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)] resize-none text-[15px]"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[#FDFFF1] font-medium text-[15px] transition-colors cursor-pointer w-fit"
              >
                Send Message
              </button>

              {status === 'ERROR' && (
                <p className="text-sm text-[var(--accent-rust)]">
                  Something went wrong. Please email directly.
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}