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
          <h2 className="max-w-3xl text-4xl font-semibold leading-[0.9] text-white sm:text-5xl lg:text-6xl">
            Screenshots & features
          </h2>
          <p className="mt-4 max-w-xl text-sm text-white/50 sm:text-base">
            Flip through real screenshots from each project — every image is from the actual live build.
          </p>
        </Reveal>

        {/* Tab switcher */}
        <div className="mt-10 flex flex-wrap gap-2">
          {TABS.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActive(i)}
              className={`rounded-full px-5 py-2.5 text-[11px] uppercase tracking-cinema transition-all duration-250 ${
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
            className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.42fr]"
          >
            {/* Main screenshot */}
            <div className="overflow-hidden rounded-[1.75rem] border border-white/[0.07] bg-[#0d1117]">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.02] px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <div className="ml-3 rounded-md border border-white/[0.07] bg-black/20 px-3 py-0.5 text-[10px] uppercase tracking-cinema text-white/30">
                  {project.title}
                </div>
              </div>
              <div className="relative aspect-[16/10]">
                <Image
                  src={project.images[0]}
                  alt={`${project.title} main screenshot`}
                  fill
                  className="object-contain object-center"
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Info panel */}
            <div className="flex flex-col justify-between gap-6 rounded-[1.75rem] border border-white/[0.07] bg-surface/50 p-6 backdrop-blur-sm lg:p-8">
              <div>
                <div className="text-[10px] uppercase tracking-cinema text-gold/60">{project.category}</div>
                <h3 className="mt-2 text-2xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{project.summary}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <span key={t} className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[10px] uppercase tracking-cinema text-white/45">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Thumbnail strip */}
              <div className="grid grid-cols-3 gap-2">
                {project.images.slice(0, 6).map((img, i) => (
                  <div key={img} className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/[0.07]">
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
