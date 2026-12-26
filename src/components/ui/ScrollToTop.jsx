import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// ---------------------------------------------------------------------------
// SCROLL TO TOP (and to #anchors)
//
// Single-page apps do not reload when you navigate, so the browser keeps your
// old scroll position. That feels broken: you tap "About" and land halfway down
// the page. This component listens for every URL change and fixes that.
//
// It also handles links like /#process. Because Home has to render before the
// #process element exists, the element is looked up inside the effect, which
// runs after React has painted.
//
// Renders nothing - it is behaviour only.
// ---------------------------------------------------------------------------

export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    // Section headings sit under a sticky header, so target sections carry a
    // `scroll-mt-24` class (see Home.jsx) to leave room at the top.
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
        return
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}
