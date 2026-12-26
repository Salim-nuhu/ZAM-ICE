import Icon from './Icon.jsx'

// ---------------------------------------------------------------------------
// BADGE
//
// Small pill-shaped labels. Two jobs on this site:
//   1. the three hero tags - Safe & Clean, Affordable, Made in Ghana
//   2. the category label on each news card
//
// Tones are deliberately low-contrast backgrounds with a strongly contrasting
// text colour, so a badge reads as a label rather than as a button. That
// distinction matters: if a badge looked like a button, people would try to
// tap it.
//
// Props:
//   tone    - 'ice' (default), 'navy', 'aqua', 'green', 'outline'
//   icon    - optional name from Icon.jsx, e.g. "check"
//   size    - 'sm' for inside cards, 'md' for the hero
// ---------------------------------------------------------------------------

const TONES = {
  ice: 'bg-zam-ice text-zam-navy',
  navy: 'bg-zam-navy/10 text-zam-navy',
  aqua: 'bg-zam-aqua/15 text-zam-navy',
  green: 'bg-zam-green/10 text-zam-green',
  outline: 'border border-zam-navy/15 bg-white text-zam-navy',
}

const SIZES = {
  sm: 'gap-1.5 px-3 py-1 text-xs',
  md: 'gap-2 px-3.5 py-1.5 text-sm',
}

export default function Badge({ tone = 'ice', size = 'sm', icon, className = '', children }) {
  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold ${
        TONES[tone] ?? TONES.ice
      } ${SIZES[size] ?? SIZES.sm} ${className}`}
    >
      {icon ? <Icon name={icon} className={size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5'} /> : null}
      {children}
    </span>
  )
}
