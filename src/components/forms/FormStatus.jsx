import { useEffect, useRef } from 'react'
import Icon from '../ui/Icon.jsx'
import Button from '../ui/Button.jsx'

// ---------------------------------------------------------------------------
// FORM STATUS - the panel shown once a form has been sent, or has failed.
//
// There are only two outcomes worth a panel, and each one is a different colour
// and a different job:
//
//   success  green, with a tick. Confirms the message arrived and tells the
//            visitor what happens next - silence after pressing Send is the
//            single most common reason people submit a form twice.
//
//   error    red, with a warning. Says plainly that nothing was sent and offers
//            a way to try again, plus the phone number as a fallback, because if
//            the network dropped they may still want to order today.
//
// THE ANNOUNCEMENT PROBLEM
// A screen reader user who presses Send gets no feedback from sight alone. Two
// things fix that here:
//
//   `role="alert"` on the error panel - the browser announces content the moment
//   it is inserted. Errors deserve that interruption.
//
//   Focus moved onto the panel when it appears (via the effect below). Success
//   is less urgent, so instead of interrupting we move the cursor there and let
//   it be read in place. `tabIndex={-1}` makes a plain <div> focusable without
//   adding it to the Tab order - a keyboard user tabbing through the page will
//   never land on it, but we can send focus to it programmatically.
//
// Props:
//   status       - 'success' or 'error'
//   title        - the heading of the panel
//   message      - the supporting paragraph
//   onReset      - success: "Send another enquiry"
//   onRetry      - error: "Try again", puts the form back
// ---------------------------------------------------------------------------

const TONES = {
  success: {
    card: 'border-zam-green/40 bg-zam-green/5',
    icon: 'bg-zam-green/15 text-zam-green',
    iconName: 'check',
    title: 'text-zam-navy',
  },
  error: {
    card: 'border-zam-red/40 bg-zam-red/5',
    icon: 'bg-zam-red/10 text-zam-red',
    iconName: 'alert',
    title: 'text-zam-navy',
  },
}

export default function FormStatus({
  status,
  title,
  message,
  resetLabel = 'Send another enquiry',
  retryLabel = 'Try again',
  onReset,
  onRetry,
}) {
  const panelRef = useRef(null)
  const tone = TONES[status] ?? TONES.success

  useEffect(() => {
    // Move the reading position to the panel as soon as it appears.
    panelRef.current?.focus()
  }, [status])

  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      // Alerts are announced immediately; a success message is polite - it waits
      // for the screen reader to finish whatever it is saying first.
      role={status === 'error' ? 'alert' : 'status'}
      className={`rounded-card border p-6 sm:p-8 ${tone.card}`}
    >
      <span className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${tone.icon}`}>
        <Icon name={tone.iconName} className="h-6 w-6" />
      </span>

      <h3 className={`mt-4 text-xl ${tone.title}`}>{title}</h3>
      <p className="mt-3 max-w-prose text-sm leading-relaxed text-zam-muted sm:text-base">{message}</p>

      {/* The retry / reset button. Only one of these is ever passed in. */}
      {onReset || onRetry ? (
        <div className="mt-6">
          {onReset ? (
            <Button onClick={onReset} variant="outline">
              {resetLabel}
            </Button>
          ) : null}
          {onRetry ? (
            <Button onClick={onRetry} variant="outline">
              <Icon name="arrowRight" className="h-4 w-4" />
              {retryLabel}
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
