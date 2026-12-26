// ---------------------------------------------------------------------------
// PRODUCTS
//
// Two products: sachet water and bottled mineral water.
//
// SIZES come straight from the product artwork (the 500 ml label and the
// bottle pair showing 500 ml and 750 ml), so they are safe to publish.
// HOW MANY PER BAG / PER PACK is still a placeholder - Zam Pac has not told
// us yet, so those two lines stay in [SQUARE BRACKETS] until they do.
//
// Why a separate file? The Products page and the Home product showcase both
// read this list, so adding a third product later means editing one array.
// ---------------------------------------------------------------------------

export const products = [
  {
    id: 'sachet-water',
    name: 'ZAM Ice Sachet Water',
    format: 'Sachet',
    // One short line for cards, one longer paragraph for the product page.
    summary: 'Purified sachet water for households, market traders and small shops.',
    description:
      'Sealed sachets of ZAM Ice Natural Mineral Water, produced on the same automated line as our bottled water. Sold in bags, which makes them the practical choice for family use, drinking water at market stalls, and everyday retail.',
    packSizes: ['500 ml sachet', '[NUMBER] sachets per bag'],
    bestFor: ['Households', 'Retailers', 'Market traders'],
    image: '/images/product-sachet.jpg',
    // `imageAlt` is read aloud by screen readers, so describe what is in the photo.
    imageAlt: 'A sealed ZAM Ice Natural Mineral Water sachet resting on a wet surface',
    featured: true,
  },
  {
    id: 'bottled-water',
    name: 'ZAM Ice Bottled Mineral Water',
    format: 'Bottled',
    summary: 'Bottled mineral water for retail shelves, offices, conferences and events.',
    description:
      'Bottled ZAM Ice Natural Mineral Water from our ultramodern bottling line at Teiman - washed, purified, filled, capped, labelled and shrink-wrapped automatically. Suited to shops, offices, functions and events of any size.',
    packSizes: ['500 ml bottle', '750 ml bottle'],
    bestFor: ['Retailers', 'Offices', 'Events and functions'],
    image: '/images/product-bottled.jpg',
    imageAlt: 'A 500 ml and a 750 ml bottle of ZAM Ice Natural Mineral Water standing side by side',
    featured: true,
  },
]
