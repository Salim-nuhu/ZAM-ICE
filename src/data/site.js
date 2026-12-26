// ---------------------------------------------------------------------------
// COMPANY DETAILS - THE SINGLE SOURCE OF TRUTH
//
// Everything in [SQUARE BRACKETS] is a placeholder. Replace each one with the
// real value before the site goes live. Nothing in this file is invented:
// if Zam Pac has not given us the detail yet, it reads as a placeholder.
//
// This file is imported by the header, the footer, the contact page and the
// forms, so filling a value in once updates it everywhere on the site.
// ---------------------------------------------------------------------------

export const site = {
  legalName: 'Zam Pac Company Limited',
  brand: 'ZAM Ice',
  brandFull: 'ZAM Ice Natural Mineral Water',
  ceo: 'Alhaji Abdul Aziz Khalid',

  // Used in the default <title> and in the footer description.
  shortDescription:
    'Sachet and bottled natural mineral water, produced on an automated line in Teiman, Greater Accra.',

  address: {
    line1: 'Teiman, Abokobi corridor',
    region: 'Greater Accra',
    country: 'Ghana',
    // Used as the map search term on the Contact page.
    mapQuery: 'Teiman, Greater Accra, Ghana',
  },

  contact: {
    // The order line, taken from the "Place your order now" poster.
    phone: '0551 352 214',
    // WhatsApp links need digits only, no spaces and no "+". Ghana's country
    // code is 233, so the local 0551 352 214 becomes 233551352214.
    whatsapp: '233551352214',
    // STILL A PLACEHOLDER - Zam Pac has not given us an email address yet.
    email: '[EMAIL ADDRESS]',
    // STILL A PLACEHOLDER - opening hours have not been supplied.
    hours: '[OPENING HOURS]',
  },

  // Social accounts, all under the one handle the company publishes.
  // Set `href` to null to hide an icon entirely.
  socialHandle: '@zamicemineralwater',
  social: [
    {
      label: 'Facebook',
      icon: 'facebook',
      href: 'https://www.facebook.com/zamicemineralwater',
    },
    {
      label: 'Instagram',
      icon: 'instagram',
      href: 'https://www.instagram.com/zamicemineralwater',
    },
    {
      label: 'TikTok',
      icon: 'tiktok',
      href: 'https://www.tiktok.com/@zamicemineralwater',
    },
    {
      label: 'LinkedIn',
      icon: 'linkedin',
      href: 'https://www.linkedin.com/company/zamicemineralwater',
    },
  ],

  // Main navigation.
  // Plain paths (/about) are separate pages.
  // Paths containing "#" (/ #process) are sections further down the Home page -
  // ScrollToTop.jsx scrolls to them after the route changes.
  nav: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Products', to: '/products' },
    { label: 'Our Process', to: '/#process' },
    { label: 'Community', to: '/community' },
    { label: 'News', to: '/#news' },
    { label: 'Contact', to: '/contact' },
  ],
}

// ---------------------------------------------------------------------------
// WHATSAPP NUMBER, READY TO LINK
//
// https://wa.me/ only accepts digits - no spaces, no "+". Writing that rule once
// here means the contact page and the floating WhatsApp button cannot disagree
// about whether a number is usable yet.
//
// While `contact.whatsapp` is still the placeholder text, this is null, and
// every caller hides its link rather than offering the visitor a button that
// goes nowhere. Put the real number in the format '233241234567' and the links
// appear by themselves.
// ---------------------------------------------------------------------------
const whatsappDigits = site.contact.whatsapp.replace(/[^\d]/g, '')

export const whatsAppNumber = /^\d{9,}$/.test(whatsappDigits) ? whatsappDigits : null

// ---------------------------------------------------------------------------
// EMAIL LINK, READY TO USE - OR NULL WHILE IT IS STILL A PLACEHOLDER
//
// Exactly the same idea as the WhatsApp number above. `mailto:[EMAIL ADDRESS]`
// is not a working link: it opens a blank draft addressed to nothing. While the
// value is still bracketed, this is null, and every caller shows the text
// instead of wrapping it in a link that goes nowhere.
//
// The test is a plain shape check - something@something.something - not a full
// email validator. It only needs to tell "real address" from "placeholder".
// ---------------------------------------------------------------------------
export const emailHref = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.contact.email)
  ? `mailto:${site.contact.email}`
  : null
