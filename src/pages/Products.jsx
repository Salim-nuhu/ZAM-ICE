import { usePageMeta } from '../hooks/usePageMeta.js'
import { products } from '../data/products.js'
import Container from '../components/ui/Container.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'
import SmartImage from '../components/ui/SmartImage.jsx'
import WaveDivider from '../components/ui/WaveDivider.jsx'
import OrderBanner from '../components/sections/OrderBanner.jsx'

// ---------------------------------------------------------------------------
// PRODUCTS
//
// Two bands:
//
//   1  Opening    pale ice  -> wave to white
//   2  Products   white     (no wave; the navy banner owns its own top wave)
//   3  Order banner  navy
//
// ONE ROW PER PRODUCT, and the rows alternate: photograph on the right, then
// photograph on the left. Left-right alternation is the cheapest way to make a
// list of two long items feel like a designed page rather than a stack.
//
// HOW THE ALTERNATION WORKS, and why it is done with CSS `order`:
// the text block is ALWAYS first in the markup, whatever the visual layout. So
// a screen reader - and Google - read the product's name and description before
// the photograph, on both rows. On desktop the `lg:order-1` / `lg:order-2`
// classes swap them visually for the second row only. Reading order and visual
// order are two different things, and this is how you keep them both right.
//
// Below `lg` the order classes do nothing, so both products stack in one column
// with the words first - which is what you want on a phone.
//
// WHERE THE ENQUIRY BUTTONS GO: each one links to /contact?product=<id>. The
// Home page's product cards already build the same link. Stage 6 is where the
// Contact form reads that `product` parameter and pre-selects the product, so
// until then the link simply opens the Contact page. Nothing here needs to
// change when that happens.
//
// PACK SIZES ARE STILL PLACEHOLDERS ("[NUMBER] sachets per bag"). You confirmed
// the label artwork shows 500 ml and 750 ml, but those have not been confirmed
// as the pack sizes to sell against, so they are not published as fact. Edit the
// `packSizes` arrays in src/data/products.js once Zam Pac confirms them.
// ---------------------------------------------------------------------------

export default function Products() {
  usePageMeta({
    title: 'Sachet and Bottled Water | ZAM Ice Products',
    description:
      'ZAM Ice sachet water and bottled mineral water from Teiman, Greater Accra. Pack sizes, best uses and bulk enquiries.',
  })

  return (
    <>
      {/* 1 - opening */}
      <section className="bg-zam-ice">
        <Container className="pb-6 pt-14 lg:pb-10 lg:pt-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
            <Reveal>
              <SectionHeading
                level={1}
                eyebrow="Our products"
                title="ZAM Ice water, in two formats"
                description="Both formats come off the same automated line at Teiman, so what you buy in a market is what we bottle at the facility."
              />
            </Reveal>

            {/* The pack itself, on the opening screen. This is the actual 500 ml
                label artwork, so a visitor can see the mineral table, the storage
                note and the Ghana Standards Authority mark before scrolling. */}
            <Reveal delay={120}>
              <div className="overflow-hidden rounded-4xl border border-white bg-white shadow-lift">
                <SmartImage
                  src="/images/label-500ml.jpg"
                  alt="The ZAM Ice Natural Mineral Water 500 ml label, showing the mineral content table and storage information"
                  loading="eager"
                  className="h-64 w-full object-cover sm:h-80 lg:h-[22rem]"
                  fallbackLabel="The ZAM Ice 500 ml label"
                />
              </div>
            </Reveal>
          </div>
        </Container>

        <WaveDivider colour="white" />
      </section>

      {/* 2 - one row per product */}
      <section className="bg-white">
        <Container className="pb-16 pt-14 lg:pb-24 lg:pt-20">
          <div className="space-y-16 lg:space-y-24">
            {products.map((product, index) => {
              // Second product flips: photograph moves to the left on desktop.
              const flipped = index % 2 === 1

              return (
                <article
                  // An id on each product means /products#bottled-water jumps
                  // straight to it, and gives the page a stable anchor to link to.
                  id={product.id}
                  key={product.id}
                  className="scroll-mt-24"
                >
                  <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
                    {/* --- words (always first in the markup) --- */}
                    <Reveal className={flipped ? 'lg:order-2' : ''}>
                      <h2 className="text-2xl sm:text-3xl">{product.name}</h2>

                      <p className="mt-4 text-base leading-relaxed text-zam-muted">
                        {product.description}
                      </p>

                      <div className="mt-7 grid gap-6 sm:grid-cols-2">
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-zam-aqua">
                            Pack sizes
                          </h3>
                          <ul className="mt-3 divide-y divide-zam-ice overflow-hidden rounded-2xl border border-zam-ice">
                            {product.packSizes.map((size) => (
                              <li key={size} className="px-4 py-3 text-sm text-zam-ink">
                                {size}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-zam-aqua">
                            Best for
                          </h3>
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {product.bestFor.map((audience) => (
                              <li key={audience}>
                                <Badge tone="outline">{audience}</Badge>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <Button to={`/contact?product=${product.id}`} className="mt-8">
                        Enquire about {product.format.toLowerCase()} water
                        <Icon name="arrowRight" className="h-4 w-4" />
                      </Button>
                    </Reveal>

                    {/* --- photograph --- */}
                    <Reveal delay={110} className={flipped ? 'lg:order-1' : ''}>
                      <div className="relative overflow-hidden rounded-4xl border border-zam-ice bg-zam-ice shadow-soft">
                        <SmartImage
                          src={product.image}
                          alt={product.imageAlt}
                          className="h-64 w-full object-cover sm:h-80 lg:h-[26rem]"
                          fallbackLabel={`${product.format} water photo`}
                        />

                        {/* A scrim along the bottom of the photo, then the format
                            label sitting on it - the same treatment the Home page
                            product cards use, so the two pages match. */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zam-navy/50 to-transparent"
                        />
                        <div className="absolute bottom-4 left-4">
                          <Badge
                            tone="ice"
                            size="md"
                            icon={product.format === 'Sachet' ? 'package' : 'droplet'}
                          >
                            {product.format}
                          </Badge>
                        </div>
                      </div>
                    </Reveal>
                  </div>
                </article>
              )
            })}
          </div>
        </Container>
      </section>

      <OrderBanner />
    </>
  )
}
