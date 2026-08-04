import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { siteConfig } from '@/lib/site';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.05] py-10">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-gold to-amber-400 text-[11px] font-bold text-[#0A0A0A]">
              A
            </div>
            <div>
              <div className="text-sm font-semibold uppercase tracking-cinema text-white">
                {siteConfig.name} Bishnoi
              </div>
              <p className="text-[11px] text-white/30">
                {siteConfig.role} • {siteConfig.qualification}
              </p>
            </div>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center gap-5 text-[11px] uppercase tracking-cinema text-white/30" aria-label="Footer navigation">
            {[
              { href: '#resume',                  label: 'Resume'    },
              { href: siteConfig.links.github,   label: 'GitHub'    },
              { href: siteConfig.links.linkedin,  label: 'LinkedIn'  },
              { href: siteConfig.links.email,     label: 'Email'     },
              { href: siteConfig.links.whatsapp,  label: 'WhatsApp'  },
              { href: `tel:${siteConfig.phone}`,  label: siteConfig.phone },
            ].map(({ href, label }) => (
              <Link
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="transition-colors duration-200 hover:text-gold"
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-[10px] text-white/20">
            © {new Date().getFullYear()} Anuj Bishnoi. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
