import { cn } from '../../lib/utils';

const VARIANTS = {
  primary:
    'bg-cobalt text-white hover:bg-cobalt-dark font-semibold border border-transparent',
  white:
    'bg-white text-ink hover:bg-zinc-200 font-semibold border border-transparent',
  dark:
    'bg-ink text-white hover:bg-zinc-800 font-semibold border border-transparent',
  'outline-light':
    'bg-transparent text-white border border-white/25 hover:border-cobalt-light hover:text-cobalt-light',
  'outline-dark':
    'bg-transparent text-ink border border-ink/25 hover:border-cobalt hover:text-cobalt',
  ghost:
    'bg-transparent text-zinc-300 border border-transparent hover:text-white hover:bg-white/[0.06]',
};

const SIZES = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-sm',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  href,
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt disabled:opacity-50 disabled:pointer-events-none',
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    className,
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
