import { Link } from 'react-router-dom'

// ---------------------------------------------------------------------------
// BUTTON
//
// One component, three possible rendered elements:
//   <Button to="/contact">     -> a React Router <Link>  (navigates in-app)
//   <Button href="tel:...">    -> a plain <a>            (leaves the app)
//   <Button onClick={...}>     -> a real <button>        (submits, toggles, etc.)
//
// This matters for accessibility: a link that looks like a button must still be
// a link, so that "open in new tab" and "copy link address" work, and a button
// that does something must not be a link, so screen readers announce "button".
// We choose the element from the props, so you cannot get it wrong by accident.
//
// SIZING: every size has a minimum height of 44px. That is the minimum
// comfortable touch target recommended for phones (Apple asks for 44pt, Google
// for 48dp). `min-h` rather than a fixed `h` means a long label wraps and grows
// instead of being clipped.
//
// VARIANTS:
//   primary   navy on white  - the main action on a page
//   secondary aqua           - a supporting action, used sparingly
//   outline   bordered white - the quieter of a pair of actions
//   ghost     text only      - low-priority, e.g. inside a card
//   community green          - only for ZAM Widows Impact Project content
//
// COLOUR NOTE: every variant takes its colours from tailwind.config.js. If the
// hover shade ever looks wrong, it is fixed there, not here.
// ---------------------------------------------------------------------------

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-inherit'

const VARIANTS = {
  primary: 'bg-zam-navy text-white shadow-soft hover:bg-zam-navy/90 active:scale-[0.98]',
  secondary: 'bg-zam-aqua text-zam-navy shadow-soft hover:bg-zam-aqua/85 active:scale-[0.98]',
  outline: 'border border-zam-navy/20 bg-white text-zam-navy hover:border-zam-navy/40 hover:bg-zam-ice',
  ghost: 'text-zam-navy hover:bg-zam-ice',
  community: 'bg-zam-green text-white shadow-soft hover:bg-zam-green/90 active:scale-[0.98]',
}

const SIZES = {
  sm: 'min-h-[44px] px-4 text-sm',
  md: 'min-h-[44px] px-5 text-sm sm:text-base',
  lg: 'min-h-[52px] px-7 text-base',
}

export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...rest
}) {
  const classes = [
    BASE,
    VARIANTS[variant] ?? VARIANTS.primary,
    SIZES[size] ?? SIZES.md,
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button type={rest.type ?? 'button'} className={classes} {...rest}>
      {children}
    </button>
  )
}
