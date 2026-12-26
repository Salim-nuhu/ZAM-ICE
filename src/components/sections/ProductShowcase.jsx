import { products } from '../../data/products.js'
import Container from '../ui/Container.jsx'
import Badge from '../ui/Badge.jsx'
import Button from '../ui/Button.jsx'
import Card from '../ui/Card.jsx'
import Icon from '../ui/Icon.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import WaveDivider from '../ui/WaveDivider.jsx'

// ---------------------------------------------------------------------------
// PRODUCT SHOWCASE - the two formats, side by side.
//
// THE SWIPE. On a phone the two cards sit in a horizontal strip that snaps as you
// swipe: `flex snap-x snap-mandatory overflow-x-auto`. From 640px up the same
// markup becomes an ordinary two-column grid (`sm:grid sm:grid-cols-2`) and the
// scrolling switches off.
//
// One list, two behaviours, no JavaScript. That matters because a
// scroll-and-snap strip already does the right thing with touch, trackpad, mouse
// wheel and keyboard arrow keys - the browser handles it for free, and there is
// no carousel library to load or keep updated.
//
// The strip scrolls *inside* the page column, so the page itself never gains a
// horizontal scrollbar.
//
// The card copy comes from src/data/products.js. The sizes shown under each
// summary come from the label artwork, so they are real; the "how many per bag"
// lines are still placeholders and read as such on purpose.
// ---------------------------------------------------------------------------

const FORMAT_ICONS = {
  Sachet: 'package',
  Bottled: 'droplet',
}

export default function ProductShowcase() {
  return (
    <section id="products" className="bg-zam-ice">
      <Container className="pb-10 pt-14 lg:pb-14 lg:pt-20">
        <SectionHeading
          eyebrow="Our products"
          title="Sachet water and bottled water"
          description="Two formats, one standard. Both are filled on the same automated line at our Teiman facility, for households, retailers and events."
          align="centre"
        />

        <ul className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0">
          {products.map((product, index) => (
            <Reveal
              as="li"
              key={product.id}
              delay={index * 100}
              // 82% wide on a phone, so the next card peeks in and signals
              // that the strip can be swiped.
              className="w-[82%] shrink-0 snap-center sm:w-auto"
            >
              <Card as="article" padded={false} className="flex h-full flex-col overflow-hidden">
                {/* The photograph sits in its own wrapper so the format badge
                    can be laid over it. A scrim along the bottom of the photo
                    keeps the card's edge from ending in a hard line. */}
                <div className="relative">
                  <SmartImage
                    src={product.image}
                    alt={product.imageAlt}
                    className="h-48 w-full object-cover sm:h-56 lg:h-64"
                    fallbackLabel={`${product.format} water photo`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-zam-navy/45 to-transparent"
                  />
                  <div className="absolute left-4 top-4">
                    <Badge tone="ice" size="md" icon={FORMAT_ICONS[product.format] ?? 'droplet'}>
                      {product.format}
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg">{product.name}</h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zam-muted">
                    {product.summary}
                  </p>

                  <ul className="mt-5 space-y-1.5">
                    {product.packSizes.map((size) => (
                      <li key={size} className="flex items-center gap-2 text-sm text-zam-navy">
                        <Icon name="droplet" className="h-4 w-4 shrink-0 text-zam-aqua" />
                        {size}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-zam-muted">
                    Best for
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {product.bestFor.map((use) => (
                      <li key={use}>
                        <Badge tone="outline">{use}</Badge>
                      </li>
                    ))}
                  </ul>

                  {/* `?product=` is picked up by the Contact page in Stage 6, so
                      the enquiry form opens with this product already selected. */}
                  <Button to={`/contact?product=${product.id}`} className="mt-6" fullWidth>
                    Enquire about {product.format.toLowerCase()} water
                  </Button>
                </div>
              </Card>
            </Reveal>
          ))}
        </ul>

        {/* A swipe hint, shown only on phones where the strip actually scrolls. */}
        <p className="mt-3 text-center text-sm text-zam-muted sm:hidden">
          Swipe to see the other format
        </p>
      </Container>

      <WaveDivider colour="white" />
    </section>
  )
}
