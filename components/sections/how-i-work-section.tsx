'use client';

import { Search, Layers, LayoutDashboard, ShieldCheck, type LucideIcon } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { siteConfig } from '@/lib/site';

const ICONS: Record<string, LucideIcon> = {
  Search,
  Layers,
  LayoutDashboard,
  ShieldCheck,
};

export function HowIWorkSection() {
  return (
    <section id="how-i-work" className="section-space overflow-hidden">
      <Container>
        <Reveal>
          <SectionHeading
            label="Development Philosophy"
            title="How I work"
            description="Instead of recycled client quotes, here's a direct look at how projects actually get approached and built."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {siteConfig.workProcess.map((item, i) => {
            const Icon = ICONS[item.icon] ?? Search;
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.07] bg-surface/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-gold/20 hover:shadow-[0_0_30px_rgba(212,175,55,0.07)] sm:p-7">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-gold/[0.08] text-gold transition-colors duration-300 group-hover:bg-gold/[0.15]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white sm:text-lg">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/55">{item.description}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
