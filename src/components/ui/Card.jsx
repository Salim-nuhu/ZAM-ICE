// ---------------------------------------------------------------------------
// CARD
//
// The rounded, softly shadowed panel used for trust cards, product cards, news
// cards and form panels. All four look identical on purpose - consistency here
// is what makes a busy page feel calm.
//
// Props:
//   as          - element to render ('div', 'article', 'li'...). Use 'article'
//                 for anything that is genuinely a self-contained item, so that
//                 screen readers can announce it and list its heading.
//   variant     - 'default' (white panel), 'dashed' (aqua dashed notice panel)
//                 or 'community' (green dashed panel, community content only).
//   interactive - adds a lift on hover *and* a visible ring when focused. Only
//                 set this when the whole card is clickable; adding it to a
//                 static card teaches people that hovering means something when
//                 it does not.
//   padded      - set false when the card holds a full-bleed image and you want
//                 the picture to reach the rounded corners.
//
// WHY `variant` AND NOT `className`
//
// The obvious way to restyle a card is to pass overrides in className, e.g.
// className="border-dashed border-zam-aqua/50 shadow-none". That does NOT work
// here, and it fails silently.
//
// Every Tailwind utility is a single-class selector, so two of them have
// identical CSS specificity. When specificity ties, the browser does not look
// at the class attribute at all - it takes whichever rule appears LATER in the
// compiled stylesheet. Tailwind emits the custom `zam-*` colours after its
// built-in ones, so:
//
//     .border-zam-ice   lands AFTER  .border-zam-aqua/50   -> ice wins
//     .shadow-soft      lands AFTER  .shadow-none          -> soft wins
//
// Both overrides were therefore dead, and every dashed notice card quietly
// kept the ice border and the shadow. Putting the choice in `variant` means
// only ONE border colour, ONE background and ONE shadow class is ever emitted,
// so there is nothing left to conflict.
// ---------------------------------------------------------------------------

const VARIANTS = {
  default: 'border-zam-ice bg-white shadow-soft',
  dashed: 'border-dashed border-zam-aqua/50 bg-zam-ice',
  community: 'border-dashed border-zam-green/50 bg-zam-green/5',
}

export default function Card({
  as: Tag = 'div',
  variant = 'default',
  interactive = false,
  padded = true,
  className = '',
  children,
  ...rest
}) {
  const classes = [
    'rounded-card border',
    VARIANTS[variant] ?? VARIANTS.default,
    padded ? 'p-6' : '',
    interactive
      ? 'transition duration-200 hover:-translate-y-1 hover:border-zam-aqua/50 hover:shadow-lift focus-within:border-zam-aqua/50'
      : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  )
}
