'use client';

import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { Reveal } from '@/components/ui/reveal';
import { siteConfig } from '@/lib/site';

export function ServicesSection() {
  return (
    <section id="services" className="section-space overflow-hidden">
      <Container>
        <Reveal>
          <SectionHeading
            label="What I Build"
            title="From premium UI to reliable backend"
            description="The goal is simple: build apps that look strong on the surface and stay solid underneath."
          />
        </Reveal>

        <div className="mt-10 grid gap-3 sm:mt-14 sm:gap-4 lg:grid-cols-2">
          {siteConfig.services.map((service, index) => (
            <Reveal key={service.number} delay={index * 0.1}>
              <article className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-surface/50 p-5 backdrop-blur-sm transition-all duration-500 hover:border-gold/20 hover:shadow-[0_0_40px_rgba(212,175,55,0.08),0_20px_60px_rgba(0,0,0,0.4)] sm:p-8 lg:p-10">
                {/* Ambient gradient on hover */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-gold/[0.06] via-transparent to-amber-400/[0.04] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Gold left border accent */}
                <div className="absolute left-0 top-8 h-12 w-[2px] rounded-r bg-gradient-to-b from-gold to-transparent opacity-0 transition-all duration-500 group-hover:opacity-100" />

                <div className="relative flex items-start justify-between gap-4 sm:gap-6">
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] uppercase tracking-cinema text-white/35">
                      Area {service.number}
                    </div>
                    <h3 className="mt-3 text-xl font-semibold leading-tight text-white sm:mt-4 sm:text-2xl lg:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-[13px] leading-relaxed text-white/55 sm:mt-4 sm:text-sm lg:text-base">
                      {service.description}
                    </p>
                  </div>
                  {/* Large number */}
                  <div
                    className="shrink-0 text-4xl font-semibold text-white/[0.06] transition-all duration-500 group-hover:text-gold/20 sm:text-5xl lg:text-7xl"
                    aria-hidden="true"
                  >
                    {service.number}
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
