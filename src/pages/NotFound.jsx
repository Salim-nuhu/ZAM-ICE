import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta.js'
import Icon from '../components/ui/Icon.jsx'
import Logo from '../components/ui/Logo.jsx'
import Container from '../components/ui/Container.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import { site } from '../data/site.js'

// ---------------------------------------------------------------------------
// 404 - NOT FOUND
//
// A dead end is a lost customer, so this page does three things:
//   1. says plainly what happened, without jargon;
//   2. gives the four most likely destinations;
//   3. offers the phone number, because someone looking for water may well be
//      ready to buy right now.
//
// Because it sits inside <Layout>, the header and footer are still there and the
// visitor is never actually stranded.
//
// SEARCH ENGINES: this route renders correctly, but a static host will still
// return HTTP 200 for an unknown URL. Stage 7 covers the host-side rewrite rule
// that returns a genuine 404 status.
// ---------------------------------------------------------------------------

const destinations = [
  { to: '/', label: 'Home', detail: 'Start again from the top' },
  { to: '/products', label: 'Products', detail: 'Sachet and bottled water' },
  { to: '/community', label: 'Community', detail: 'The ZAM Widows Impact Project' },
  { to: '/contact', label: 'Contact', detail: 'Orders, delivery and distributors' },
]

export default function NotFound() {
  usePageMeta({
    title: 'Page Not Found | ZAM Ice Natural Mineral Water',
    description: 'That page could not be found. Head back home or contact Zam Pac Company Limited.',
  })

  return (
    <section className="bg-gradient-to-b from-zam-ice to-white">
      <Container size="narrow" className="py-16 text-center lg:py-24">
        <Reveal>
          <Logo className="mx-auto h-12" />

          <p className="mt-10 font-display text-6xl font-extrabold leading-none text-zam-navy sm:text-7xl">404</p>

          <h1 className="mt-4 text-2xl sm:text-3xl">We could not find that page</h1>

          <p className="mx-auto mt-4 max-w-lg leading-relaxed text-zam-muted">
            The link may be old, or the address may have a small typing mistake in it. Nothing is
            broken &mdash; the rest of the site is still here.
          </p>
        </Reveal>

        <Reveal delay={60}>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button to="/" fullWidth className="sm:w-auto">
              <Icon name="arrowRight" className="h-4 w-4 rotate-180" />
              Back to the home page
            </Button>
            <Button href={`tel:${site.contact.phone}`} variant="outline" fullWidth className="sm:w-auto">
              <Icon name="phone" className="h-4 w-4" />
              {site.contact.phone}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-14 text-left">
            <h2 className="text-center text-sm font-semibold uppercase tracking-wider text-zam-muted">
              Popular pages
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {destinations.map((item) => (
                <li key={item.to}>
                  <Card interactive padded={false} className="h-full">
                    <Link to={item.to} className="flex items-center gap-3 p-4">
                      <span className="flex-1">
                        <span className="block font-display font-semibold text-zam-navy">{item.label}</span>
                        <span className="block text-sm text-zam-muted">{item.detail}</span>
                      </span>
                      <Icon name="arrowRight" className="h-5 w-5 shrink-0 text-zam-aqua" />
                    </Link>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
