import { useMemo } from 'react'
import FormField from './FormField.jsx'
import FormStatus from './FormStatus.jsx'
import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import { useForm } from '../../hooks/useForm.js'
import { isEmail, isFilled, isPhone } from '../../lib/validators.js'
import { sendEnquiry } from '../../lib/api.js'
import { products } from '../../data/products.js'
import { site } from '../../data/site.js'

// ---------------------------------------------------------------------------
// ENQUIRY FORM - the order and question form on the Contact page.
//
// WHERE THIS GOES WHEN IT IS SUBMITTED
// Nowhere yet - and that is deliberate. There is no backend for this site, so
// `src/lib/api.js` logs the payload and resolves successfully, which lets us
// build and test the whole experience (validation, loading, success, failure)
// before any server exists. When Zam Pac is ready, you set `API_ENDPOINT` in
// that one file and every form on the site starts sending for real. Nothing in
// this component needs to change.
//
// See the comment block at the top of src/lib/api.js for the four practical
// options (Formspree, Netlify Forms, a Google Apps Script web app, or Zam Pac's
// own API) and what each one needs.
//
// THE `defaultProduct` PROP
// The "Enquire about sachet water" buttons on the Home page and the Products
// page link to /contact?product=sachet-water. The Contact page reads that from
// the URL and passes it in here, so the visitor lands with the dropdown already
// set to the product they clicked. They can still change it.
//
// VALIDATION
// Rules live in src/lib/validators.js so both forms check phone numbers the same
// way. Validation runs on submit rather than on every keystroke: telling someone
// their email is invalid while they are halfway through typing it is unhelpful.
// Once a field has been flagged, the error clears as soon as they correct it.
// ---------------------------------------------------------------------------

const PRODUCT_OPTIONS = [
  ...products.map((product) => ({ value: product.id, label: product.name })),
  { value: 'both', label: 'Both sachet and bottled water' },
  { value: 'unsure', label: 'Not sure yet - please advise' },
]

const ORDER_TYPES = [
  'Bulk order',
  'Retail supply',
  'Event or function supply',
  'Distributor enquiry',
  'General question',
]

export default function EnquiryForm({ defaultProduct = 'unsure' }) {
  // The value the select should start on. If someone lands here with an unknown
  // ?product= value we fall back to "Not sure yet" rather than rendering a
  // dropdown with nothing selected.
  const initialProduct = PRODUCT_OPTIONS.some((option) => option.value === defaultProduct)
    ? defaultProduct
    : 'unsure'

  const initialValues = useMemo(
    () => ({
      name: '',
      phone: '',
      email: '',
      product: initialProduct,
      orderType: ORDER_TYPES[0],
      quantity: '',
      message: '',
    }),
    [initialProduct],
  )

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

    // Email is optional - many customers will phone instead, and refusing an
    // order because they have no email address would lose us the sale.
    if (isFilled(values.email) && !isEmail(values.email)) {
      errors.email = 'That email address looks incomplete.'
    }

    return errors
  }

  const onSubmit = (values) => sendEnquiry(values)

  const form = useForm({ initialValues, validate, onSubmit })
  const { values, errors, status, submitError, handleChange, handleSubmit, reset } = form

  if (status === 'success') {
    return (
      <FormStatus
        status="success"
        title="Thank you - your enquiry has been sent"
        message={
          <>
            We have your details and the ZAM Ice team will be in touch. If your order is urgent, calling
            us on{' '}
            <span className="font-semibold text-zam-navy">{site.contact.phone}</span> is the quickest
            way to reach us.
          </>
        }
        onReset={reset}
      />
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* If the request itself failed, say so at the top of the form, where the
          visitor's eye already is, rather than at the bottom near the button. */}
      {status === 'error' ? (
        <FormStatus
          status="error"
          title="We could not send your message"
          message={
            <>
              {submitError} Nothing has been lost - your answers are still in the form below, so please
              try again, or call us on{' '}
              <span className="font-semibold text-zam-navy">{site.contact.phone}</span>.
            </>
          }
        />
      ) : null}

      <FormField
        id="enquiry-name"
        name="name"
        label="Your name"
        autoComplete="name"
        placeholder="e.g. Kwabena Mensah"
        required
        value={values.name}
        onChange={handleChange}
        error={errors.name}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="enquiry-phone"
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

        <FormField
          id="enquiry-email"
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
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          as="select"
          id="enquiry-product"
          name="product"
          label="Which product?"
          options={PRODUCT_OPTIONS}
          value={values.product}
          onChange={handleChange}
          error={errors.product}
        />

        <FormField
          as="select"
          id="enquiry-order-type"
          name="orderType"
          label="What is this about?"
          options={ORDER_TYPES}
          value={values.orderType}
          onChange={handleChange}
          error={errors.orderType}
        />
      </div>

      <FormField
        id="enquiry-quantity"
        name="quantity"
        label="Roughly how much do you need?"
        placeholder="e.g. 20 bags a week, or 500 bottles for an event"
        value={values.quantity}
        onChange={handleChange}
        error={errors.quantity}
        hint="A rough figure is fine. We will confirm exact quantities with you."
      />

      <FormField
        as="textarea"
        id="enquiry-message"
        name="message"
        label="Anything else we should know?"
        placeholder="Delivery area, preferred dates, or any question you have."
        value={values.message}
        onChange={handleChange}
        error={errors.message}
      />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" disabled={status === 'submitting'}>
          {status === 'submitting' ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Sending...
            </>
          ) : (
            <>
              Send enquiry
              <Icon name="arrowRight" className="h-4 w-4" />
            </>
          )}
        </Button>

        <p className="text-xs leading-relaxed text-zam-muted sm:max-w-xs">
          We only use your details to answer your enquiry. Nothing is shared with anyone else.
        </p>
      </div>
    </form>
  )
}
