import { cn } from '@/lib/utils';

export function Container({ className, children }) {
  return <div className={cn('container-shell', className)}>{children}</div>;
}
