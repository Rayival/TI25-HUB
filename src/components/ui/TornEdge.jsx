import { cn } from '../../lib/utils';

const COLOR_MAP = {
  ink: '#070709',
  paper: '#F7F8FA',
  white: '#FFFFFF',
  cobalt: '#2563EB',
};

export function TornEdge({
  topColor = 'ink',
  bottomColor = 'paper',
  halftone = false,
  flip = false,
  className,
}) {
  const topFill = COLOR_MAP[topColor] || topColor;
  const bottomFill = COLOR_MAP[bottomColor] || bottomColor;

  return (
    <div
      className={cn('relative w-full overflow-hidden leading-none select-none', className)}
      style={{ backgroundColor: topFill }}
      aria-hidden="true"
    >
      {halftone && (
        <div
          className={cn(
            'pointer-events-none absolute inset-0 opacity-70',
            topColor === 'ink' ? 'halftone-strip' : 'halftone-light',
          )}
        />
      )}
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={cn('relative block h-10 w-full sm:h-14 md:h-16', flip && 'scale-x-[-1]')}
      >
        <path
          d="M0,38 L38,24 L76,42 L114,19 L158,36 L204,16 L248,44 L292,22 L338,39 L384,14 L430,45 L478,25 L522,41 L568,18 L614,38 L660,15 L708,44 L754,23 L800,40 L848,16 L894,46 L940,21 L986,39 L1032,15 L1078,43 L1124,24 L1170,38 L1216,17 L1262,42 L1308,21 L1354,37 L1398,19 L1440,34 L1440,72 L0,72 Z"
          fill={bottomFill}
        />
      </svg>
    </div>
  );
}
