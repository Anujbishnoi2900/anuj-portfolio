'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ChevronLeft, ChevronRight, FileText, PlayCircle } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { siteConfig } from '@/lib/site';

function ImageCarousel({ images, title }: { images: readonly string[]; title: string }) {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i - 1 + images.length) % images.length);
  const next = () => setIdx((i) => (i + 1) % images.length);

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div className="relative overflow-hidden rounded-xl border border-white/[0.07] bg-[#0d1117] sm:rounded-[1.4rem]">
        {/* Browser chrome */}
        <div className="flex items-center gap-1.5 border-b border-white/[0.07] bg-white/[0.02] px-3 py-2 sm:gap-2 sm:px-4 sm:py-2.5">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
          <div className="ml-2 rounded-md border border-white/[0.07] bg-black/25 px-2 py-0.5 text-[9px] uppercase tracking-cinema text-white/35 sm:ml-3 sm:px-3 sm:text-[10px] truncate max-w-[120px] sm:max-w-none">
            {title}
          </div>
        </div>
        {/* 16/10 aspect — preserves image proportions */}
        <div className="relative w-full" style={{ paddingBottom: '62.5%' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={images[idx]}
                alt={`${title} screenshot ${idx + 1}`}
                fill
                className="object-contain object-center"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
            </motion.div>
          </AnimatePresence>
          {/* Nav arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-2 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-black/70 text-white/70 backdrop-blur-sm transition hover:bg-black/90 hover:text-white sm:h-8 sm:w-8 sm:left-3"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>
              <button
                onClick={next}
                className="absolute right-2 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-black/70 text-white/70 backdrop-blur-sm transition hover:bg-black/90 hover:text-white sm:h-8 sm:w-8 sm:right-3"
                aria-label="Next image"
              >
                <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-1.5 overflow-x-auto pb-1 sm:gap-2">
          {images.slice(0, 7).map((img, i) => (
            <button
              key={img}
              onClick={() => setIdx(i)}
              className={`relative shrink-0 overflow-hidden rounded-lg border transition ${
                i === idx
                  ? 'border-gold/50 shadow-[0_0_8px_rgba(212,175,55,0.25)]'
                  : 'border-white/[0.07] hover:border-white/20'
              }`}
              style={{ width: 52, aspectRatio: '16/10' }}
              aria-label={`View screenshot ${i + 1}`}
            >
              <Image src={img} alt={`thumb ${i + 1}`} fill className="object-cover" sizes="60px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Link button helper ── */
// ProjectLinks uses `null` to represent absent links (from `as const` siteConfig).
// href accepts `string | null | undefined` so TypeScript is happy with both the
// data model and optional prop usage. Internally null and undefined are unified
// via `resolvedHref` — the <a> tags only ever receive a real string.
function LinkBtn({
  href,
  icon: Icon,
  label,
  variant = 'ghost',
  disabled,
}: {
  href?: string | null;
  icon: React.ElementType;
  label: string;
  variant?: 'primary' | 'ghost';
  disabled?: boolean;
}) {
  // Normalise null → undefined so falsy checks are consistent.
  const resolvedHref: string | undefined = href ?? undefined;

  if (disabled || !resolvedHref) {
    return (
      <span
        title={`${label} — Coming Soon`}
        className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.02] px-4 py-2 text-[10px] uppercase tracking-cinema text-white/25 sm:px-5 sm:py-2.5 sm:text-[11px]"
      >
        <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
        <span className="hidden xs:inline">{label}</span>
        <span className="xs:hidden">{label.split(' ')[0]}</span>
      </span>
    );
  }
  if (variant === 'primary') {
    return (
      <a
        href={resolvedHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-amber-400 px-4 py-2 text-[10px] font-semibold uppercase tracking-cinema text-[#0A0A0A] shadow-gold transition-all duration-200 hover:scale-[1.03] hover:shadow-gold-lg sm:px-5 sm:py-2.5 sm:text-[11px]"
      >
        <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
        {label}
      </a>
    );
  }
  return (
    <a
      href={resolvedHref}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] uppercase tracking-cinema text-white/60 transition-all duration-200 hover:border-gold/30 hover:bg-gold/[0.07] hover:text-white sm:px-5 sm:py-2.5 sm:text-[11px]"
    >
      <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
      <span className="hidden xs:inline">{label}</span>
      <span className="xs:hidden">{label.split(' ')[0]}</span>
    </a>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="section-space overflow-hidden">
      <Container>
        <Reveal>
          <SectionHeading
            label="Selected Work"
            title="Production projects"
            description="Real projects shipped for real use — dashboards, APIs, and full platforms built with a focus on both reliability and visual quality."
          />
        </Reveal>

        <div className="mt-10 space-y-6 sm:mt-14 sm:space-y-10">
          {siteConfig.projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.07}>
              <article className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-surface/40 backdrop-blur-sm transition-all duration-500 hover:border-gold/15 hover:shadow-[0_0_60px_rgba(212,175,55,0.06),0_32px_80px_rgba(0,0,0,0.5)] sm:rounded-[2rem]">
                {/* Gradient accent */}
                <div
                  className={`pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br ${project.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:rounded-[2rem]`}
                  style={{
                    WebkitMaskImage: 'linear-gradient(#fff 0 0)',
                    WebkitMaskComposite: 'xor',
                    maskComposite: 'exclude',
                    padding: '1px',
                  }}
                />

                {/* ── Single column on mobile, two columns on lg ── */}
                <div className="flex flex-col lg:grid lg:grid-cols-2">

                  {/* Image side */}
                  <div className="border-b border-white/[0.07] p-4 sm:p-6 lg:border-b-0 lg:border-r lg:p-8">
                    <ImageCarousel images={project.images} title={project.title} />
                  </div>

                  {/* Info side */}
                  <div className="flex flex-col justify-between p-4 sm:p-6 lg:p-8 xl:p-10">
                    <div>
                      {/* Header row */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-[10px] uppercase tracking-cinema text-gold/60">
                            {project.category}
                          </div>
                          <h3 className="mt-1.5 text-2xl font-semibold leading-tight text-white sm:mt-2 sm:text-3xl lg:text-4xl">
                            {project.title}
                          </h3>
                        </div>
                        <div className="shrink-0 rounded-xl border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/40 sm:px-3 sm:py-1.5">
                          #{String(index + 1).padStart(2, '0')}
                        </div>
                      </div>

                      <p className="mt-3 text-[13px] leading-relaxed text-white/55 sm:mt-4 sm:text-sm lg:text-base">
                        {project.summary}
                      </p>

                      <p className="mt-2 text-[11px] leading-relaxed text-white/35 sm:mt-3 sm:text-xs">
                        {project.meta}
                      </p>

                      {/* Impact metrics */}
                      {'impact' in project && project.impact && (
                        <div className="mt-4 grid grid-cols-2 gap-2 min-[400px]:grid-cols-4 sm:mt-6">
                          {project.impact.map(({ value, label }: { value: string; label: string }) => (
                            <div
                              key={label}
                              className="rounded-xl border border-gold/15 bg-gold/[0.05] p-2.5 text-center sm:p-3"
                            >
                              <div className="text-base font-semibold text-gold sm:text-lg">{value}</div>
                              <div className="text-[9px] uppercase tracking-cinema text-white/35 sm:text-[10px]">
                                {label}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Tech stack */}
                      <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
                        {project.stack.map((tech: string) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[10px] uppercase tracking-cinema text-white/50 sm:px-3 sm:text-[11px]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* CTA row */}
                    <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5 sm:mt-8 sm:gap-3 sm:pt-6">
                      <LinkBtn
                        href={project.links.live}
                        icon={ExternalLink}
                        label="Live Demo"
                        variant={project.links.live ? 'primary' : 'ghost'}
                        disabled={!project.links.live}
                      />
                      <LinkBtn
                        href={project.links.github ?? siteConfig.links.github}
                        icon={Github}
                        label={project.links.github ? 'GitHub Repo' : 'GitHub Profile'}
                      />
                      <LinkBtn
                        href={project.links.caseStudy}
                        icon={FileText}
                        label="Case Study"
                        disabled={!project.links.caseStudy}
                      />
                      <LinkBtn
                        href={project.links.video}
                        icon={PlayCircle}
                        label="Video"
                        disabled={!project.links.video}
                      />
                      <a
                        href={siteConfig.links.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/[0.06] px-4 py-2 text-[10px] uppercase tracking-cinema text-gold transition-all duration-200 hover:border-gold/45 hover:bg-gold/[0.12] sm:px-5 sm:py-2.5 sm:text-[11px]"
                      >
                        Discuss
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
