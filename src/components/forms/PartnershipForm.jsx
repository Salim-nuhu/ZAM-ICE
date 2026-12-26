import FormField from './FormField.jsx'
import FormStatus from './FormStatus.jsx'
import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import { useForm } from '../../hooks/useForm.js'
import { isEmail, isFilled, isPhone } from '../../lib/validators.js'
import { sendPartnership } from '../../lib/api.js'
import { partnershipInterests } from '../../data/community.js'
import { site } from '../../data/site.js'

// ---------------------------------------------------------------------------
// PARTNERSHIP FORM - the "Partner with Us" form on the Community page.
//
// It is deliberately a near-twin of the enquiry form on the Contact page: same
// field component, same validator file, same hook, same success and error
// panels. Two forms that behave differently is a support problem waiting to
// happen, so they share everything except the questions they ask.
//
// WHERE THIS GOES WHEN IT IS SUBMITTED
// The same place as the enquiry form - nowhere yet. `sendPartnership` in
// src/lib/api.js logs the payload and reports success, so the flow can be built
// and tested now. Set `API_ENDPOINT` in that file when a real endpoint exists
// and this form will send to it with no changes here.
//
// THE GREEN BUTTON
// `variant="community"` is the one button style reserved for the ZAM Widows
// Impact Project, per the brief. Using it here and nowhere else is what makes
// the community pages feel like a distinct part of the site.
// ---------------------------------------------------------------------------

export default function PartnershipForm() {
  const initialValues = {
    name: '',
    phone: '',
    email: '',
    community: '',
    interest: partnershipInterests[0],
    message: '',
  }

  const validate = (values) => {
    const errors = {}

    if (!isFilled(values.name)) {
      errors.name = 'Please tell us your name.'
    }

    if (!isFilled(values.phone)) {
      errors.phone = 'Please give us a phone number so we can reach you.'
    } else if (!isPhone(values.phone)) {
      errors.phone = 'That does not look like a phone number. Try 024 000 0000.'
    }

    if (isFilled(values.email) && !isEmail(values.email)) {
      errors.email = 'That email address looks incomplete.'
    }

    return errors
  }

  const onSubmit = (values) => sendPartnership(values)

  const { values, errors, status, submitError, handleChange, handleSubmit, reset } = useForm({
    initialValues,
    validate,
    onSubmit,
  })

  if (status === 'success') {
    return (
      <FormStatus
        status="success"
        title="Thank you - we have your details"
        message={
          <>
            A member of the ZAM Widows Impact Project team will contact you to talk through the next
            steps. If you would rather speak to someone now, call{' '}
            <span className="font-semibold text-zam-navy">{site.contact.phone}</span>.
          </>
        }
        resetLabel="Send another enquiry"
        onReset={reset}
      />
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {status === 'error' ? (
        <FormStatus
          status="error"
          title="We could not send your details"
          message={
            <>
              {submitError} Everything you typed is still below, so please try again - or call us on{' '}
              <span className="font-semibold text-zam-navy">{site.contact.phone}</span>.
            </>
          }
        />
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="partner-name"
          name="name"
          label="Your name"
          autoComplete="name"
          placeholder="e.g. Auntie Adjoa"
          required
          value={values.name}
          onChange={handleChange}
          error={errors.name}
        />

        <FormField
          id="partner-phone"
          name="phone"
          type="tel"
          label="Phone or WhatsApp"
          autoComplete="tel"
          inputMode="tel"
          placeholder="024 000 0000"
          required
          value={values.phone}
          onChange={handleChange}
          error={errors.phone}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="partner-email"
          name="email"
          type="email"
          label="Email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
          hint="Optional. Phone is enough if you prefer."
        />

        <FormField
          id="partner-community"
          name="community"
          label="Your community or town"
          placeholder="e.g. Teiman, Madina, Abokobi"
          value={values.community}
          onChange={handleChange}
          error={errors.community}
        />
      </div>

      <FormField
        as="select"
        id="partner-interest"
        name="interest"
        label="How would you like to work with us?"
        options={partnershipInterests}
        value={values.interest}
        onChange={handleChange}
        error={errors.interest}
      />

      <FormField
        as="textarea"
        id="partner-message"
        name="message"
        label="Tell us a little about yourself"
        rows={4}
        placeholder="For example: what you already sell, and what support would help you most."
        value={values.message}
        onChange={handleChange}
        error={errors.message}
      />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" variant="community" disabled={status === 'submitting'}>
          {status === 'submitting' ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Sending...
            </>
          ) : (
            <>
              Send partnership enquiry
              <Icon name="arrowRight" className="h-4 w-4" />
            </>
          )}
        </Button>

        <p className="text-xs leading-relaxed text-zam-muted sm:max-w-xs">
          Your details go only to the ZAM Widows Impact Project team.
        </p>
      </div>
    </form>
  )
}
