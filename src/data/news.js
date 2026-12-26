// ---------------------------------------------------------------------------
// NEWS
//
// Two real items so far: the May 2026 commissioning of the bottling line, and
// the June 2026 Madina Market launch. Both are rendered on the Home page and
// listed on the News section of that page.
//
// `slug` is used later if you want each story to have its own page at
// /news/<slug>. Until then, the cards link to the Home News section.
// ---------------------------------------------------------------------------

export const news = [
  {
    id: 'bottling-line-commissioned',
    slug: 'bottling-line-commissioned',
    date: 'May 2026',
    dateTime: '2026-05',
    category: 'Facility',
    title: 'Ultramodern bottling line commissioned at Teiman',
    excerpt:
      'Zam Pac Company Limited commissioned a new automated bottling line at its Teiman facility, bringing the whole process under one roof.',
    body: [
      'The new line at Teiman carries each bottle through washing, multi-stage purification, filling, capping, labelling and shrink-wrapping automatically.',
      'Automating the sequence means fewer points where the product is handled by hand, and a more consistent result from one bottle to the next.',
      'The line operates under the hygiene and quality standards the company applies across production.',
    ],
    image: '/images/launch-unveiling.jpg',
    imageAlt: 'The ZAM Ice team unveiling the bottled water line under a ZAM Ice canopy',
  },
  {
    id: 'madina-market-launch',
    slug: 'madina-market-launch',
    date: 'June 2026',
    dateTime: '2026-06',
    category: 'Launch',
    title: 'Bottled water line unveiled at Madina Market',
    excerpt:
      'ZAM Ice bottled water was introduced to traders and shoppers at Madina Market, presented by the founder and CEO Alhaji Abdul Aziz Khalid.',
    body: [
      'The bottled range was unveiled at Madina Market, giving traders and customers their first look at ZAM Ice in bottles alongside the sachet water already familiar in the area.',
      'The same event saw the launch of the ZAM Widows Impact Project, which works with widows in the surrounding communities.',
    ],
    image: '/images/madina-launch.jpg',
    imageAlt: 'The ZAM Ice team with crates of bottled water at the Madina Market launch',
  },
]
