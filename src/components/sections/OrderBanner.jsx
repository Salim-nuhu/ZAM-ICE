import { site } from '../../data/site.js'
import Container from '../ui/Container.jsx'
import Button from '../ui/Button.jsx'
import WaveDivider from '../ui/WaveDivider.jsx'

// ---------------------------------------------------------------------------
// ORDER AND DISTRIBUTOR BANNER - the closing call to action.
//
// This is the last thing on the page before the footer, and it has one job: turn
// a reader into an order or a distributor. So there are exactly two actions, and
// they are the two actions the brief asks for - Order Now and Become a
// Distributor.
//
// NOTE ON COLOUR. The buttons here are NOT the same as the hero's. The hero sits
// on pale ice, so a navy button reads strongest. This banner is navy itself, so a
// navy button would disappear; it uses the aqua `secondary` and the white
// `outline` instead. Same component, different variants for the surface
// underneath - which is exactly what the variant system is for.
//
// THE WAVE AT THE TOP is flipped (`position="top"`) and filled white, because the
// section above it is white. Doing it this way rather than at the bottom of the
// section above means the banner looks right whichever section ends up above it.
// ---------------------------------------------------------------------------

export default function OrderBanner() {
  return (
    <section id="order" className="scroll-mt-24 bg-zam-navy">
      <WaveDivider position="top" colour="white" />

      <Container className="py-14 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zam-aqua sm:text-sm">
              Ready to order?
            </p>

            <h2 className="mt-3 text-2xl text-white sm:text-3xl lg:text-4xl">
              Order ZAM Ice, or become a distributor
            </h2>

            <p className="mt-4 max-w-prose text-base leading-relaxed text-white/75">
              Bulk orders, retail supply and event deliveries across Greater Accra. If you would like
              to sell ZAM Ice in your own area, we would be glad to hear from you.
            </p>
          </div>

          <div className="lg:justify-self-end">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button to="/contact" variant="secondary" size="lg" className="whitespace-nowrap">
                Order Now
              </Button>
              <Button to="/community" variant="outline" size="lg" className="whitespace-nowrap">
                Become a Distributor
              </Button>
            </div>

            <p className="mt-5 text-sm text-white/70">
              Or call us on{' '}
              <a
                href={`tel:${site.contact.phone}`}
                className="font-semibold text-white underline decoration-zam-aqua decoration-2 underline-offset-4"
              >
                {site.contact.phone}
              </a>
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
