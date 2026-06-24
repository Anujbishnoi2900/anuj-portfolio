import { cn } from '@/lib/utils';

export function SectionHeading({
  label,
  title,
  description,
  align = 'left',
  className,
}: {
  label: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}) {
  return (
    <div className={cn(align === 'center' && 'mx-auto max-w-3xl text-center', className)}>
      <div className={cn('section-label', align === 'center' && 'justify-center before:hidden')}>
        {label}
      </div>
      <h2 className="mt-2 max-w-4xl text-4xl font-semibold leading-[0.9] text-white sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/50 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
