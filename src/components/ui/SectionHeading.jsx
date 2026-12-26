// ---------------------------------------------------------------------------
// SECTION HEADING
//
// Every section on the site is built from the same three pieces: a small
// uppercase "eyebrow", a heading, and an optional paragraph. Writing that
// pattern once keeps the vertical rhythm identical in all twelve sections, which
// is the single biggest thing that makes a long page feel designed rather than
// assembled.
//
// ACCESSIBILITY: the heading level is a prop, not hard-coded. Heading levels
// must descend in order (one h1 per page, then h2 for sections, h3 for cards
// inside them) - a screen reader user can jump between headings and relies on
// that order to understand the page. Default is h2.
//
// ANCHORS: pass `id` and the wrapper becomes the scroll target, already carrying
// `scroll-mt-24` so a linked heading never hides under the sticky header.
//
// Props:
//   eyebrow     - small label above the heading ("Our process")
//   title       - the heading text
//   description - optional supporting paragraph
//   align       - 'left' (default) or 'centre'
//   tone        - 'navy' (default, light backgrounds), 'light' (navy background),
//                 'green' (community sections)
//   level       - heading level, 2-4
// ---------------------------------------------------------------------------

const TONES = {
  navy: { eyebrow: 'text-zam-aqua', title: 'text-zam-navy', body: 'text-zam-muted' },
  light: { eyebrow: 'text-zam-aqua', title: 'text-white', body: 'text-white/75' },
  green: { eyebrow: 'text-zam-green', title: 'text-zam-navy', body: 'text-zam-muted' },
}

export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'navy',
  level = 2,
  className = '',
  children,
}) {
  const Heading = `h${level}`
  const colours = TONES[tone] ?? TONES.navy
  const centred = align === 'centre' || align === 'center'

  return (
    <div id={id} className={`scroll-mt-24 ${centred ? 'text-center' : ''} ${className}`}>
      {eyebrow ? (
        <p className={`text-xs font-semibold uppercase tracking-[0.2em] sm:text-sm ${colours.eyebrow}`}>{eyebrow}</p>
      ) : null}

      <Heading className={`mt-3 text-2xl sm:text-3xl lg:text-4xl ${colours.title}`}>{title}</Heading>

      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed ${colours.body} ${
            centred ? 'mx-auto max-w-prose' : 'max-w-prose'
          }`}
        >
          {description}
        </p>
      ) : null}

      {children}
    </div>
  )
}
