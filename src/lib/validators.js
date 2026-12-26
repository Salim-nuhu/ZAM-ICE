// ---------------------------------------------------------------------------
// VALIDATORS
//
// Three small checks, shared by both forms so the rules cannot drift apart.
//
// Each one returns true or false, and the form decides what to SAY. That split
// matters: the rule "a phone number must be 7-15 digits" is technical and
// belongs here, while the sentence "Please give a phone number we can reach you
// on" is copy, and belongs next to the field it sits under.
// ---------------------------------------------------------------------------

// Has something been typed? Used for every required field.
export const isFilled = (value) => String(value ?? '').trim().length > 0

// Deliberately loose. A strict email pattern rejects real addresses, and the
// only true test of an email is sending to it.
export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value ?? '').trim())

// Ghanaian numbers get written as "024 000 0000", "+233 24 000 0000" or
// "0240000000". So we strip every separator a person might type - spaces,
// brackets, dashes and the leading plus - and then just count the digits. That
// accepts all of the above and still rejects "abc" or a half-typed number.
export const isPhone = (value) => /^\d{7,15}$/.test(String(value ?? '').replace(/[\s()+-]/g, ''))
