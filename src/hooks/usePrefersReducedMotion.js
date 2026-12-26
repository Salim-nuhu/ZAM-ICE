import { useEffect, useState } from 'react'

// ---------------------------------------------------------------------------
// USE PREFERS REDUCED MOTION
//
// Reports whether the visitor has asked their operating system for less motion
// ("Reduce motion" on Windows, "Reduce Motion" on iOS/macOS).
//
// Why this exists as JavaScript rather than pure CSS:
//   The scroll reveals in Reveal.jsx are handled in CSS, so they obey the
//   setting automatically. A background VIDEO cannot be handled in CSS - if we
//   simply hid it with `display: none`, most browsers would carry on playing and
//   downloading it. So we ask in JavaScript and never mount the video at all.
//
// Why a hook rather than a one-off check?
//   Two places may need this later (the hero video today, perhaps an animated
//   statistic or a hover effect tomorrow), and a media query can change while a
//   page is open - if someone flips the setting, this hook updates.
//
// Returns: true when the visitor prefers reduced motion.
// ---------------------------------------------------------------------------

const QUERY = '(prefers-reduced-motion: reduce)'

export function usePrefersReducedMotion() {
  // Lazy initial state: read the setting once on first render instead of
  // rendering false and then correcting, which would flash.
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia(QUERY).matches
  })

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined

    const mediaQueryList = window.matchMedia(QUERY)
    const handleChange = (event) => setPrefersReducedMotion(event.matches)

    // `addEventListener` is the modern API; Safari below 14 only has the older
    // `addListener`. Supporting both costs four lines and removes a blank page
    // on older iPhones.
    if (mediaQueryList.addEventListener) {
      mediaQueryList.addEventListener('change', handleChange)
    } else {
      mediaQueryList.addListener(handleChange)
    }

    return () => {
      if (mediaQueryList.removeEventListener) {
        mediaQueryList.removeEventListener('change', handleChange)
      } else {
        mediaQueryList.removeListener(handleChange)
      }
    }
  }, [])

  return prefersReducedMotion
}
