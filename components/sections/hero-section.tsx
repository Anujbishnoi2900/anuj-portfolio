'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, Mail, Github, ChevronDown } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { MagneticButton } from '@/components/ui/magnetic-button';
import { siteConfig } from '@/lib/site';
import Link from 'next/link';

function CharReveal({ word, delay = 0 }: { word: string; delay?: number }) {
  return (
    <span className="inline-flex overflow-hidden">
      {word.split('').map((ch, i) => (
        <motion.span
          key={i}
          initial={{ y: '110%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ delay: delay + i * 0.04, duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block"
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </span>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const gx = useSpring(mx, { stiffness: 55, damping: 22 });
  const gy = useSpring(my, { stiffness: 55, damping: 22 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      mx.set(e.clientX - r.left);
      my.set(e.clientY - r.top);
    };
    el.addEventListener('mousemove', onMove, { passive: true });
    return () => el.removeEventListener('mousemove', onMove);
  }, [mx, my]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden pt-20 sm:pt-24 lg:pt-28"
    >
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[size:110px_110px] bg-grid opacity-[0.03] pointer-events-none" />

      {/* Mouse glow — desktop only */}
      <motion.div
        style={{ left: gx, top: gy }}
        className="pointer-events-none absolute hidden h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.055] blur-[150px] lg:block"
      />

      {/* Static orbs */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-[500px] w-[500px] rounded-full bg-gold/[0.04] blur-[160px] animate-float-slow lg:h-[700px] lg:w-[700px]" />
      <div className="pointer-events-none absolute top-40 -right-24 h-[300px] w-[300px] rounded-full bg-amber-400/[0.04] blur-[120px] animate-float-mid lg:h-[400px] lg:w-[400px]" />

      <Container className="relative">

        {/* ── MOBILE LAYOUT: stacked, text first, compact photo second ── */}
        <div className="flex flex-col lg:hidden">

          {/* Text block — mobile */}
          <div className="flex flex-col pt-4 pb-6">

            {/* Available pill */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-green-500/25 bg-green-500/[0.07] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-cinema text-green-400"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-green-400 glow-pulse" />
              Available for work
            </motion.div>

            {/* Role label */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.5 }}
              className="section-label mb-3"
            >
              {siteConfig.role} / Portfolio {new Date().getFullYear()}
            </motion.div>

            {/* Headline — mobile optimised size */}
            <h1 className="text-[2.1rem] font-semibold leading-[0.88] text-white xs:text-[2.6rem] sm:text-[3.6rem]">
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.65 }}
                className="block"
              >
                {siteConfig.name}
              </motion.span>
              <span className="block gold-outline-title">
                <CharReveal word="FULL STACK" delay={0.48} />
              </span>
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.95, duration: 0.65 }}
                className="block"
              >
                Developer
              </motion.span>
            </h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.6 }}
              className="mt-4 text-[13px] leading-relaxed text-white/52 sm:text-sm"
            >
              I build scalable web applications — admin dashboards, HRMS platforms, REST APIs, and business systems.
            </motion.p>

            {/* Stack chips */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.15, duration: 0.5 }}
              className="mt-4 flex flex-wrap gap-1.5"
            >
              {['React.js', 'Node.js', 'Express.js', 'MySQL', 'Docker'].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/[0.09] bg-white/[0.04] px-3 py-1 text-[10px] text-white/55"
                >
                  {t}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.6 }}
              className="mt-5 flex flex-wrap items-center gap-2.5"
            >
              <MagneticButton href="#projects">View Projects</MagneticButton>
              <MagneticButton href={siteConfig.links.whatsapp} variant="secondary" external>
                Hire Me <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
              </MagneticButton>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.45, duration: 0.5 }}
              className="mt-4 flex flex-wrap gap-2"
            >
              <Link
                href={siteConfig.links.github}
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-[10px] uppercase tracking-cinema text-white/40 transition-all hover:border-gold/30 hover:bg-gold/[0.06] hover:text-white/85"
              >
                <Github className="h-3 w-3" /> GitHub
              </Link>
              <Link
                href={siteConfig.links.email}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-[10px] uppercase tracking-cinema text-white/40 transition-all hover:border-gold/30 hover:bg-gold/[0.06] hover:text-white/85"
              >
                <Mail className="h-3 w-3 shrink-0" />
                <span className="max-w-[160px] truncate xs:max-w-[200px]">{siteConfig.email}</span>
              </Link>
            </motion.div>
          </div>

          {/* Photo — compact, landscape-ish on mobile */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-[280px] xs:max-w-[320px] sm:max-w-[400px] pb-8"
          >
            {/* Ambient glow */}
            <div className="pointer-events-none absolute inset-0 rounded-full bg-gold/[0.06] blur-[60px]" />

            <div className="relative z-10 overflow-hidden rounded-[2rem] border border-white/[0.09] shadow-[0_24px_60px_rgba(0,0,0,0.6),0_0_0_1px_rgba(212,175,55,0.07)]">
              <div className="h-[2px] bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
              {/* Use aspect-[4/5] instead of 3/4 — less tall on mobile */}
              <div className="relative aspect-[4/5] bg-[#090909]">
                <Image
                  src="/images/anuj-p2.png"
                  alt="Anuj Bishnoi — Full Stack Developer"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 320px, 400px"
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#090909]/90 to-transparent" />
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3, duration: 0.6 }}
                  className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-green-500/25 bg-black/55 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-cinema text-green-400 backdrop-blur-md"
                >
                  <span className="h-1 w-1 rounded-full bg-green-400 glow-pulse" />
                  Available
                </motion.div>
              </div>
            </div>

            {/* Info bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.45, duration: 0.6 }}
              className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-surface/60 px-4 py-3 backdrop-blur-sm"
            >
              <div>
                <div className="text-[12px] font-semibold text-white">Anuj Bishnoi</div>
                <div className="text-[9px] uppercase tracking-cinema text-white/40">Full Stack Dev · India</div>
              </div>
              <div className="text-[10px] leading-snug text-white/50 text-right">
                Open to freelance<br />& full-time
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* ── DESKTOP LAYOUT: side by side (lg+) ── */}
        <div className="hidden w-full min-h-[calc(100vh-5rem)] items-center gap-10 lg:grid lg:grid-cols-[1.15fr_0.85fr] xl:gap-14">

          {/* LEFT: Text */}
          <div className="flex flex-col justify-center">

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-green-500/25 bg-green-500/[0.07] px-4 py-2 text-[10px] font-semibold uppercase tracking-cinema text-green-400"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-green-400 glow-pulse" />
              Available for work
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="section-label mb-3"
            >
              {siteConfig.role} / Portfolio {new Date().getFullYear()}
            </motion.div>

            <h1 className="text-[6rem] font-semibold leading-[0.86] text-white xl:text-[6.8rem]">
              <motion.span
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.7 }}
                className="block"
              >
                {siteConfig.name}
              </motion.span>
              <span className="block gold-outline-title">
                <CharReveal word="FULL STACK" delay={0.52} />
              </span>
              <motion.span
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.02, duration: 0.7 }}
                className="block"
              >
                Developer
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.12, duration: 0.65 }}
              className="mt-6 max-w-lg text-base leading-relaxed text-white/52"
            >
              I build scalable, modern, and high-performance web applications —
              admin dashboards, HRMS platforms, REST APIs, and business systems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.22, duration: 0.6 }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {['React.js', 'Node.js', 'Express.js', 'MySQL', 'Docker', 'WebSocket'].map((t, i) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.28 + i * 0.06, duration: 0.4 }}
                  className="flex items-center gap-1.5 rounded-full border border-white/[0.09] bg-white/[0.04] px-3.5 py-1.5 text-[11px] text-white/55"
                >
                  {t}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.65 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <MagneticButton href="#projects">View Projects</MagneticButton>
              <MagneticButton href={siteConfig.links.whatsapp} variant="secondary" external>
                Hire Me <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.65, duration: 0.6 }}
              className="mt-6 flex flex-wrap gap-2"
            >
              <Link
                href={siteConfig.links.github}
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-[11px] uppercase tracking-cinema text-white/40 transition-all hover:border-gold/30 hover:bg-gold/[0.06] hover:text-white/85"
              >
                <Github className="h-3.5 w-3.5" /> GitHub
              </Link>
              <Link
                href={siteConfig.links.email}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-[11px] uppercase tracking-cinema text-white/40 transition-all hover:border-gold/30 hover:bg-gold/[0.06] hover:text-white/85"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{siteConfig.email}</span>
              </Link>
            </motion.div>
          </div>

          {/* RIGHT: Photo */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-end"
          >
            <div className="gold-ring pointer-events-none absolute h-[480px] w-[480px] opacity-20" />
            <div className="pointer-events-none absolute inset-0 rounded-full bg-gold/[0.06] blur-[80px]" />

            <div className="relative z-10 w-full max-w-[400px]">
              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/[0.09] shadow-[0_40px_100px_rgba(0,0,0,0.65),0_0_0_1px_rgba(212,175,55,0.07)]">
                <div className="h-[2px] bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
                <div className="relative aspect-[3/4] bg-[#090909]">
                  <Image
                    src="/images/anuj-p2.png"
                    alt="Anuj Bishnoi — Full Stack Developer"
                    fill
                    className="object-cover object-top"
                    sizes="40vw"
                    priority
                  />
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#090909]/90 to-transparent" />
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-full border border-green-500/25 bg-black/55 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-cinema text-green-400 backdrop-blur-md"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-green-400 glow-pulse" />
                    Available
                  </motion.div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.55, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 flex flex-col gap-2 rounded-2xl border border-white/[0.07] bg-surface/60 px-5 py-3.5 backdrop-blur-sm xs:flex-row xs:items-center xs:justify-between xs:gap-4"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white">Anuj Bishnoi</div>
                  <div className="text-[10px] uppercase tracking-cinema text-white/40">Full Stack Developer · India</div>
                </div>
                <div className="min-w-0 text-[11px] leading-snug text-white/55 xs:text-right">
                  Open to freelance &amp; full-time roles
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.0, duration: 0.8 }}
          className="flex flex-col items-center gap-2 pb-4 pt-2 text-white/25 lg:pb-6"
        >
          <span className="text-[10px] uppercase tracking-cinema">Scroll to explore</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}>
            <ChevronDown className="h-4 w-4" />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
