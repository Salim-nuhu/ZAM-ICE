import { whyZam } from '../../data/whyZam.js'
import Container from '../ui/Container.jsx'
import Card from '../ui/Card.jsx'
import Icon from '../ui/Icon.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import WaveDivider from '../ui/WaveDivider.jsx'

// ---------------------------------------------------------------------------
// WHY ZAM ICE - four trust cards.
//
// One column on a phone, two on a tablet, four across from 1024px. The card text
// comes from src/data/whyZam.js, so the copy can be edited without touching this
// file.
//
// The cards are wrapped in <li> inside a <ul>, because that is what they are: a
// list of four reasons. A screen reader then announces "list, four items", which
// tells the visitor up front how many points are coming.
//
// `delay={index * 80}` staggers the reveal left to right. 80ms apart keeps the
// row feeling like one movement rather than four separate ones.
//
// ---------------------------------------------------------------------------
// WHY THESE CARDS ARE DRESSED UP
//
// Four identical white boxes on a white page is the plainest thing a section can
// be, and this is the section that has to earn the visitor's trust. So each card
// now carries three small additions:
//
//   * a hairline aqua-to-navy rule across the top edge, which gives the row a
//     shared "roofline" and stops the cards floating;
//   * a large ghosted number in the corner, so the four reasons read as a count
//     rather than as four unrelated claims;
//   * a filled gradient icon chip, which is far more visible than the flat pale
//     square it replaces.
//
// All three are decorative. The number is hidden from screen readers because the
// list already announces "four items" - repeating it would be noise.
//
// The section background fades from white to pale ice on the way down, which is
// the colour of the wave and of the section below it. Nothing here is a new
// colour: it is the same palette, used with a bit more confidence.
// ---------------------------------------------------------------------------

export default function WhyZam() {
  return (
    <section id="why-zam" className="bg-gradient-to-b from-white via-white to-zam-ice">
      <Container className="pb-10 pt-14 lg:pb-14 lg:pt-20">
        <SectionHeading
          eyebrow="Why ZAM Ice"
          title="Four things our customers check before they order"
          description="Whether you are buying a single bag for the house or a full consignment for a shop, the same questions matter: is it clean, is it handled properly, is it affordable, and will it arrive when you need it."
        />

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyZam.map((item, index) => (
            <Reveal as="li" key={item.id} delay={index * 80} className="h-full">
              <Card className="relative h-full overflow-hidden">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-zam-aqua to-zam-navy/50"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-4 font-display text-4xl font-bold leading-none text-zam-aqua/20"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-zam-aqua to-zam-navy text-white shadow-soft">
                  <Icon name={item.icon} />
                </span>

                <h3 className="mt-4 text-lg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zam-muted">{item.description}</p>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Container>

      <WaveDivider colour="ice" />
    </section>
  )
}
