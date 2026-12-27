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
    } catch (err) {
      setStatus('ERROR');
    }
  };

  return (
    <div className="w-full space-y-10 sm:space-y-12">
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.02em] leading-[1.06] text-[var(--text-color)]">
        Contact
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16 border-t border-[var(--border-color)] pt-10">
        {/* Left: Direct Info */}
        <div className="space-y-8">
          <div className="space-y-3">
            <div className="text-sm text-[var(--text-subtle)]">Email</div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="mailto:arkadipsom@gmail.com"
                className="text-base sm:text-lg font-medium text-[var(--text-color)] underline underline-offset-4 decoration-[var(--border-hover)] hover:decoration-[var(--text-color)]"
              >
                arkadipsom@gmail.com
              </a>
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-color)] hover:border-[var(--border-hover)] cursor-pointer"
                title="Copy email address"
              >
                {copied ? (
                  <>
                    <Check size={13} />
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

          <div className="space-y-2 pt-3 border-t border-[var(--border-color)]">
            <div className="text-sm text-[var(--text-subtle)] pb-1">Socials</div>
            <div className="flex flex-col divide-y divide-[var(--border-color)]">
              <a
                href="https://linkedin.com/in/arkadip-som"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 text-base text-[var(--text-muted)] hover:text-[var(--text-color)] inline-flex items-center justify-between"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </a>
              <a
                href="https://www.instagram.com/arkadipsom"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 text-base text-[var(--text-muted)] hover:text-[var(--text-color)] inline-flex items-center justify-between"
              >
                <span>Instagram</span>
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </a>
              <a
                href="https://x.com/arkadip_som"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 text-base text-[var(--text-muted)] hover:text-[var(--text-color)] inline-flex items-center justify-between"
              >
                <span>Twitter / X</span>
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Formspree Panel or Confirmation View */}
        {status === 'SUCCESS' ? (
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-8 sm:p-10 flex flex-col justify-center items-start gap-4 min-h-[300px]">
            <div className="h-10 w-10 rounded-full border border-[var(--border-hover)] bg-[var(--bg-color)] flex items-center justify-center text-[var(--text-color)]">
              <CheckCircle2 size={20} strokeWidth={1.75} />
            </div>

            <div className="space-y-1.5">
              <h2 className="font-geist-serif text-2xl sm:text-3xl font-normal tracking-tight text-[var(--text-color)]">
                Message received.
              </h2>
              <p className="text-[15px] text-[var(--text-muted)] leading-relaxed max-w-md">
                Thanks for reaching out. I’ll read it and get back to you soon.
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
                <label className="text-sm text-[var(--text-muted)]">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your Name"
                  className="w-full px-4 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-color)] placeholder-[var(--text-subtle)] focus:outline-none focus:border-[var(--border-hover)] text-[15px]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-[var(--text-muted)]">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="your@email.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-color)] placeholder-[var(--text-subtle)] focus:outline-none focus:border-[var(--border-hover)] text-[15px]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-[var(--text-muted)]">Message</label>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="Write your note here..."
                className="w-full px-4 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-color)] placeholder-[var(--text-subtle)] focus:outline-none focus:border-[var(--border-hover)] resize-none text-[15px]"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[var(--text-color)] text-[#111110] font-medium text-[15px] hover:opacity-90 cursor-pointer w-fit"
              >
                Send Message
              </button>

              {status === 'ERROR' && (
                <p className="text-sm text-[var(--text-muted)]">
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