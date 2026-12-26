import Icon from '../ui/Icon.jsx'

// ---------------------------------------------------------------------------
// FORM FIELD - a label, a control and a message, wired together properly.
//
// This is the single component behind every input, dropdown and textarea on the
// site. It exists so that the fiddly accessibility wiring is written once and
// can never be forgotten on one field:
//
//   <label for="phone">   tied to the control's id, so clicking the words
//                         "Phone number" puts the cursor inside the box. On a
//                         phone that matters - the label is a much bigger tap
//                         target than the input itself.
//
//   aria-describedby      points at the hint text and the error text. A screen
//                         reader reads them out as part of the field, so
//                         "Phone number, error: please enter a valid number" is
//                         announced in one go rather than as a stray sentence
//                         floating elsewhere on the page.
//
//   aria-invalid="true"   tells assistive technology the answer was rejected.
//                         It is set only when there is an error, never as "false".
//
//   required              the real HTML attribute, not just a red star. The
//                         browser and the screen reader both understand it.
//
// WHY `as` INSTEAD OF THREE COMPONENTS
// An <input>, a <select> and a <textarea> differ in about four lines. Three
// components would mean three copies of the label/error plumbing above, and the
// day we fix a bug in it we would fix it twice. `as` picks the element; the
// rest of the component stays shared.
//
// Props:
//   as       - 'input' (default), 'select' or 'textarea'
//   id       - REQUIRED. Must be unique on the page; also used to build the
//              ids of the hint and error text.
//   name     - the key this field writes into the form's `values` object.
//              Defaults to the id.
//   label    - the visible label text
//   hint     - optional grey line under the control, for format guidance
//   error    - optional message; its presence is what turns the field red
//   options  - for `as="select"`: an array of strings or {value,label} objects
// ---------------------------------------------------------------------------

const CONTROL_BASE =
  'mt-2 w-full min-h-[44px] rounded-2xl border bg-zam-ice/60 px-4 py-3 text-base text-zam-ink transition duration-200 placeholder:text-zam-muted/60 focus:bg-white focus-visible:ring-offset-0 focus-visible:ring-offset-white'

export default function FormField({
  as = 'input',
  id,
  name,
  label,
  hint,
  error,
  required = false,
  options = [],
  rows = 5,
  className = '',
  children,
  ...rest
}) {
  // Build the ids once so label, hint and error can all point at each other.
  const hintId = hint ? `${id}-hint` : null
  const errorId = error ? `${id}-error` : null
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined

  // Only ONE border and ONE ring colour class is emitted at a time. Writing
  // "border-zam-navy/20 border-zam-red" would be a trap: both are single-class
  // utilities of equal specificity, so whichever Tailwind happens to place last
  // in the stylesheet wins - not the one written last in the className string.
  const stateClasses = error
    ? 'border-zam-red focus-visible:ring-zam-red'
    : 'border-zam-navy/20 hover:border-zam-navy/35 focus-visible:ring-zam-aqua'

  const controlProps = {
    id,
    name: name ?? id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    className: `${CONTROL_BASE} ${stateClasses} ${className}`,
    ...rest,
  }

  let control
  if (as === 'select') {
    control = (
      <select {...controlProps}>
        {options.map((option) => {
          const value = typeof option === 'string' ? option : option.value
          const optionLabel = typeof option === 'string' ? option : option.label
          return (
            <option key={value} value={value}>
              {optionLabel}
            </option>
          )
        })}
      </select>
    )
  } else if (as === 'textarea') {
    control = <textarea rows={rows} {...controlProps} />
  } else {
    control = <input {...controlProps} />
  }

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-zam-navy">
        {label}
        {required ? (
          <>
            {/* Hidden from screen readers - the `required` attribute already
                announces the field as required, so saying it twice is noise. */}
            <span aria-hidden="true" className="ml-1 text-zam-red">
              *
            </span>
            <span className="sr-only"> (required)</span>
          </>
        ) : (
          <span className="ml-1 font-normal text-zam-muted">(optional)</span>
        )}
      </label>

      {hint ? (
        <p id={hintId} className="mt-1.5 text-xs leading-relaxed text-zam-muted">
          {hint}
        </p>
      ) : null}

      {control}

      {error ? (
        <p id={errorId} className="mt-2 flex items-start gap-1.5 text-sm font-medium text-zam-red">
          <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </p>
      ) : null}

      {children}
    </div>
  )
}
