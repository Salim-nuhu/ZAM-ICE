// ---------------------------------------------------------------------------
// API - THE ONE PLACE THAT SENDS FORM SUBMISSIONS
//
// THERE IS NO BACKEND YET, and this file says so out loud rather than pretending.
//
//   API_ENDPOINT is null   ->  nothing is sent anywhere. The payload is logged
//                              to the browser console, and the form reports
//                              success WITH a visible "Demo only" notice on the
//                              page. That combination is deliberate: it means a
//                              form that looks like it works but sends nothing
//                              cannot be put live by accident.
//
//   API_ENDPOINT is a URL   ->  every form POSTs its JSON there, and the demo
//                               notice disappears by itself. No component changes.
//
// >>> WHERE TO PUT THE REAL ENDPOINT <<<
//
//   Formspree          https://formspree.io/f/xxxxxxxx        (no server to run)
//   Netlify Forms      /.netlify/functions/                    (if hosted there)
//   Google Apps Script https://script.google.com/macros/s/xxx/exec
//   Your own API       https://api.zampac.com/                 (see the note below)
//
// All four accept a plain JSON POST, which is exactly what `post()` sends.
//
// NOTE ON THE PATH: the two functions at the bottom append their own path, so
// the order form posts to `<API_ENDPOINT>/enquiry` and the partnership form to
// `<API_ENDPOINT>/partnership`. If your service expects one flat URL for
// everything, put that full URL in API_ENDPOINT and delete the `/enquiry` and
// `/partnership` suffixes on the two exported functions.
//
// WHAT EACH FORM SENDS
//   sendEnquiry      name, phone, email, enquiryType, product, message
//   sendPartnership  name, phone, email, community, interest, message
// Both also carry `submittedAt`, an ISO timestamp added below, so you know when
// the enquiry arrived even if the receiving service does not time-stamp it.
// ---------------------------------------------------------------------------

const API_ENDPOINT = null

// How long the pretend request takes while there is no backend. Long enough to
// see the "Sending..." state, short enough not to be annoying.
const DEMO_DELAY_MS = 900

async function post(path, payload) {
  const body = { ...payload, submittedAt: new Date().toISOString() }

  if (!API_ENDPOINT) {
    console.info(
      `[api] No API_ENDPOINT is configured, so nothing was sent.\n` +
        `This is the payload that would have been POSTed to "${path}":`,
      body,
    )
    await new Promise((resolve) => setTimeout(resolve, DEMO_DELAY_MS))
    return { ok: true, simulated: true }
  }

  const response = await fetch(`${API_ENDPOINT}/${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    // The form catches this and shows a human message, so the status code is
    // only for us, in the console.
    throw new Error(`${path} request failed with status ${response.status}`)
  }

  return { ok: true, simulated: false }
}

export const sendEnquiry = (payload) => post('enquiry', payload)

export const sendPartnership = (payload) => post('partnership', payload)
