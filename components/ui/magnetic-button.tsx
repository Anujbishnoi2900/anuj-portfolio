'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';
import { MouseEvent } from 'react';
import { cn } from '@/lib/utils';

export function MagneticButton({
  href,
  children,
  variant = 'primary',
  className,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  external?: boolean;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 16 });
  const sy = useSpring(y, { stiffness: 180, damping: 16 });

  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.18);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.2);
  };

  const onLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div style={{ x: sx, y: sy }} className="inline-block">
      <Link
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={cn(
          'group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3.5 text-[11px] font-semibold uppercase tracking-cinema transition-all duration-300 active:scale-[0.97]',
          variant === 'primary'
            ? 'bg-gradient-to-r from-gold to-amber-400 text-[#0A0A0A] shadow-gold hover:shadow-gold-lg hover:scale-[1.04]'
            : 'border border-white/12 bg-white/[0.04] text-white/75 hover:border-gold/30 hover:bg-gold/[0.08] hover:text-white hover:scale-[1.03]',
          className
        )}
      >
        {/* Ripple overlay on primary */}
        {variant === 'primary' && (
          <span className="absolute inset-0 -translate-x-full bg-white/20 skew-x-12 transition-transform duration-500 group-hover:translate-x-full" />
        )}
        <span className="relative flex items-center gap-1.5">{children}</span>
      </Link>
    </motion.div>
  );
}
