import { milestones } from '../../data/milestones.js'
import Container from '../ui/Container.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import WaveDivider from '../ui/WaveDivider.jsx'

// ---------------------------------------------------------------------------
// COMPANY STORY - the facility, plus what happened in 2026.
//
// Text first in the markup, photograph second. On a desktop the two sit side by
// side; on a phone the heading and milestones are read before the picture. That
// order matters: it keeps the important words at the top of the page for someone
// skimming, and for search engines.
//
// The milestones are an <ol> rather than a <ul>, because they are in date order
// and the sequence is the point. Each dot on the vertical line is decorative, so
// it is hidden from screen readers - the date it belongs to is written out in
// full right beside it.
//
// A wave at the bottom hands over to the white Water Quality band below. The
// wave is coloured for the section it flows INTO, which is why it says "white"
// while the section itself is pale ice.
//
// To use a video here instead of a photograph, replace <SmartImage> with a
// <video> element using a poster image, exactly as the hero does.
// ---------------------------------------------------------------------------
export default function CompanyStory() {
  return (
    <section id="story" className="scroll-mt-24 bg-zam-ice">
      <Container className="pb-10 pt-14 lg:pb-20 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Our story"
              title="A Ghanaian water company, built in Teiman"
              description="Zam Pac Company Limited produces ZAM Ice Natural Mineral Water at our facility in the Teiman-Abokobi corridor of Greater Accra. In 2026 we brought the whole process under one roof with an automated bottling line, and took the bottled range to market."
            />

            <h3 className="mt-9 text-xl">2026 so far</h3>

            <ol className="mt-5 space-y-6 border-l border-zam-aqua/30 pl-6">
              {milestones.map((milestone, index) => (
                <Reveal as="li" key={milestone.id} delay={index * 80} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-zam-aqua ring-4 ring-zam-ice"
                  />
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-zam-aqua">
                    {milestone.date}
                  </p>
                  <h4 className="mt-1 text-base">{milestone.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-zam-muted">
                    {milestone.description}
                  </p>
                </Reveal>
              ))}
            </ol>
          </div>

          <Reveal delay={120}>
            <div className="overflow-hidden rounded-4xl border border-white bg-white shadow-lift">
              <SmartImage
                src="/images/facility-teiman.jpg"
                alt="The Zam Pac production facility in Teiman, Greater Accra"
                className="h-64 w-full object-cover sm:h-80 lg:h-[30rem]"
                fallbackLabel="Facility photo or video"
              />
            </div>
          </Reveal>
        </div>
      </Container>

      <WaveDivider colour="white" />
    </section>
  )
}
