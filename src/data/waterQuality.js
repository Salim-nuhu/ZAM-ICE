// ---------------------------------------------------------------------------
// WATER QUALITY
//
// Every figure below is copied from the ZAM Ice 500 ml label artwork, which is
// the only trustworthy source we have for it. Nothing here is estimated,
// rounded or invented, and nothing has been added that is not printed on the
// pack.
//
// If Zam Pac ever prints a new label, this is the one place to update - the
// Water Quality section on the Home page reads the list, it does not hard-code
// any of the numbers.
// ---------------------------------------------------------------------------

export const waterQuality = {
  // Printed on the label, beside the Ghana Standards Authority mark.
  bestBefore: '3 months after date of manufacture',

  // Printed under "Storage information" on the label.
  storage: [
    'Store in a clean, dry place, free from offensive odour.',
    'Do not expose to direct sunlight.',
  ],

  // Printed under "Mineral content". `unit` is left off pH on purpose, because
  // pH is a value on its own scale rather than a measurement in mg/L.
  minerals: [
    { id: 'ph', label: 'pH', value: '6.64' },
    { id: 'magnesium', label: 'Magnesium', value: '0.360', unit: 'mg/L' },
    { id: 'calcium', label: 'Calcium', value: '0.160', unit: 'mg/L' },
    { id: 'chloride', label: 'Chloride', value: '1.99', unit: 'mg/L' },
    { id: 'sodium', label: 'Sodium', value: '2.20', unit: 'mg/L' },
    { id: 'potassium', label: 'Potassium', value: '0.300', unit: 'mg/L' },
    { id: 'iron', label: 'Iron', value: '< 0.01', unit: 'mg/L' },
  ],
}
