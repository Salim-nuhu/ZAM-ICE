// ---------------------------------------------------------------------------
// OUR PROCESS - the automated line at Teiman.
//
// These are the six stages named on the commissioning of the ultramodern
// bottling line. They are rendered as a vertical timeline on mobile and a
// horizontal stepped timeline on desktop.
//
// `icon` is a key looked up by src/components/ui/Icon.jsx.
// ---------------------------------------------------------------------------

export const processSteps = [
  {
    id: 'washing',
    step: 1,
    icon: 'wash',
    title: 'Bottle washing',
    description: 'Every bottle is washed before it moves on to be filled.',
  },
  {
    id: 'purification',
    step: 2,
    icon: 'filter',
    title: 'Multi-stage purification',
    description: 'Water is purified through several stages to give a consistent, clean taste.',
  },
  {
    id: 'filling',
    step: 3,
    icon: 'droplet',
    title: 'Filling',
    description: 'Each container is filled to its marked volume automatically.',
  },
  {
    id: 'capping',
    step: 4,
    icon: 'cap',
    title: 'Capping',
    description: 'Caps are sealed onto the bottles straight away, closing the water off from the air.',
  },
  {
    id: 'labelling',
    step: 5,
    icon: 'label',
    title: 'Labelling',
    description: 'The ZAM Ice label is applied to every bottle with the volume and product name.',
  },
  {
    id: 'wrapping',
    step: 6,
    icon: 'package',
    title: 'Shrink-wrapping',
    description: 'Bottles are bundled and shrink-wrapped, ready for delivery to shops and events.',
  },
]
