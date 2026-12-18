import { cn } from '../../lib/utils';

const BADGE_VARIANTS = {
  blue: 'border-cobalt/40 text-cobalt-light bg-cobalt/15',
  'blue-solid': 'border-cobalt bg-cobalt text-white',
  ink: 'border-ink bg-ink text-white',
  white: 'border-white/25 text-white bg-white/10',
  active: 'border-emerald-active/40 text-emerald-active bg-emerald-active/10',
  muted: 'border-white/15 text-zinc-400 bg-transparent',
};

export function Badge({ children, variant = 'white', dot = false, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em]',
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.white,
        className,
      )}
    >
      {dot && (
        <span
          className={cn(
            'h-1.5 w-1.5 rounded-full',
            variant === 'active' ? 'bg-emerald-active' : 'bg-cobalt-light',
          )}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
