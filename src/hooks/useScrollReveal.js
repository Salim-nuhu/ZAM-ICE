import { useEffect, useRef, useState } from 'react'

// ---------------------------------------------------------------------------
// useScrollReveal
//
// Watches one element and tells you when it has scrolled into view, so the
// content can fade gently upwards instead of simply being there.
//
// HOW: IntersectionObserver, not a scroll listener. A scroll listener runs your
// code on every single frame of scrolling and is a common cause of a janky page
// on a mid-range Android phone. IntersectionObserver is handled by the browser
// and only calls back when the element actually crosses the threshold.
//
// IMPORTANT - the two ways this stays honest:
//
//  1. REDUCED MOTION. If the visitor has asked their operating system to reduce
//     motion, `isVisible` is set to true immediately and no animation ever runs.
//     Roughly one in three people who get motion sickness from scrolling effects
//     have this switched on, and they will never see the animation. Reveal.jsx
//     also carries `motion-reduce:` classes as a second line of defence.
//
//  2. NO OBSERVER, NO PROBLEM. If IntersectionObserver does not exist (very old
//     browsers), everything is visible straight away. Content must never depend
//     on an effect working in order to be readable.
//
// Props:
//   threshold  - how much of the element must be visible before it counts
//   rootMargin - shrinks the trigger area, so things reveal slightly after they
//                enter the viewport rather than right at the edge
//   once       - true (default) reveals and then stops watching, which is what
//                you want for content. false makes it fade out again when it
//                leaves, which is annoying on a long page.
//
// Returns { ref, isVisible } - attach `ref` to the element you want to watch.
// ---------------------------------------------------------------------------

export function useScrollReveal({ threshold = 0.15, rootMargin = '0px 0px -60px 0px', once = true } = {}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    // Escape hatches: no observer support, or the visitor asked for less motion.
    const prefersReducedMotion =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (typeof IntersectionObserver === 'undefined' || prefersReducedMotion) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            if (once) observer.unobserve(entry.target)
          } else if (!once) {
            setIsVisible(false)
          }
        })
      },
      { threshold, rootMargin },
    )

    observer.observe(node)

    // Cleanup: without this, navigating between pages would leave observers
    // attached to elements that no longer exist.
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return { ref, isVisible }
}
