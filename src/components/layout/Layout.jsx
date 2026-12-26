import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import WhatsAppButton from './WhatsAppButton.jsx'
import ScrollToTop from '../ui/ScrollToTop.jsx'

// ---------------------------------------------------------------------------
// LAYOUT - the frame every page sits inside.
//
// <Outlet /> is React Router's placeholder: whichever child route matches the
// current URL is rendered in that spot. So the header, footer and skip link are
// written once and shared by all six pages.
//
// The skip link is the first thing in the tab order. Keyboard and screen reader
// users press Tab once on arrival and can jump straight past the navigation to
// the page content - a small thing that makes a real difference on a site with
// a seven-item menu.
//
// `flex min-h-screen flex-col` with `flex-1` on <main> keeps the footer at the
// bottom of the window even on short pages such as the 404.
// ---------------------------------------------------------------------------

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <ScrollToTop />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-zam-navy focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer />

      {/* Sits above the footer, in the corner, on every page. Renders nothing
          until a real WhatsApp number is in data/site.js - see the component. */}
      <WhatsAppButton />
    </div>
  )
}
