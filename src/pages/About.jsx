import { usePageMeta } from '../hooks/usePageMeta.js'
import { site } from '../data/site.js'
import { about } from '../data/about.js'
import Container from '../components/ui/Container.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'
import SmartImage from '../components/ui/SmartImage.jsx'
import WaveDivider from '../components/ui/WaveDivider.jsx'
import OrderBanner from '../components/sections/OrderBanner.jsx'

// ---------------------------------------------------------------------------
// ABOUT
//
// Four bands, alternating background so the eye can see where one subject ends
// and the next begins:
//
//   1  Opening         pale ice  -> wave to white
//   2  Our story       white     -> wave to ice
//      + quick facts (same band, below a hairline rule)
//   3  Mission/vision  pale ice  -> wave to white
//   4  CEO's message   white     (no wave; the navy banner owns its own top wave)
//   5  Order banner    navy
//
// THE ONE RULE on waves: the wave's colour always matches the section it flows
// INTO. That is why band 1 ends with a white wave and band 3 ends with a white
// wave as well - both are followed by a white band.
//
// NO WAVE AFTER THE CEO SECTION, deliberately. The banner below draws a flipped
// white wave across its own top edge, so adding one here would double it up.
// Same reasoning as the News section on the Home page.
//
// ON CONTENT: nothing on this page is invented. The story is assembled from the
// facts Zam Pac supplied, and the three things it has not supplied - a mission
// statement, a vision statement and the CEO's message - appear as bracketed
// placeholders with a "Text to be supplied" label. See src/data/about.js.
//
// The page closes with the shared OrderBanner, so every page on the site ends
// with the same two actions and there is only one place to edit them.
// ---------------------------------------------------------------------------

