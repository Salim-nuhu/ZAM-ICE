import { widowsProject } from '../../data/community.js'
import Container from '../ui/Container.jsx'
import Badge from '../ui/Badge.jsx'
import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import PillarCard from '../ui/PillarCard.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import WaveDivider from '../ui/WaveDivider.jsx'

// ---------------------------------------------------------------------------
// ZAM WIDOWS IMPACT PROJECT - the community section on the Home page.
//
// THE PANEL. Everything sits inside one large white rounded card floating on the
// pale-ice band, rather than being painted straight onto the page. Two reasons:
// it marks this section out as different from the four commercial sections above
// it, and it contains the green accent - green appears inside the panel and
// nowhere around it, which is what "sparingly" actually looks like.
//
// No figures. The data file has an `impactNote` field that is deliberately null,
// because we have not been given any numbers to publish. If Zam Pac supplies
// real results later, this is where they would go - not before.
// ---------------------------------------------------------------------------

export default function WidowsProject() {
  return (
    <section id="community" className="scroll-mt-24 bg-zam-ice">
      <Container className="pb-10 pt-4 lg:pb-14 lg:pt-6">
        <Reveal>
          <div className="rounded-4xl border border-zam-green/20 bg-white p-6 shadow-soft sm:p-10 lg:p-12">
            {/* The heading block and the project's own emblem, side by side.
                The emblem is the poster graphic the project already uses, so the
                section carries real artwork instead of being words on a panel. */}
            <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
              <div className="max-w-3xl">
                <Badge tone="green" size="md" icon="partners">
                  Launched {widowsProject.launched}
                </Badge>

                <SectionHeading
                  tone="green"
                  eyebrow="Community"
                  title={widowsProject.name}
                  description={widowsProject.intro}
                  className="mt-4"
                />
              </div>

              <div className="w-28 shrink-0 sm:w-32 lg:w-40">
                <SmartImage
                  src="/images/widows-logo.jpg"
                  alt="The ZAM Widows Impact Project emblem"
                  className="w-full rounded-3xl"
                  fallbackLabel="ZAM Widows Impact Project emblem"
                />
              </div>
            </div>

            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {widowsProject.pillars.map((pillar, index) => (
                <Reveal as="li" key={pillar.id} delay={index * 90} className="h-full">
                  <PillarCard
                    icon={pillar.icon}
                    title={pillar.title}
                    description={pillar.description}
                  />
                </Reveal>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-5 border-t border-zam-green/15 pt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
              <p className="max-w-prose text-sm leading-relaxed text-zam-muted">
                Distributors, businesses and organisations are all welcome to work with the project.
              </p>
              <Button to="/community" variant="community" className="shrink-0 whitespace-nowrap">
                Partner With Us
                <Icon name="arrowRight" className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>

      <WaveDivider colour="white" />
    </section>
  )
}
