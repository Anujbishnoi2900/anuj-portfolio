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
      <div className="relative overflow-hidden rounded-[1.4rem] border border-white/[0.07] bg-[#0d1117]">
        {/* Browser chrome */}
        <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.02] px-4 py-2.5">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
          <div className="ml-3 rounded-md border border-white/[0.07] bg-black/25 px-3 py-0.5 text-[10px] uppercase tracking-cinema text-white/35">
            {title}
          </div>
        </div>
        <div className="relative aspect-[16/10]">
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
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
            </motion.div>
          </AnimatePresence>
          {/* Nav arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white/70 backdrop-blur-sm transition hover:bg-black/80 hover:text-white"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white/70 backdrop-blur-sm transition hover:bg-black/80 hover:text-white"
                aria-label="Next image"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.slice(0, 7).map((img, i) => (
            <button
              key={img}
              onClick={() => setIdx(i)}
              className={`relative aspect-[16/10] h-12 shrink-0 overflow-hidden rounded-lg border transition ${
                i === idx ? 'border-gold/50 shadow-[0_0_8px_rgba(212,175,55,0.25)]' : 'border-white/[0.07] hover:border-white/20'
              }`}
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

        <div className="mt-14 space-y-10">
          {siteConfig.projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.07}>
              <article className="group relative overflow-hidden rounded-[2rem] border border-white/[0.07] bg-surface/40 backdrop-blur-sm transition-all duration-500 hover:border-gold/15 hover:shadow-[0_0_60px_rgba(212,175,55,0.06),0_32px_80px_rgba(0,0,0,0.5)]">
                {/* Gradient accent top-left */}
                <div className={`pointer-events-none absolute -inset-px rounded-[2rem] bg-gradient-to-br ${project.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} style={{ WebkitMaskImage: 'linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude', padding: '1px' }} />

                <div className="grid gap-0 lg:grid-cols-2">
                  {/* Image side */}
                  <div className="border-b border-white/[0.07] p-6 lg:border-b-0 lg:border-r lg:p-8">
                    <ImageCarousel images={project.images} title={project.title} />
                  </div>

                  {/* Info side */}
                  <div className="flex flex-col justify-between p-6 lg:p-8 xl:p-10">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="text-[10px] uppercase tracking-cinema text-gold/60">
                            {project.category}
                          </div>
                          <h3 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
                            {project.title}
                          </h3>
                        </div>
                        <div className="shrink-0 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-1.5 text-[11px] text-white/40">
                          #{String(index + 1).padStart(2, '0')}
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-white/55 sm:text-base">
                        {project.summary}
                      </p>

                      <p className="mt-3 text-xs leading-relaxed text-white/35">
                        {project.meta}
                      </p>

                      {/* Impact metrics (Removalist project) */}
                      {'impact' in project && project.impact && (
                        <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {project.impact.map(({ value, label }) => (
                            <div key={label} className="rounded-xl border border-gold/15 bg-gold/[0.05] p-3 text-center">
                              <div className="text-lg font-semibold text-gold">{value}</div>
                              <div className="text-[10px] uppercase tracking-cinema text-white/35">{label}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Tech stack */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/[0.07] bg-white/[0.03] px-3 py-1 text-[11px] uppercase tracking-cinema text-white/50"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* CTA row */}
                    <div className="mt-8 flex flex-wrap gap-3 border-t border-white/[0.06] pt-6">
                      {project.links.live ? (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-amber-400 px-5 py-2.5 text-[11px] uppercase tracking-cinema text-[#0A0A0A] font-semibold shadow-gold transition-all duration-200 hover:shadow-gold-lg hover:scale-[1.03]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Demo
                        </a>
                      ) : (
                        <span
                          title="Live demo link coming soon"
                          className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.02] px-5 py-2.5 text-[11px] uppercase tracking-cinema text-white/25"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Demo — Coming Soon
                        </span>
                      )}

                      {project.links.github ? (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-[11px] uppercase tracking-cinema text-white/60 transition-all duration-200 hover:border-gold/30 hover:bg-gold/[0.07] hover:text-white"
                        >
                          <Github className="h-3.5 w-3.5" />
                          GitHub Repo
                        </a>
                      ) : (
                        <a
                          href={siteConfig.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Project repo is private — here's my GitHub profile instead"
                          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-[11px] uppercase tracking-cinema text-white/60 transition-all duration-200 hover:border-gold/30 hover:bg-gold/[0.07] hover:text-white"
                        >
                          <Github className="h-3.5 w-3.5" />
                          GitHub Profile
                        </a>
                      )}

                      {project.links.caseStudy ? (
                        <a
                          href={project.links.caseStudy}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-[11px] uppercase tracking-cinema text-white/60 transition-all duration-200 hover:border-gold/30 hover:bg-gold/[0.07] hover:text-white"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          Case Study
                        </a>
                      ) : (
                        <span
                          title="Written case study coming soon"
                          className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.02] px-5 py-2.5 text-[11px] uppercase tracking-cinema text-white/25"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          Case Study — Coming Soon
                        </span>
                      )}

                      {project.links.video ? (
                        <a
                          href={project.links.video}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-[11px] uppercase tracking-cinema text-white/60 transition-all duration-200 hover:border-gold/30 hover:bg-gold/[0.07] hover:text-white"
                        >
                          <PlayCircle className="h-3.5 w-3.5" />
                          Video Demo
                        </a>
                      ) : (
                        <span
                          title="Video walkthrough coming soon"
                          className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.02] px-5 py-2.5 text-[11px] uppercase tracking-cinema text-white/25"
                        >
                          <PlayCircle className="h-3.5 w-3.5" />
                          Video — Coming Soon
                        </span>
                      )}

                      <a
                        href={siteConfig.links.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/[0.06] px-5 py-2.5 text-[11px] uppercase tracking-cinema text-gold transition-all duration-200 hover:border-gold/45 hover:bg-gold/[0.12]"
                      >
                        Discuss This Project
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
