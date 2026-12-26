import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from '../ui/Logo.jsx'
import Icon from '../ui/Icon.jsx'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import { site } from '../../data/site.js'

// ---------------------------------------------------------------------------
// HEADER - sticky navigation bar.
//
// Three behaviours worth understanding:
//
// 1. STICKY. `sticky top-0 z-50` keeps the bar pinned while you scroll, so
//    "Order Now" is always one tap away. z-50 keeps it above every section.
//
// 2. TWO KINDS OF LINK. "About" is a different page, so it uses NavLink (which
//    knows when it is the active one and can style itself). "Our Process" is a
//    section further down the Home page, so it links to /#process. NavLink
//    cannot sensibly mark a hash link as active, so those render as plain Link.
//
// 3. MOBILE MENU. Below the lg breakpoint the links move into a panel that is
//    absolutely positioned below the bar, so opening it overlays the page
//    instead of shoving the content down. It closes on link tap, on Escape,
//    and after any navigation. `hidden={!menuOpen}` is used rather than not
//    rendering it at all, so the markup stays stable and focus order is
//    predictable.
// ---------------------------------------------------------------------------

const desktopNavLink = 'rounded-full px-3 py-2 text-sm font-medium transition-colors'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  // Any navigation closes the menu. Without this, tapping a link on mobile
  // leaves the panel covering the page you just asked for.
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])

  // Escape is the expected way out of an open menu for keyboard users.
  useEffect(() => {
    if (!menuOpen) return
    function handleKey(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-zam-ice bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <Container className="flex h-16 items-center gap-3 lg:h-20">
        <Link to="/" className="flex shrink-0 items-center py-2" aria-label={`${site.brand} - go to the home page`}>
          <Logo className="h-9 lg:h-11" />
        </Link>

        {/* Desktop navigation */}
        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {site.nav.map((item) =>
            item.to.includes('#') ? (
              <Link
                key={item.to}
                to={item.to}
                className={`${desktopNavLink} text-zam-muted hover:bg-zam-ice hover:text-zam-navy`}
              >
                {item.label}
              </Link>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `${desktopNavLink} ${
                    isActive ? 'bg-zam-ice text-zam-navy' : 'text-zam-muted hover:bg-zam-ice hover:text-zam-navy'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        {/* Primary call to action - desktop only, since mobile has it in the panel */}
        <Button to="/contact" className="ml-2 hidden lg:inline-flex">
          Order Now
        </Button>

        {/* Hamburger - mobile and tablet only */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full text-zam-navy transition hover:bg-zam-ice lg:hidden"
        >
          <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          <Icon name={menuOpen ? 'close' : 'menu'} className="h-6 w-6" />
        </button>
      </Container>

      {/* Mobile panel */}
      <div
        id="mobile-navigation"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-zam-ice bg-white shadow-lift lg:hidden"
      >
        <Container as="nav" className="py-3" aria-label="Mobile navigation">
          <ul className="divide-y divide-zam-ice">
            {site.nav.map((item) => (
              <li key={item.to}>
                {item.to.includes('#') ? (
                  <Link to={item.to} className="flex min-h-[44px] items-center text-base font-medium text-zam-ink">
                    {item.label}
                  </Link>
                ) : (
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex min-h-[44px] items-center text-base font-medium ${
                        isActive ? 'text-zam-navy' : 'text-zam-ink'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>

          <Button to="/contact" fullWidth className="mt-4">
            Order Now
            <Icon name="arrowRight" className="h-4 w-4" />
          </Button>

          <p className="py-4 text-sm text-zam-muted">
            Call us on{' '}
            <a href={`tel:${site.contact.phone}`} className="font-semibold text-zam-navy underline">
              {site.contact.phone}
            </a>
          </p>
        </Container>
      </div>
    </header>
  )
}
