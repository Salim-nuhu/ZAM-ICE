import Card from './Card.jsx'
import Icon from './Icon.jsx'

// ---------------------------------------------------------------------------
// PILLAR CARD
//
// One card for one pillar of the ZAM Widows Impact Project. This is the only
// card on the site that uses the green accent (#2E9E6B), which is what keeps
// green meaning "community" everywhere else.
//
// It was extracted because the same markup is needed in two places - the Home
// page section and the Community page. Writing it twice would mean two copies
// to keep in step, and they would drift apart the first time one is edited.
//
// Props:
//   icon        - name from Icon.jsx, e.g. "partners"
//   title       - the pillar name
//   description - one or two sentences
// ---------------------------------------------------------------------------

export default function PillarCard({ icon, title, description }) {
  return (
    <Card as="article" className="relative flex h-full flex-col overflow-hidden">
      {/* The same hairline top rule the "Why ZAM Ice" cards carry, in the
          community green - it ties the two card rows together visually while
          keeping green meaning "community" and nothing else. */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-zam-green to-zam-aqua/50"
      />
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-zam-green to-zam-green/70 text-white shadow-soft">
        <Icon name={icon} />
      </span>
      <h3 className="mt-4 text-lg">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-zam-muted">{description}</p>
    </Card>
  )
}
