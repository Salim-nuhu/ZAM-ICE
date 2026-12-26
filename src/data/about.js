// ---------------------------------------------------------------------------
// ABOUT - the company story
//
// Written only from what Zam Pac has told us. There is no founding date, no
// staff count, no production figure and no certification number in this file,
// because none of those have been supplied. Guessing them on a page whose whole
// job is to earn trust would do the opposite.
//
// FOUR PLACEHOLDERS live in this file. Each renders on the page as a clearly
// marked bracketed gap rather than invented text:
//
//   facts[?].value          -> [YEAR FOUNDED]
//   missionVision.mission   -> [MISSION STATEMENT]
//   missionVision.vision    -> [VISION STATEMENT]
//   ceoMessage.paragraphs   -> [MESSAGE FROM ALHAJI ABDUL AZIZ KHALID]
//
// To publish the real words: replace the bracketed string, then set the matching
// `isPlaceholder` flag to false. The "Text to be supplied" badge disappears on
// its own - no component needs editing.
//
// A mission statement is the company's own sentence about itself. Writing one on
// Zam Pac's behalf would be us inventing the company's voice, so we do not. Same
// for the CEO's message: those are his words to give.
// ---------------------------------------------------------------------------

export const about = {
  intro:
    'Zam Pac Company Limited is a Ghanaian packaged water manufacturer. We produce ZAM Ice Natural Mineral Water at our facility in the Teiman-Abokobi corridor of Greater Accra, for households, retailers and events.',

  story: {
    heading: 'From sachet water to an automated bottling line',
    paragraphs: [
      'ZAM Ice is made at Teiman, in the Abokobi corridor of Greater Accra. We supply two formats from the same site: sachet water, sold in bags for family use and market stalls, and bottled mineral water for shops, offices, conferences and events.',
      'In May 2026 we commissioned an ultramodern bottling line at the facility. Bottle washing, multi-stage purification, filling, capping, labelling and shrink-wrapping now run as a single automated process, under the hygiene and quality standards we apply across production. Fewer points where the product is handled by hand means a more consistent result from one bottle to the next.',
      'In June 2026 the bottled range was unveiled at Madina Market by our founder and CEO, Alhaji Abdul Aziz Khalid. Alongside that launch we began the ZAM Widows Impact Project, working with widows in the communities around the facility.',
    ],
  },

  // The quick-reference list under the story. Every row is either a supplied
  // fact or a bracketed placeholder - nothing in between.
  facts: [
    { label: 'Facility', value: 'Teiman, Greater Accra, Ghana' },
    { label: 'Brand', value: 'ZAM Ice Natural Mineral Water' },
    { label: 'Products', value: 'Sachet water and bottled mineral water' },
    { label: 'Serves', value: 'Households, retailers, offices and events' },
    { label: 'Bottling line', value: 'Commissioned May 2026' },
    { label: 'Founded', value: '[YEAR FOUNDED]' },
  ],

  missionVision: {
    isPlaceholder: true,
    mission: '[MISSION STATEMENT]',
    vision: '[VISION STATEMENT]',
  },

  ceoMessage: {
    isPlaceholder: true,
    paragraphs: ['[MESSAGE FROM ALHAJI ABDUL AZIZ KHALID]'],
  },
}
