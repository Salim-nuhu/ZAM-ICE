// ---------------------------------------------------------------------------
// LOGO
//
// This is the company's own badge - the blue droplet above the red "ZAM ICE"
// wordmark, with "NATURAL" between its rules and "MINERAL WATER" on the navy
// band. It is the real artwork at /images/logo-zam-ice.jpg, not a redrawing of
// it, so what appears on the site is exactly the mark that appears on the pack.
//
// (Until the artwork arrived this component drew an approximation in SVG. That
// has been replaced, because a hand-drawn lookalike is not the company's logo.)
//
// TWO THINGS ABOUT THE FILE:
//   * it is a JPEG on a plain white background, so in the white header it blends
//     in invisibly with no work needed;
//   * in the navy footer that white would show as a hard rectangle, so the
//     `light` variant sits the same image on a small white rounded chip. That is
//     the normal way to place a light-only mark on a dark background.
//
// `width` and `height` are set on the <img> as well as in CSS. The CSS decides
// the rendered height (the caller passes it); the attributes only tell the
// browser the shape in advance, which stops the header jumping as the image
// loads.
//
// Props:
//   className - sizing, e.g. "h-9 lg:h-11". A height is required.
//   variant   - 'default' (as-is) or 'light' (white chip, for the navy footer)
// ---------------------------------------------------------------------------

const LOGO_SRC = '/images/logo-zam-ice.jpg'
const LOGO_ALT = 'ZAM Ice Natural Mineral Water'

export default function Logo({ className = '', variant = 'default' }) {
  const image = (
    <img
      src={LOGO_SRC}
      alt={LOGO_ALT}
      width={420}
      height={323}
      decoding="async"
      className={`block w-auto ${className}`}
    />
  )

  if (variant === 'light') {
    return (
      <span className="inline-flex items-center rounded-xl bg-white px-3 py-2">{image}</span>
    )
  }

  return image
}
