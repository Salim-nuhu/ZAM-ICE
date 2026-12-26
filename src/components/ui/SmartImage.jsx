import { useState } from 'react'
import Icon from './Icon.jsx'

// ---------------------------------------------------------------------------
// SMART IMAGE
//
// A normal <img> with one extra job: if the file is missing, it draws a tidy
// branded placeholder instead of the browser's broken-image icon.
//
// Why this is worth a component:
//   We are building the site before the photography arrives. Without this, every
//   un-supplied photo shows a torn-paper icon in the middle of an otherwise
//   finished design, which makes it hard to judge the layout. With it, a missing
//   photo reads as an intentional, clearly-labelled space - and you can see the
//   real proportions while the shoot is pending.
//
//   It also means one place decides how images load: `loading="lazy"` and
//   `decoding="async"` are applied by default, so images below the fold never
//   hold up the page. Only the hero opts out with loading="eager".
//
// Props:
//   src           - the image path, e.g. /images/product-bottles-duo.jpg
//   alt           - REQUIRED. Describe the photo; screen readers read this aloud,
//                   and it is also used as the label on the placeholder.
//   className     - sizing and cropping classes, e.g. "h-64 w-full object-cover"
//   fallbackLabel - short text shown on the placeholder (defaults to "Photo to be added")
//   loading       - 'lazy' (default) or 'eager' for above-the-fold images
// ---------------------------------------------------------------------------

export default function SmartImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Photo to be added',
  loading = 'lazy',
  ...rest
}) {
  const [failed, setFailed] = useState(false)

  if (failed || !src) {
    return (
      <div
        // role="img" + aria-label keeps the same information available to a
        // screen reader as the picture it replaces would have been.
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-zam-ice to-white text-zam-navy/70 ${className}`}
      >
        <Icon name="droplet" className="h-8 w-8 text-zam-aqua" />
        <span className="px-4 text-center text-xs font-semibold uppercase tracking-[0.15em]">
          {fallbackLabel}
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      // If the file 404s, swap to the placeholder above.
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  )
}
