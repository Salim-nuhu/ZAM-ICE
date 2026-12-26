// ---------------------------------------------------------------------------
// ZAM WIDOWS IMPACT PROJECT
//
// Three pillars, as launched in June 2026. Community content is the one place
// the green (#2E9E6B) accent is allowed, which is why this file drives the
// "green" section on the Home page and the whole Community page.
//
// These pillars describe what the project does. Do not add beneficiary counts,
// figures or success stories until Zam Pac supplies real ones.
// ---------------------------------------------------------------------------

export const widowsProject = {
  name: 'ZAM Widows Impact Project',
  launched: 'June 2026',
  intro:
    'When ZAM Ice bottled water was unveiled at Madina Market, Zam Pac launched the ZAM Widows Impact Project alongside it - a commitment to widows in the communities around our Teiman facility.',
  pillars: [
    {
      id: 'distribution',
      icon: 'partners',
      title: 'Product distribution partnerships',
      description:
        'Widows are brought in as distribution partners, so they can earn from selling ZAM Ice water in their own communities.',
    },
    {
      id: 'education',
      icon: 'book',
      title: 'Business education',
      description:
        'Practical guidance on running a small water business - keeping records, managing stock and pricing an order fairly.',
    },
    {
      id: 'market-support',
      icon: 'store',
      title: 'Market support',
      description:
        'Help with finding and holding on to customers, and with the day-to-day demands of selling in a busy market.',
    },
  ],
  // Placeholder for anything Zam Pac wants to say publicly about results.
  // Left empty on purpose - we do not publish numbers we have not been given.
  impactNote: null,
}

// The Community page form submits these, and the "I am enquiring about" field
// on the Contact form offers the same list.
export const partnershipInterests = [
  'Product distribution partnership',
  'Business education',
  'Market support',
  'Something else',
]
