// ---------------------------------------------------------------------------
// ICON - one small component for the whole site's line icons.
//
// Why one component instead of an icon library?
//  - No extra dependency to download or keep updated.
//  - Every icon is 24x24, uses `currentColor`, and takes its stroke from CSS,
//    so an icon inside a navy button is automatically navy-on-white inverted.
//  - Icons are asked for by name ("droplet"), which is how the data files
//    refer to them. Add a new entry to ICONS and it is instantly usable.
//
// Usage:  <Icon name="droplet" className="h-6 w-6 text-zam-aqua" />
//
// Accessibility: an icon next to a text label is decorative and is hidden from
// screen readers (aria-hidden). Pass `title` only when the icon stands alone
// and needs to be announced.
// ---------------------------------------------------------------------------

const ICONS = {
  // --- product / process -----------------------------------------------------
  droplet: <path d="M12 3c3.4 4.5 6 7.7 6 10.5a6 6 0 0 1-12 0C6 10.7 8.6 7.5 12 3Z" />,
  shield: (
    <>
      <path d="M12 3l7 3v5.2c0 4.4-3 8.1-7 9.8-4-1.7-7-5.4-7-9.8V6l7-3Z" />
      <path d="m9.2 12 2 2 3.6-3.8" />
    </>
  ),
  tag: (
    <>
      <path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0l-7.2-7.2A2 2 0 0 1 3 12V5a2 2 0 0 1 2-2h7a2 2 0 0 1 1.4.6l7.2 7.2a2 2 0 0 1 0 2.6Z" />
      <circle cx="7.6" cy="7.6" r="1.4" />
    </>
  ),
  truck: (
    <>
      <path d="M3 5.5h10v9.5H3z" />
      <path d="M13 9h4l3 3.4v2.6h-7z" />
      <path d="M3 15h14" />
      <circle cx="7.5" cy="17.5" r="1.6" />
      <circle cx="16.5" cy="17.5" r="1.6" />
    </>
  ),
  wash: (
    <>
      <path d="M7.5 3h9l1.2 17H6.3L7.5 3Z" />
      <path d="M9 9.5c.9.7 1.9.7 2.8 0 .9-.7 1.9-.7 2.8 0" />
      <path d="M9 13.5c.9.7 1.9.7 2.8 0 .9-.7 1.9-.7 2.8 0" />
    </>
  ),
  filter: <path d="M4 5h16l-6.2 7.1v5.4l-3.6 1.9v-7.3L4 5Z" />,
  cap: (
    <>
      <path d="M9 3h6a2 2 0 0 1 2 2v3H7V5a2 2 0 0 1 2-2Z" />
      <path d="M7.5 8h9" />
      <path d="M10 11v10h4V11" />
    </>
  ),
  label: (
    <>
      <path d="M5.5 4h9.8l3.7 3.7V20h-13.5z" />
      <path d="M9 9.5h6" />
      <path d="M9 13h6" />
      <path d="M9 16.5h3" />
    </>
  ),
  package: (
    <>
      <path d="M12 3l8 4v10l-8 4-8-4V7l8-4Z" />
      <path d="M4 7l8 4 8-4" />
      <path d="M12 11v10" />
    </>
  ),

  // --- community ------------------------------------------------------------
  partners: (
    <>
      <circle cx="6" cy="12" r="2.2" />
      <circle cx="18" cy="5.8" r="2.2" />
      <circle cx="18" cy="18.2" r="2.2" />
      <path d="M8 11.1l8-4.2" />
      <path d="M8 12.9l8 4.2" />
    </>
  ),
  book: (
    <>
      <path d="M12 6.6C10.4 5.3 8.4 4.8 5.5 4.8v12.2c2.9 0 4.9.5 6.5 1.8 1.6-1.3 3.6-1.8 6.5-1.8V4.8c-2.9 0-4.9.5-6.5 1.8Z" />
      <path d="M12 6.6v12.2" />
    </>
  ),
  store: (
    <>
      <path d="M4 9.5h16V20H4z" />
      <path d="M4 9.5 5.6 4h12.8L20 9.5" />
      <path d="M9.5 20v-5.2h5V20" />
    </>
  ),

  // --- contact / utility ----------------------------------------------------
  phone: (
    <path d="M7 3h3l1.6 4.1-2 1.5a11.2 11.2 0 0 0 5.3 5.3l1.5-2L20.5 14v3a2 2 0 0 1-2.2 2A16.3 16.3 0 0 1 5 5.2 2 2 0 0 1 7 3Z" />
  ),
  mail: (
    <>
      <path d="M3 6h18v12H3z" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </>
  ),
  mapPin: (
    <>
      <path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3.2 2" />
    </>
  ),
  check: <path d="m5 12.8 4.5 4.4L19 6.8" />,
  alert: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 8v4.8" />
      <path d="M12 16.2h.01" />
    </>
  ),
  arrowRight: (
    <>
      <path d="M4.5 12h15" />
      <path d="m13.5 6 6 6-6 6" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </>
  ),

  // --- social (drawn as solid shapes like the real marks) -------------------
  whatsapp: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 2.8a9 9 0 0 0-7.8 13.5L3 21.2l5-1.1A9 9 0 1 0 12 2.8Zm0 1.8a7.2 7.2 0 0 1 0 14.4 7.1 7.1 0 0 1-3.6-1l-.4-.2-2.4.5.5-2.3-.2-.4A7.2 7.2 0 0 1 12 4.6Zm-2.7 3.5c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.7 2.7 4.2 3.7 2 .8 2.5.7 2.9.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3l-1.4-.7c-.2-.1-.4-.1-.5.1l-.5.7c-.1.2-.3.2-.5.1-.2-.1-.9-.3-1.7-1.1-.6-.6-1-1.2-1.1-1.4-.1-.2 0-.3.1-.4l.3-.4.2-.4v-.4l-.6-1.4c-.2-.4-.3-.4-.5-.4h-.6Z"
    />
  ),
  facebook: (
    <path
      fill="currentColor"
      stroke="none"
      d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.6-1.5h1.6V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.6V21h3.2Z"
    />
  ),
  instagram: (
    <>
      <path d="M7.5 3.2h9a4.3 4.3 0 0 1 4.3 4.3v9a4.3 4.3 0 0 1-4.3 4.3h-9a4.3 4.3 0 0 1-4.3-4.3v-9A4.3 4.3 0 0 1 7.5 3.2Z" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="16.9" cy="7.1" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  tiktok: (
    <>
      <path d="M14.2 3.2v10.9a3.6 3.6 0 1 1-3.6-3.6c.3 0 .7 0 1 .1" />
      <path d="M14.2 3.2c.4 2.4 2 3.9 4.2 4.2" />
    </>
  ),
  linkedin: (
    <path
      fill="currentColor"
      stroke="none"
      d="M6.9 8.7H4.2V20h2.7V8.7ZM5.6 4a1.7 1.7 0 1 0 0 3.3 1.7 1.7 0 0 0 0-3.3Zm6.3 4.7H9.3V20h2.6v-5.9c0-1.5.8-2.2 1.8-2.2s1.5.7 1.5 2.1V20h2.7v-6.5c0-2.9-1.5-4.3-3.3-4.3-1.3 0-2.1.7-2.5 1.3h-.2V8.7Z"
    />
  ),
}

export default function Icon({ name, className = 'h-6 w-6', strokeWidth = 1.75, title }) {
  const content = ICONS[name]

  // Unknown name: render nothing rather than crash the page.
  if (!content) {
    if (import.meta.env.DEV) {
      console.warn(`[Icon] No icon registered for "${name}"`)
    }
    return null
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {content}
    </svg>
  )
}
