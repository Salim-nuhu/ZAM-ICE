// ---------------------------------------------------------------------------
// CONTAINER
//
// This one is an addition to the component list you approved, made for a
// concrete reason: every section on the site needs the same page gutter
// (padding at the edges) and the same maximum width. Written out by hand it is
// `mx-auto max-w-7xl px-4 sm:px-6 lg:px-8` - a 44-character string repeated in
// forty-odd places, and one typo in one of them shows up as a section that
// suddenly sits 16px further left than its neighbours.
//
// With this component, changing the site's gutter means changing one line.
// Say the word and I will delete it and inline the classes instead.
//
// Props:
//   size - 'default' (max-w-7xl, standard sections)
//          'narrow'  (max-w-4xl, forms and single-column reading)
//          'prose'   (max-w-prose, long body text)
//   as   - 'div' by default; pass 'section', 'header', 'nav' etc. for semantics
// ---------------------------------------------------------------------------

const SIZES = {
  default: 'max-w-7xl',
  narrow: 'max-w-4xl',
  prose: 'max-w-prose',
}

export default function Container({ as: Tag = 'div', size = 'default', className = '', children, ...rest }) {
  return (
    <Tag className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${SIZES[size] ?? SIZES.default} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
