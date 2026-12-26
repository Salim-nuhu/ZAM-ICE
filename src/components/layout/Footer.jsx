import { Link } from 'react-router-dom'
import Logo from '../ui/Logo.jsx'
import Icon from '../ui/Icon.jsx'
import Container from '../ui/Container.jsx'
import { emailHref, site } from '../../data/site.js'
import { products } from '../../data/products.js'

// ---------------------------------------------------------------------------
// FOOTER
//
// Four columns on desktop, stacked on mobile. This is where people look when
// they already want to buy something, so the phone number and email are real
// `<a href="tel:">` and `<a href="mailto:">` links - on a phone, tapping them
// opens the dialler or mail app directly.
//
// The product list is read from data/products.js, so it can never fall out of
// step with the Products page. The social icons are filtered, so setting a
// `href` to null in site.js hides that icon rather than rendering a dead link.
// ---------------------------------------------------------------------------

export default function Footer() {
  const year = new Date().getFullYear()
  const quickLinks = site.nav.filter((item) => item.label !== 'Home')
  const socials = site.social.filter((item) => item.href)

  return (
    <footer className="bg-zam-navy text-white">
      <Container className="py-14 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1 - identity */}
          <div className="lg:pr-6">
            <Link to="/" aria-label={`${site.brand} - go to the home page`}>
              <Logo variant="light" className="h-11" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">{site.shortDescription}</p>

            {socials.length > 0 ? (
              <ul className="mt-6 flex items-center gap-3">
                {socials.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-zam-aqua hover:text-zam-navy"
                      // target="_blank" opens a new tab; rel="noreferrer" is the
                      // safe default when linking off-site.
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="sr-only">{`${site.brand} on ${item.label}`}</span>
                      <Icon name={item.icon} className="h-5 w-5" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {/* Column 2 - quick links */}
          <nav aria-labelledby="footer-quick-links">
            <h2
              id="footer-quick-links"
              className="font-display text-sm font-semibold uppercase tracking-wider text-zam-aqua"
            >
              Quick links
            </h2>
            <ul className="mt-4 space-y-1">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-[36px] items-center text-sm text-white/75 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3 - products */}
          <nav aria-labelledby="footer-products">
            <h2
              id="footer-products"
              className="font-display text-sm font-semibold uppercase tracking-wider text-zam-aqua"
            >
              Our products
            </h2>
            <ul className="mt-4 space-y-1">
              {products.map((product) => (
                <li key={product.id}>
                  <Link
                    to="/products"
                    className="inline-flex min-h-[36px] items-center text-sm text-white/75 transition hover:text-white"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[36px] items-center text-sm font-semibold text-white transition hover:text-zam-aqua"
                >
                  Request a bulk quote
                </Link>
              </li>
            </ul>
          </nav>

          {/* Column 4 - contact */}
          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-zam-aqua">Get in touch</h2>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex gap-3">
                <Icon name="mapPin" className="mt-0.5 h-5 w-5 shrink-0 text-zam-aqua" />
                <span>
                  {site.address.line1}
                  <br />
                  {site.address.region}, {site.address.country}
                </span>
              </li>
              <li className="flex gap-3">
                <Icon name="phone" className="mt-0.5 h-5 w-5 shrink-0 text-zam-aqua" />
                <a href={`tel:${site.contact.phone}`} className="transition hover:text-white">
                  {site.contact.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Icon name="mail" className="mt-0.5 h-5 w-5 shrink-0 text-zam-aqua" />
                {/* emailHref is null while the address is still a placeholder,
                    so the text shows without pretending to be a live link. */}
                {emailHref ? (
                  <a href={emailHref} className="break-all transition hover:text-white">
                    {site.contact.email}
                  </a>
                ) : (
                  <span className="break-all">{site.contact.email}</span>
                )}
              </li>
              <li className="flex gap-3">
                <Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-zam-aqua" />
                <span>{site.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.legalName}. All rights reserved.
          </p>
          <p>
            {site.brandFull} &middot; {site.address.region}, {site.address.country}
          </p>
        </div>
      </Container>
    </footer>
  )
}
