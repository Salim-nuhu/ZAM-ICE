// ---------------------------------------------------------------------------
// WAVE DIVIDER
//
// The subtle wavy edge that separates one full-width section from the next. It
// is the water theme doing its work quietly - no photograph of a wave, just an
// edge that is never quite straight.
//
// HOW IT WORKS. The wave shape is filled with `currentColor`, which means it
// takes its colour from the CSS `color` of the wrapper. So the fill has to match
// the section the wave is flowing INTO, while sitting on top of the section it
// flows out of:
//
//     <section className="bg-white">
//       ...content...
//       <WaveDivider colour="ice" />
//     </section>
//     <section className="bg-zam-ice"> ... </section>
//
// For an edge at the TOP of a section (wave hanging down into the content), use
// position="top" and colour it to match the section ABOVE instead.
//
// ---------------------------------------------------------------------------
// WHY `colour` IS A PROP AND NOT `className`
//
// This component used to take the colour as a className - `<WaveDivider
// className="text-white" />` - with `text-zam-ice` as its built-in default. That
// looked fine and was quietly broken.
//
// Both classes have identical CSS specificity (one class each), so the winner is
// whichever appears LATER in the compiled stylesheet - not whichever comes last
// in the class attribute. Tailwind emits custom colours after its built-in ones,
// so `.text-zam-ice` landed after `.text-white` and won every time. Every wave on
// the site was therefore drawn in pale ice: invisible on the pale-ice sections,
// and the wrong colour against the navy banner.
//
// Taking a single `colour` prop means only ONE colour class is ever applied, so
// there is no conflict to lose. If you add a token to tailwind.config.js, add it
// to COLOURS below and it becomes available to every wave.
//
// Decorative by nature, so it is hidden from screen readers: there is nothing
// here to announce.
//
// Props:
//   variant  - 'gentle' (default) or 'deep'
//   position - 'bottom' (default) or 'top'
//   colour   - 'ice' (default) | 'white' | 'navy' | 'aqua' | 'green'
//   height   - Tailwind height classes; taller waves look better on desktop
// ---------------------------------------------------------------------------

const SHAPES = {
  gentle: 'M0,72 C240,120 420,24 720,48 C1020,72 1200,120 1440,84 L1440,120 L0,120 Z',
  deep: 'M0,44 C180,108 360,112 540,76 C760,32 900,96 1120,96 C1260,96 1360,74 1440,54 L1440,120 L0,120 Z',
}

const COLOURS = {
  ice: 'text-zam-ice',
  white: 'text-white',
  navy: 'text-zam-navy',
  aqua: 'text-zam-aqua',
  green: 'text-zam-green',
}

export default function WaveDivider({
  variant = 'gentle',
  position = 'bottom',
  colour = 'ice',
  height = 'h-10 sm:h-14 lg:h-20',
  className = '',
  children,
}) {
  const flipped = position === 'top'
  const colourClass = COLOURS[colour] ?? COLOURS.ice

  return (
    <div aria-hidden="true" className={`pointer-events-none w-full ${colourClass} ${className}`}>
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="currentColor"
        className={`w-full ${height} ${flipped ? 'rotate-180' : ''}`}
        focusable="false"
      >
        <path d={SHAPES[variant] ?? SHAPES.gentle} />
      </svg>
      {children}
    </div>
  )
}
