import { useCallback, useState } from 'react'

// ---------------------------------------------------------------------------
// useForm - all of the wiring a form needs, in one place.
//
// Every form on this site does the same six things, so writing them once means
// the enquiry form and the partnership form behave identically:
//
//   1. remember what the visitor has typed      -> `values`
//   2. show a message under a field they got wrong -> `errors`
//   3. know whether we are idle, sending, done or broken -> `status`
//   4. update a value as they type               -> `handleChange`
//   5. check everything, then send it            -> `handleSubmit`
//   6. start again after success                 -> `reset`
//
// WHY A HOOK RATHER THAN A LIBRARY
// Formik and React Hook Form are excellent, but they are another download and
// another thing to keep updated. This site has two forms and six fields. Twenty
// lines of plain React is easier to read, easier to debug, and adds nothing to
// the bundle the visitor has to fetch over a mobile connection.
//
// THE `status` VALUE IS THE IMPORTANT BIT
// It is a single word, and it can only ever be one of five:
//
//   'idle'        waiting for the visitor - the normal state
//   'invalid'     they pressed Send and something needs fixing (see `errors`)
//   'submitting'  the request is in flight - buttons are disabled
//   'success'     it arrived - we show a confirmation instead of the form
//   'error'       the request itself failed - we show a retry message
//
// From that one word we know which of the three panels to draw, and whether the
// Send button should be greyed out. Without it you end up with three booleans
// (`isSending`, `isDone`, `hasFailed`) that can contradict each other.
//
// WHY ERRORS CLEAR AS YOU TYPE
// Nothing is more annoying than fixing a field and still seeing the red message.
// `handleChange` clears the error for the field being edited - and only that
// field, so the other mistakes stay visible until they are dealt with.
//
// Usage:
//   const form = useForm({ initialValues, validate, onSubmit })
// ---------------------------------------------------------------------------

export function useForm({ initialValues, validate, onSubmit }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  // Set only when the request itself fails, e.g. the network is down.
  const [submitError, setSubmitError] = useState('')

  const handleChange = useCallback((event) => {
    const { name, value } = event.target

    setValues((previous) => ({ ...previous, [name]: value }))

    // Clear this field's error, leave every other one alone.
    setErrors((previous) => {
      if (!previous[name]) return previous
      const next = { ...previous }
      delete next[name]
      return next
    })
  }, [])

  // Some fields (the "order type" chips) are set by a click, not by typing, so
  // they need a way to write a value directly.
  const setFieldValue = useCallback((name, value) => {
    setValues((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => {
      if (!previous[name]) return previous
      const next = { ...previous }
      delete next[name]
      return next
    })
  }, [])

  const handleSubmit = useCallback(
    async (event) => {
      if (event) event.preventDefault()

      // 1. Check every field before sending anything.
      const found = validate ? validate(values) : {}
      setErrors(found)

      if (Object.keys(found).length > 0) {
        setStatus('invalid')
        // Focus the first field with a problem. On a phone the keyboard opens
        // straight onto the thing that needs fixing, so the visitor is not left
        // hunting for the red text further down the page.
        //
        // We look the field up by name from the form element itself rather than
        // searching for aria-invalid in the DOM: React has not re-rendered yet,
        // so aria-invalid still carries the *previous* set of errors.
        const firstBadFieldName = Object.keys(found)[0]
        event?.target?.elements?.[firstBadFieldName]?.focus?.()
        return
      }

      // 2. Everything is valid - send it.
      setStatus('submitting')
      setSubmitError('')

      try {
        await onSubmit(values)
        setStatus('success')
      } catch (error) {
        // The validation passed, so this is a failure of the request itself:
        // no internet, server down, or the endpoint is not configured yet.
        setStatus('error')
        setSubmitError(error?.message ?? 'We could not send your message.')
      }
    },
    [values, validate, onSubmit],
  )

  // Put the form back to how it started - used by "Send another enquiry".
  const reset = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setStatus('idle')
    setSubmitError('')
  }, [initialValues])

  return {
    values,
    errors,
    status,
    submitError,
    handleChange,
    handleSubmit,
    setFieldValue,
    reset,
  }
}
