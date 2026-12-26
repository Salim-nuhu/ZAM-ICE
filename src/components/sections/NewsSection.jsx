import { news } from '../../data/news.js'
import Container from '../ui/Container.jsx'
import Badge from '../ui/Badge.jsx'
import Card from '../ui/Card.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import SmartImage from '../ui/SmartImage.jsx'

// ---------------------------------------------------------------------------
// NEWS - the two 2026 stories.
//
// Two cards side by side from 1024px, stacked below that. Each card is an
// <article>, so a screen reader can jump straight to it and announce its heading.
//
// The date is a real <time> element carrying a machine-readable `dateTime`
// ("2026-05"). That is what lets a search engine - or a phone reading the page
// aloud - understand it as a date rather than as loose text.
//
// These cards are NOT links. There is no individual story page to link to yet, so
// a clickable card would be a promise the site cannot keep. When you are ready
// for full stories, give each one /news/<slug> using the `slug` already in
// data/news.js, and make the heading a <Link>.
//
// The wave into the navy banner is owned by the banner itself (a flipped wave at
// its top), so this section simply ends with space. That way the edge looks right
// whether or not the testimonials section is showing between the two.
// ---------------------------------------------------------------------------

export default function NewsSection() {
  return (
    <section id="news" className="scroll-mt-24 bg-white">
      <Container className="pb-16 pt-14 lg:pb-24 lg:pt-20">
        <SectionHeading
          eyebrow="News"
          title="What has been happening at ZAM Ice"
          description="Two moments from 2026: the commissioning of our automated bottling line at Teiman, and the launch of the bottled range at Madina Market."
        />

        <ul className="mt-10 grid gap-6 lg:grid-cols-2">
          {news.map((item, index) => (
            <Reveal as="li" key={item.id} delay={index * 100} className="h-full">
              <Card as="article" padded={false} className="flex h-full flex-col overflow-hidden">
                {/* The category and the date ride on top of the photograph, over
                    a navy scrim. It reads as a news card rather than a picture
                    with a caption, and it frees the space below for the heading
                    and the standfirst. */}
                <div className="relative">
                  <SmartImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-52 w-full object-cover sm:h-64"
                    fallbackLabel="News photo"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-zam-navy/75 to-transparent"
                  />
                  <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <Badge tone="ice">{item.category}</Badge>
                    <time
                      dateTime={item.dateTime}
                      className="text-xs font-semibold uppercase tracking-[0.15em] text-white/90"
                    >
                      {item.date}
                    </time>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg">{item.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zam-muted">{item.excerpt}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
