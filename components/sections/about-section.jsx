'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { ResumeButton } from '@/components/ui/resume-button';
import { siteConfig } from '@/lib/site';

const STATS = [
  { value: '3+',   label: 'Projects Shipped'  },
  { value: '10+',  label: 'Technologies'       },
  { value: '2yr',  label: 'Full Stack XP'      },
  { value: '100%', label: 'Responsive Design'  },
];

function StatCard({ value, label }) {
  const ref   = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-gold/15 bg-gold/[0.05] p-4 transition-all duration-300 hover:border-gold/30 hover:bg-gold/[0.09]"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="bg-gradient-to-r from-gold to-amber-400 bg-clip-text text-2xl font-semibold text-transparent sm:text-3xl"
      >
        {value}
      </motion.div>
      <div className="mt-1 text-[10px] uppercase tracking-cinema text-white/40">{label}</div>
    </div>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="section-space">
      <Container>
        <div className="gradient-border overflow-hidden rounded-[2rem] border border-white/[0.07] bg-surface/50 backdrop-blur-sm">
          <div className="grid gap-0 lg:grid-cols-[0.68fr_1.32fr]">

            {/* ── Photo column ── */}
            <Reveal>
              <div className="relative h-full min-h-[420px] overflow-hidden rounded-t-[2rem] lg:rounded-l-[2rem] lg:rounded-tr-none">
                <Image
                  src="/images/anuj-photo.png"
                  alt="Anuj Bishnoi — Full Stack Developer"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  loading="lazy"
                />
                {/* Subtle right-side fade so it blends into content */}
                <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-surface/60 to-transparent" />
                {/* Bottom fade */}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-surface/70 to-transparent lg:hidden" />
                {/* Gold shimmer bottom line */}
                <div className="absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-transparent via-gold/35 to-transparent lg:hidden" />
              </div>
            </Reveal>

            {/* ── Content column ── */}
            <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:p-10">
              <Reveal>
                <div>
                  <div className="section-label">About Me</div>
                  <h2 className="text-4xl font-semibold leading-[0.92] text-white sm:text-5xl lg:text-6xl">
                    {siteConfig.name} Bishnoi
                  </h2>

                  {/* Role tags */}
                  <div className="mt-4 flex flex-wrap gap-2 text-[11px] uppercase tracking-cinema text-white/40">
                    <span className="rounded-full border border-white/[0.07] px-3 py-1">{siteConfig.role}</span>
                    <span className="rounded-full border border-white/[0.07] px-3 py-1">{siteConfig.qualification}</span>
                    <span className="rounded-full border border-white/[0.07] px-3 py-1">{siteConfig.experience}</span>
                  </div>

                  <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
                    I build production-ready full stack applications — admin dashboards, HRMS
                    platforms, broadcast systems, REST APIs, and business tools. I care about
                    both the quality of the code and the look of the product.
                  </p>

                  {/* Animated stats */}
                  <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {STATS.map((s) => (
                      <StatCard key={s.label} {...s} />
                    ))}
                  </div>

                  {/* Available status — NO email shown here */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center gap-2.5 rounded-full border border-green-500/20 bg-green-500/[0.06] px-5 py-2.5 text-[11px] uppercase tracking-cinema text-green-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-green-400 glow-pulse" />
                      Available for work
                    </div>
                    <ResumeButton />
                  </div>
                </div>
              </Reveal>

              {/* Work experience — from resume */}
              <Reveal delay={0.06}>
                <div className="space-y-3">
                  <div className="section-label">Experience</div>
                  {siteConfig.experienceHistory.map((job) => (
                    <div
                      key={job.company}
                      className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-gold/[0.08] text-gold">
                            <Briefcase className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-white">{job.role}</div>
                            <div className="text-[12px] text-white/50">
                              {job.company} · {job.location}
                            </div>
                          </div>
                        </div>
                        <div className="rounded-full border border-white/[0.07] px-3 py-1 text-[10px] uppercase tracking-cinema text-white/40">
                          {job.period}
                        </div>
                      </div>
                      <ul className="mt-4 space-y-1.5 pl-1">
                        {job.points.map((point) => (
                          <li key={point} className="flex gap-2 text-[13px] leading-relaxed text-white/55">
                            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-gold/60" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* Stack chips */}
              <Reveal delay={0.1}>
                <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-4">
                  {siteConfig.stack.map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 text-[12px] font-medium text-white/70 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/25 hover:bg-gold/[0.07] hover:text-white"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
}