export default function About() {
  usePageMeta({
    title: 'About Us | Zam Pac Company Limited',
    description: `Who Zam Pac Company Limited is, how ${site.brandFull} is made, and the 2026 milestones at our Teiman facility in Greater Accra.`,
  })

  const { story, facts, missionVision, ceoMessage } = about

  // Two statements, same card, different words - so they are built from one
  // array rather than written out twice.
  const statements = [
    { id: 'mission', title: 'Our mission', body: missionVision.mission },
    { id: 'vision', title: 'Our vision', body: missionVision.vision },
  ]

  return (
    <>
      {/* 1 - opening */}
      <section className="bg-zam-ice">
        <Container className="pb-6 pt-14 lg:pb-10 lg:pt-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
            <Reveal>
              <SectionHeading
                level={1}
                eyebrow="About us"
                title="Water made in Teiman, for Ghana"
                description={about.intro}
              />

              <ul className="mt-6 flex flex-wrap gap-2">
                <li>
                  <Badge size="md" icon="check">
                    Made in Ghana
                  </Badge>
                </li>
                <li>
                  <Badge size="md" tone="aqua" icon="droplet">
                    Sachet and bottled
                  </Badge>
                </li>
              </ul>
            </Reveal>

            {/* The people, on the opening screen. A page about a company is
                more convincing when the company is visible on it. */}
            <Reveal delay={120}>
              <div className="overflow-hidden rounded-4xl border border-white bg-white shadow-lift">
                <SmartImage
                  src="/images/zam-pac-team.jpg"
                  alt="The Zam Pac Company Limited team standing in front of the ZAM PAC backdrop"
                  loading="eager"
                  className="h-64 w-full object-cover sm:h-80 lg:h-[24rem]"
                  fallbackLabel="The Zam Pac team"
                />
              </div>
            </Reveal>
          </div>
        </Container>

        <WaveDivider colour="white" />
      </section>

      {/* 2 - the story, then the quick facts */}
      <section id="story" className="scroll-mt-24 bg-white">
        <Container className="py-14 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
            <div>
              <SectionHeading eyebrow="Our story" title={story.heading} />

              {story.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-5 text-base leading-relaxed text-zam-muted">
                  {paragraph}
                </p>
              ))}

              <Button to="/products" variant="outline" className="mt-8">
                See our products
                <Icon name="arrowRight" className="h-4 w-4" />
              </Button>
            </div>

            <Reveal delay={120}>
              <div className="overflow-hidden rounded-4xl border border-white bg-white shadow-lift">
                <SmartImage
                  src="/images/facility-teiman.jpg"
                  alt="The Zam Pac production facility in Teiman, Greater Accra"
                  className="h-64 w-full object-cover sm:h-80 lg:h-[28rem]"
                  fallbackLabel="Facility photo"
                />
              </div>
            </Reveal>
          </div>

          {/*
            A definition list, because these are genuinely label/value pairs -
            that pairing is exactly what <dl> means, and screen readers can
            announce it as such. Each pair is wrapped in a plain <div>, which
            the HTML spec allows inside <dl>, so the reveal animation still
            works without breaking the semantics.
          */}
          <dl className="mt-14 grid gap-x-10 gap-y-7 border-t border-zam-ice pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {facts.map((fact, index) => (
              <Reveal key={fact.label} delay={Math.min(index, 5) * 70}>
                <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-zam-aqua">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 text-base text-zam-navy">{fact.value}</dd>
              </Reveal>
            ))}
          </dl>
        </Container>

        <WaveDivider colour="ice" />
      </section>

      {/* 3 - mission and vision */}
      <section className="bg-zam-ice">
        <Container className="py-14 lg:py-20">
          {/*
            No supporting paragraph here on purpose. A sentence explaining that
            these are placeholders is developer talk - it would ship to visitors.
            The bracketed text and the "Text to be supplied" badge already say
            it clearly to the person who needs to know: whoever fills them in.
          */}
          <SectionHeading eyebrow="What guides us" title="Our mission and vision" />

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {statements.map((statement, index) => (
              <Reveal key={statement.id} delay={index * 90} className="h-full">
                <Card className="relative flex h-full flex-col overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-zam-aqua to-zam-navy/50"
                  />
                  {missionVision.isPlaceholder ? (
                    <Badge tone="outline" className="self-start">
                      Text to be supplied
                    </Badge>
                  ) : null}

                  <h3 className={`text-lg ${missionVision.isPlaceholder ? 'mt-4' : ''}`}>
                    {statement.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-zam-ink">{statement.body}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>

        <WaveDivider colour="white" />
      </section>

      {/* 4 - the CEO's message */}
      <section className="bg-white">
        <Container size="narrow" className="py-14 lg:py-20">
          <SectionHeading eyebrow="From the founder" title="A message from our CEO" />

          <Reveal delay={80}>
            {/*
              A <figure> containing a <blockquote> and a <figcaption> is the
              correct markup for a quotation with an attribution, so a screen
              reader announces the quote and then who said it. Card's `as` prop
              is what lets it render a <figure> and keep the card styling.
            */}
            <Card as="figure" className="mt-8">
              {ceoMessage.isPlaceholder ? (
                <Badge tone="outline" className="self-start">
                  Text to be supplied
                </Badge>
              ) : null}

              <span
                aria-hidden="true"
                className="mt-4 block font-display text-5xl leading-none text-zam-aqua"
              >
                &ldquo;
              </span>

              <blockquote className="-mt-2">
                {ceoMessage.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-lg leading-relaxed text-zam-ink">
                    {paragraph}
                  </p>
                ))}
              </blockquote>

              <figcaption className="mt-6 border-t border-zam-ice pt-5">
                <span className="block font-display font-semibold text-zam-navy">{site.ceo}</span>
                <span className="mt-0.5 block text-sm text-zam-muted">
                  Founder and CEO, {site.legalName}
                </span>
              </figcaption>
            </Card>
          </Reveal>
        </Container>
      </section>

      <OrderBanner />
    </>
  )
}
