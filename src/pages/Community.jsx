import { usePageMeta } from '../hooks/usePageMeta.js'
import Icon from '../components/ui/Icon.jsx'
import Container from '../components/ui/Container.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import WaveDivider from '../components/ui/WaveDivider.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Card from '../components/ui/Card.jsx'
import Button from '../components/ui/Button.jsx'
import Badge from '../components/ui/Badge.jsx'
import PillarCard from '../components/ui/PillarCard.jsx'
import SmartImage from '../components/ui/SmartImage.jsx'
import PartnershipForm from '../components/forms/PartnershipForm.jsx'
import { widowsProject } from '../data/community.js'

// ---------------------------------------------------------------------------
// COMMUNITY - the ZAM Widows Impact Project, and how to join it.
//
// Three bands: what the project is, what it actually does, and then the form for
// someone who wants to be part of it. Ending on the form matters - the visitor
// who has just read all of it and decided "this is for me" should not have to go
// hunting for a way to make contact.
//
// This is the one page where the green accent (#2E9E6B) is used freely, per the
// brief: `tone="green"` on the headings, the `community` Card variant, and the
// `community` Button variant.
//
// The "Start a partnership enquiry" button links to #partner - a plain hash link,
// not a route change. The `scroll-behavior: smooth` in index.css turns that into
// a glide down the page, and `scroll-mt-24` on the target keeps the heading clear
// of the sticky header once it arrives.
//
// Note the deliberate restraint: no beneficiary numbers, no figures, no "we have
// helped X people". Those have not been supplied, so they are not here.
// ---------------------------------------------------------------------------

export default function Community() {
  usePageMeta({
    title: 'ZAM Widows Impact Project | Community',
    description:
      'The ZAM Widows Impact Project supports widows around Teiman with distribution partnerships, business education and market support.',
  })

  return (
    <>
      <section className="bg-zam-ice">
        <Container className="pb-6 pt-14 lg:pb-10 lg:pt-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
            <Reveal>
              <SectionHeading
                level={1}
                tone="green"
                eyebrow="Community"
                title={widowsProject.name}
                description={widowsProject.intro}
              />
              <div className="mt-6">
                <Badge tone="green" size="md" icon="partners">
                  Launched {widowsProject.launched}
                </Badge>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="overflow-hidden rounded-4xl border border-white bg-white shadow-lift">
                <SmartImage
                  src="/images/widows-poster.jpg"
                  alt="The ZAM Widows Impact Project poster displayed beside a 500 ml bottle of ZAM Ice Natural Mineral Water"
                  loading="eager"
                  className="h-64 w-full object-cover sm:h-80 lg:h-[24rem]"
                  fallbackLabel="The ZAM Widows Impact Project"
                />
              </div>
            </Reveal>
          </div>
        </Container>

        <WaveDivider colour="white" />
      </section>

      <section className="bg-white">
        <Container className="pb-16 lg:pb-24">
          <SectionHeading eyebrow="What the project does" title="Three pillars" tone="green" />

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {widowsProject.pillars.map((pillar, index) => (
              <Reveal key={pillar.id} delay={index * 90} className="h-full">
                <PillarCard
                  icon={pillar.icon}
                  title={pillar.title}
                  description={pillar.description}
                />
              </Reveal>
            ))}
          </div>

          <Reveal delay={80}>
            <Card
              variant="community"
              className="mt-12 sm:flex sm:items-center sm:justify-between sm:gap-6"
            >
              <div>
                <h2 className="text-lg">Partner with the project</h2>
                <p className="mt-2 max-w-prose text-sm leading-relaxed text-zam-muted">
                  If you are a widow looking for a way to earn, or a business that would like to support
                  the project, we would like to hear from you.
                </p>
              </div>
              {/* A plain hash link - Button renders an <a> because `href` is set. */}
              <Button href="#partner" variant="community" className="mt-5 shrink-0 sm:mt-0">
                Start a partnership enquiry
                <Icon name="arrowRight" className="h-4 w-4" />
              </Button>
            </Card>
          </Reveal>
        </Container>

        <WaveDivider colour="ice" />
      </section>

      {/* Band 3 - the partnership form. `id="partner"` is the target of the hash
          link above, and `scroll-mt-24` stops the heading hiding under the header. */}
      <section id="partner" className="scroll-mt-24 bg-zam-ice pb-16 lg:pb-24">
        <Container size="narrow">
          <Reveal>
            <SectionHeading
              tone="green"
              eyebrow="Get involved"
              title="Partnership enquiry"
              description="Tell us a little about yourself and how you would like to work with the ZAM Widows Impact Project. There is no obligation - we will simply talk it through with you."
            />
          </Reveal>

          <Reveal delay={80}>
            <Card className="mt-8">
              <PartnershipForm />
            </Card>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
