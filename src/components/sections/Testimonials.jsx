import { testimonials } from '../../data/testimonials.js'
import Container from '../ui/Container.jsx'
import Card from '../ui/Card.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

// ---------------------------------------------------------------------------
// TESTIMONIALS - present, but switched off.
//
// The brief says testimonials stay hidden until real customer quotes are
// supplied. So the whole component returns `null` - it renders nothing at all -
// while src/data/testimonials.js holds an empty array.
//
// This is better than deleting the section: the moment real quotes are added to
// that data file, this appears on the Home page on its own, correctly styled,
// with no code to change and nothing to remember.
//
// Returning null rather than an empty <section> matters: an empty section still
// takes up space and still appears in the accessibility tree, which would leave
// a screen-reader user hearing a heading with nothing under it.
//
// Each quote is a <figure> with a <blockquote> and a <figcaption>, which is the
// correct way to mark up a quotation and its attribution.
// ---------------------------------------------------------------------------

export default function Testimonials() {
  if (testimonials.length === 0) return null

  return (
    <section id="testimonials" className="scroll-mt-24 bg-white">
      <Container className="pb-16 pt-4 lg:pb-24">
        <SectionHeading
          eyebrow="Testimonials"
          title="What our customers say"
          description="In the words of the people who buy from us."
        />

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal as="li" key={testimonial.id} delay={index * 90} className="h-full">
              <Card as="figure" className="flex h-full flex-col">
                <span aria-hidden="true" className="font-display text-4xl leading-none text-zam-aqua">
                  &ldquo;
                </span>
                <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-zam-ink">
                  {testimonial.quote}
                </blockquote>
                <figcaption className="mt-5 border-t border-zam-ice pt-3 text-sm">
                  <span className="font-semibold text-zam-navy">{testimonial.name}</span>
                  {testimonial.role ? (
                    <span className="block text-zam-muted">{testimonial.role}</span>
                  ) : null}
                </figcaption>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
