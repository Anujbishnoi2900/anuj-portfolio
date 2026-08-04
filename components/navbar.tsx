'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '@/lib/site';
import { Container } from '@/components/ui/container';
import { ResumeButton } from '@/components/ui/resume-button';
import { cn } from '@/lib/utils';

const items = [
  { href: '#about',        label: 'About'    },
  { href: '#projects',     label: 'Projects' },
  { href: '#demo',         label: 'Demo'     },
  { href: '#services',     label: 'Services' },
  { href: '#how-i-work',   label: 'Process'  },
  { href: '#resume',       label: 'Resume'   },
  { href: '#contact-form', label: 'Contact'  },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]     = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollY } = useScroll();
  const py = useTransform(scrollY, [0, 60], [20, 10]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section tracking
  useEffect(() => {
    const ids = items.map((i) => i.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        style={{ paddingTop: py }}
        className="fixed inset-x-0 top-0 z-40 pb-0"
      >
        <Container>
          <div
            className={cn(
              'flex items-center justify-between rounded-2xl border px-4 py-3 backdrop-blur-xl transition-all duration-500 sm:px-6',
              scrolled
                ? 'border-white/[0.09] bg-[#0A0A0A]/85 shadow-[0_12px_40px_rgba(0,0,0,0.6),0_0_0_1px_rgba(212,175,55,0.06)]'
                : 'border-white/[0.06] bg-white/[0.03] shadow-[0_4px_24px_rgba(0,0,0,0.2)]'
            )}
          >
            {/* Logo */}
            <Link
              href="#home"
              className="flex items-center gap-3 text-sm font-semibold uppercase tracking-cinema text-white"
              aria-label="Anuj — home"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-gold to-amber-400 text-[11px] font-bold text-[#0A0A0A] shadow-gold">
                A
              </span>
              {siteConfig.name}
            </Link>

            {/* Desktop nav */}
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
              {items.map((item) => {
                const isActive = active === item.href.replace('#', '');
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'relative px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-all duration-200 rounded-xl',
                      isActive ? 'text-white' : 'text-white/45 hover:text-white/80'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-xl bg-gold/[0.1] border border-gold/20"
                        transition={{ type: 'spring', stiffness: 380, damping: 36 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* CTA + mobile toggle */}
            <div className="flex items-center gap-2">
              <span className="hidden lg:inline-flex">
                <ResumeButton />
              </span>
              <Link
                href="#contact-form"
                className="hidden rounded-full border border-gold/30 bg-gold/[0.08] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-cinema text-gold shadow-[0_0_16px_rgba(212,175,55,0.12)] transition-all duration-300 hover:border-gold/60 hover:bg-gold/[0.15] hover:shadow-[0_0_24px_rgba(212,175,55,0.25)] lg:inline-flex"
              >
                Let&apos;s Talk
              </Link>
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/70 transition hover:bg-white/[0.08] lg:hidden"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </Container>
      </motion.header>

      {/* Mobile drawer */}
      <motion.div
        initial={false}
        animate={{ opacity: mobileOpen ? 1 : 0, y: mobileOpen ? 0 : -10 }}
        transition={{ duration: 0.25 }}
        className={cn(
          'fixed inset-x-0 top-[4.5rem] z-30 mx-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0A0A0A]/95 px-4 py-4 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.6)] lg:hidden',
          mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
        )}
      >
        <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition hover:bg-gold/[0.08] hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-2 flex flex-col gap-2">
            <Link
              href="#resume"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl border border-gold/20 bg-gold/[0.06] px-5 py-3 text-center text-[12px] font-semibold uppercase tracking-cinema text-gold"
            >
              Resume / CV
            </Link>
            <Link
              href="#contact-form"
              onClick={() => setMobileOpen(false)}
              className="rounded-full bg-gradient-to-r from-gold to-amber-400 px-5 py-3 text-center text-[12px] font-semibold uppercase tracking-cinema text-[#0A0A0A]"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </nav>
      </motion.div>
    </>
  );
}
