import { site, whatsAppNumber } from '../../data/site.js'
import Icon from '../ui/Icon.jsx'

// ---------------------------------------------------------------------------
// FLOATING WHATSAPP BUTTON
//
// Fixed to the bottom-right corner of every page, because WhatsApp is how most
// customers in Ghana will actually place an order. Getting them into a chat in
// one tap removes the whole "fill in a form and wait" step.
//
// IT ONLY APPEARS WHEN THERE IS A REAL NUMBER
// `whatsAppNumber` is null while data/site.js still holds the placeholder, so the
// button is simply not rendered. That is better than showing a button that opens
// a broken chat - and it means nothing needs changing here on launch day.
//
// WHY IT SITS ABOVE THE FOOTER RATHER THAN ON TOP OF IT
// A fixed button overlaps whatever is beneath it. Bottom-right is chosen because
// it is a thumb's reach on a phone, and the only thing it can cover is the end of
// the footer, where there is nothing to click. It stays clear of the header, the
// forms and every primary button on the site.
//
// ACCESSIBILITY
// The button is icon-only, so it carries an `sr-only` text label instead - a
// screen reader announces "Chat with ZAM Ice on WhatsApp, link" rather than
// silence. The 56px circle comfortably clears the 44px minimum touch target.
// ---------------------------------------------------------------------------

export default function WhatsAppButton() {
  if (!whatsAppNumber) return null

  return (
    <a
      href={`https://wa.me/${whatsAppNumber}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-zam-navy text-white shadow-lift ring-1 ring-white/20 transition duration-200 hover:bg-zam-aqua hover:text-zam-navy focus-visible:ring-offset-2 motion-safe:hover:-translate-y-0.5"
    >
      <span className="sr-only">{`Chat with ${site.brand} on WhatsApp`}</span>
      <Icon name="whatsapp" className="h-7 w-7" />
    </a>
  )
}
