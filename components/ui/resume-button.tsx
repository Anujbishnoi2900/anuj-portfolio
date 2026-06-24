'use client';

import { Download, Eye, FileClock } from 'lucide-react';
import { siteConfig } from '@/lib/site';

/**
 * Future-ready resume CTA.
 *
 * Right now `siteConfig.resumeUrl` is null, so this renders a disabled
 * "Resume Coming Soon" pill — never a broken link.
 *
 * To enable once a resume is ready:
 *   1. Add the PDF to /public, e.g. /public/resume-anuj-bishnoi.pdf
 *   2. Set `resumeUrl: '/resume-anuj-bishnoi.pdf'` in lib/site.ts
 * That's it — View Resume + Download Resume buttons appear automatically
 * everywhere this component is used, with no other code changes needed.
 */
export function ResumeButton({ className = '' }: { className?: string }) {
  const { resumeUrl } = siteConfig;

  if (!resumeUrl) {
    return (
      <span
        title="Resume will be added soon"
        className={`inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-5 py-2.5 text-[11px] uppercase tracking-cinema text-white/30 ${className}`}
      >
        <FileClock className="h-3.5 w-3.5" />
        Resume Coming Soon
      </span>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a
        href={resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-[11px] uppercase tracking-cinema text-white/70 transition-all duration-200 hover:border-gold/30 hover:bg-gold/[0.07] hover:text-white"
      >
        <Eye className="h-3.5 w-3.5" />
        View Resume
      </a>
      <a
        href={resumeUrl}
        download
        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-amber-400 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-cinema text-[#0A0A0A] shadow-gold transition-all duration-200 hover:shadow-gold-lg hover:scale-[1.03]"
      >
        <Download className="h-3.5 w-3.5" />
        Download Resume
      </a>
    </div>
  );
}
