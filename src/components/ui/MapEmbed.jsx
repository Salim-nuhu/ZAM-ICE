import Icon from './Icon.jsx'

// ---------------------------------------------------------------------------
// MAP EMBED - a map of the Teiman area on the Contact page.
//
// NO API KEY, ON PURPOSE
// The usual Google Maps Embed API needs a billing account and an API key, and a
// key that is visible in page source has to be restricted to your domain or
// someone else will use your quota. This uses the plain `output=embed` form of
// Google Maps instead, which needs no key at all and works for a single search
// term - exactly our case.
//
// The search term is `site.address.mapQuery` in src/data/site.js. Change it
// there (for example to the exact street address once Zam Pac gives us one) and
// the map follows. Nothing here needs editing.
//
// PERFORMANCE AND PRIVACY
//   loading="lazy"    the iframe only downloads when it scrolls into view, so a
//                     heavy external embed never delays the page the visitor
//                     actually asked for.
//   title             an <iframe> has no visible text, so a title is the only
//                     thing a screen reader can announce. Without it the visitor
//                     hears "frame" and nothing else.
//   the fallback link under the map matters more than it looks: on some phones
//   and in some regions the embed is blocked, and a plain link to Google Maps
//   (or the Maps app) always works.
// ---------------------------------------------------------------------------

const embedSrc = (query) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=13&output=embed`

const directionsHref = (query) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

export default function MapEmbed({ query, title = 'Map', className = '' }) {
  return (
    <div className={className}>
      <div className="overflow-hidden rounded-card border border-zam-ice shadow-soft">
        {/* The fixed height keeps the map from collapsing while it loads, which
            would make the whole page jump once the tiles arrive. */}
        <iframe
          src={embedSrc(query)}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="block h-[280px] w-full border-0 sm:h-[360px]"
        />
      </div>

      <a
        href={directionsHref(query)}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-zam-navy underline decoration-zam-aqua decoration-2 underline-offset-4 hover:text-zam-aqua"
      >
        <Icon name="mapPin" className="h-4 w-4" />
        Open in Google Maps
      </a>
    </div>
  )
}
