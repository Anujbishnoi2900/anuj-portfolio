'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { siteConfig } from '@/lib/site';

const TABS = ['HRMS Pro', 'WhatsApp Broadcast', 'Removalist'];

export function DemoSection() {
  const [active, setActive] = useState(0);
  const project = siteConfig.projects[active];

  return (
    <section id="demo" className="section-space overflow-hidden">
      <Container>
        <Reveal>
          <div className="section-label">Project Showcase</div>
          <h2 className="max-w-3xl text-3xl font-semibold leading-[0.9] text-white sm:text-5xl lg:text-6xl">
            Screenshots &amp; features
          </h2>
          <p className="mt-4 max-w-xl text-sm text-white/50 sm:text-base">
            Flip through real screenshots from each project — every image is from the actual live build.
          </p>
        </Reveal>

        {/* Tab switcher */}
        <div className="mt-8 flex flex-wrap gap-2 sm:mt-10">
          {TABS.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActive(i)}
              className={`rounded-full px-4 py-2 text-[10px] uppercase tracking-cinema transition-all duration-250 sm:px-5 sm:py-2.5 sm:text-[11px] ${
                active === i
                  ? 'bg-gradient-to-r from-gold to-amber-400 text-[#0A0A0A] font-semibold shadow-gold'
                  : 'border border-white/[0.09] bg-white/[0.03] text-white/50 hover:border-gold/25 hover:text-white/80'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="mt-6 flex flex-col gap-4 sm:mt-8 lg:grid lg:grid-cols-[1fr_0.42fr] lg:gap-6"
          >
            {/* Main screenshot */}
            <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0d1117] sm:rounded-[1.75rem]">
              {/* Browser chrome */}
              <div className="flex items-center gap-1.5 border-b border-white/[0.07] bg-white/[0.02] px-3 py-2 sm:gap-2 sm:px-4 sm:py-3">
                <span className="h-2 w-2 rounded-full bg-[#ff5f57] sm:h-2.5 sm:w-2.5" />
                <span className="h-2 w-2 rounded-full bg-[#febc2e] sm:h-2.5 sm:w-2.5" />
                <span className="h-2 w-2 rounded-full bg-[#28c840] sm:h-2.5 sm:w-2.5" />
                <div className="ml-2 truncate rounded-md border border-white/[0.07] bg-black/20 px-2 py-0.5 text-[9px] uppercase tracking-cinema text-white/30 sm:ml-3 sm:px-3 sm:text-[10px] max-w-[120px] sm:max-w-none">
                  {project.title}
                </div>
              </div>
              {/* Use padding-bottom trick for true responsive aspect ratio */}
              <div className="relative w-full" style={{ paddingBottom: '62.5%' }}>
                <Image
                  src={project.images[0]}
                  alt={`${project.title} main screenshot`}
                  fill
                  className="object-contain object-center"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 65vw"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Info panel */}
            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/[0.07] bg-surface/50 p-5 backdrop-blur-sm sm:gap-6 sm:rounded-[1.75rem] sm:p-6 lg:p-8">
              <div>
                <div className="text-[10px] uppercase tracking-cinema text-gold/60">{project.category}</div>
                <h3 className="mt-1.5 text-xl font-semibold text-white sm:mt-2 sm:text-2xl">{project.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-white/55 sm:mt-3 sm:text-sm">{project.summary}</p>

                <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
                  {project.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2 py-1 text-[9px] uppercase tracking-cinema text-white/45 sm:px-2.5 sm:text-[10px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Thumbnail strip */}
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                {project.images.slice(0, 6).map((img, i) => (
                  <div
                    key={img}
                    className="relative overflow-hidden rounded-lg border border-white/[0.07]"
                    style={{ paddingBottom: '62.5%' }}
                  >
                    <Image src={img} alt={`thumb ${i + 1}`} fill className="object-cover" sizes="80px" />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
