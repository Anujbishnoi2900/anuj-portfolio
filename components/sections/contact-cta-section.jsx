import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { MagneticButton } from '@/components/ui/magnetic-button';
import { Reveal } from '@/components/ui/reveal';
import { siteConfig } from '@/lib/site';

const MARQUEE = Array.from({ length: 10 }, () => 'LET\'S WORK TOGETHER');

export function ContactCtaSection() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-gold/20 bg-gradient-to-br from-[#1a1508] via-[#0f0e0a] to-[#0A0A0A] shadow-[0_0_80px_rgba(212,175,55,0.1),0_40px_100px_rgba(0,0,0,0.6)]">
            {/* Gold shimmer top bar */}
            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold to-transparent opacity-60" />

            {/* Background marquee text */}
            <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden opacity-[0.025]">
              <div className="marquee-track flex min-w-max gap-10 whitespace-nowrap text-[6rem] font-bold leading-none text-gold sm:text-[9rem]">
                {[...MARQUEE, ...MARQUEE].map((item, i) => (
                  <span key={i}>{item}</span>
                ))}
              </div>
            </div>

            {/* Glow orbs */}
            <div className="pointer-events-none absolute -top-20 left-1/4 h-64 w-64 rounded-full bg-gold/[0.12] blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-20 right-1/4 h-64 w-64 rounded-full bg-amber-400/[0.08] blur-[100px]" />

            <div className="relative px-8 py-16 sm:px-12 sm:py-20 lg:px-16">
              <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <div className="section-label text-gold/60">Direct Contact</div>
                  <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-[0.9] text-white sm:text-5xl lg:text-6xl">
                    Need a premium website or dashboard?
                  </h2>
                  <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/55 sm:text-base">
                    Contact me by email or WhatsApp for portfolio websites, business systems, admin panels, and full stack development work.
                  </p>

                  {/* Social links */}
                  <div className="mt-8 flex flex-wrap gap-2">
                    {[
                      { href: siteConfig.links.github,   label: 'GitHub'    },
                      { href: siteConfig.links.linkedin,  label: 'LinkedIn'  },
                      { href: siteConfig.links.email,     label: 'Email'     },
                      { href: siteConfig.links.whatsapp,  label: 'WhatsApp'  },
                    ].map(({ href, label }) => (
                      <Link
                        key={label}
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="rounded-full border border-gold/20 bg-gold/[0.06] px-5 py-2 text-[11px] uppercase tracking-cinema text-gold/70 transition-all duration-200 hover:border-gold/40 hover:bg-gold/[0.12] hover:text-gold"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3 lg:items-end">
                  <MagneticButton href={siteConfig.links.whatsapp} external>
                    Chat on WhatsApp
                  </MagneticButton>
                  <MagneticButton href={siteConfig.links.email} variant="secondary">
                    Send an Email
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
