import { useScrollReveal } from '../../hooks/useScrollReveal.js'

// ---------------------------------------------------------------------------
// REVEAL
//
// Wraps any block of content and fades it gently upwards the first time it
// scrolls into view. It is the whole of the site's animation - deliberately.
// One soft movement, applied consistently, reads as polish. Several different
// effects competing reads as a template.
//
// The animation itself is 24 characters of CSS: opacity and a small upward
// translate, with `transition-all duration-700 ease-out`. Because it is a CSS
// transition rather than a keyframe animation, the browser can start it from
// whatever the current state is, and an interrupted reveal never jumps.
//
// The `motion-reduce:` classes mean that even if JavaScript ran and the observer
// reported the element as visible, a visitor who has asked for less motion gets
// no movement at all - just the content, in place.
//
// SEQUENCING: pass `delay` in milliseconds to stagger a row of cards. Keep it
// under ~300ms; longer than that and the last card feels slow, not considered.
// The delay is only applied once the element is visible, so it never delays the
// initial paint.
//
// Props:
//   as      - element to render, default 'div'. Use 'li' inside a <ul>, etc.
//   delay   - stagger in milliseconds
//   offset  - how far it travels: 'sm' | 'md' (default) | 'lg'
// ---------------------------------------------------------------------------

const OFFSETS = {
  sm: 'translate-y-3',
  md: 'translate-y-6',
  lg: 'translate-y-10',
}

export default function Reveal({
  as: Tag = 'div',
  delay = 0,
  offset = 'md',
  className = '',
  children,
  ...rest
}) {
  const { ref, isVisible } = useScrollReveal()

  const classes = [
    'transition-all duration-700 ease-out',
    'motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:opacity-100',
    isVisible ? 'translate-y-0 opacity-100' : `opacity-0 ${OFFSETS[offset] ?? OFFSETS.md}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Tag
      ref={ref}
      className={classes}
      // Only set a transition delay once visible. Before that it is pointless,
      // and it would also delay a reveal if the visitor scrolls quickly.
      style={isVisible && delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}
