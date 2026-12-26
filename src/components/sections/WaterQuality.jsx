import { waterQuality } from '../../data/waterQuality.js'
import Container from '../ui/Container.jsx'
import Icon from '../ui/Icon.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import WaveDivider from '../ui/WaveDivider.jsx'

// ---------------------------------------------------------------------------
// WATER QUALITY
//
// The one section on the site built entirely from facts printed on the pack.
// It answers the loudest question a water buyer has - "what is actually in it?"
// - with the figures Zam Pac already publishes on the label, rather than with a
// claim we would have had to invent.
//
// WHY A NAVY PANEL. Every other band on the Home page is white or pale ice.
// Putting this one on deep navy does two jobs: it breaks up the long pale
// stretch in the middle of the page, and it reads like a specification sheet,
// which is exactly the register this information should be in. All the numbers
// come from src/data/waterQuality.js.
//
// WHY A <dl>. Mineral name and mineral value are a genuine label/value pair, and
// <dl> is the element that means precisely that. Screen readers announce the
// pairing, instead of reading a row of loose numbers.
//
// The pH tile has no unit because pH has none - see the data file.
// ---------------------------------------------------------------------------

export default function WaterQuality() {
  return (
    <section id="water-quality" className="scroll-mt-24 bg-white">
      <Container className="pb-10 pt-14 lg:pb-14 lg:pt-20">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-4xl bg-zam-navy p-6 text-white shadow-lift sm:p-10 lg:p-12">
            {/* Two soft aqua blooms, the same trick the hero uses, so the flat
                navy has some light in it rather than reading as a solid block. */}
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-zam-aqua/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -left-16 -z-10 h-72 w-72 rounded-full bg-zam-aqua/10 blur-3xl"
            />

            <SectionHeading
              tone="light"
              eyebrow="Water quality"
              title="What is actually in every bottle"
              description="These are the mineral values printed on the ZAM Ice label, so you can check them against the pack in your hand. Nothing here is rounded up, estimated or left out."
            />

            <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7 lg:gap-4">
              {waterQuality.minerals.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 lg:px-3.5"
                >
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-zam-aqua">
                    {item.label}
                  </dt>
                  <dd className="mt-2">
                    <span className="font-display text-xl leading-none text-white">{item.value}</span>
                    {item.unit ? (
                      <span className="ml-1 text-xs text-white/60">{item.unit}</span>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="mt-10 grid gap-5 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              <li className="flex gap-3">
                <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-zam-aqua" />
                <p className="text-sm leading-relaxed text-white/75">
                  Every label carries the Ghana Standards Authority mark.
                </p>
              </li>
              <li className="flex gap-3">
                <Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-zam-aqua" />
                <p className="text-sm leading-relaxed text-white/75">
                  Best before {waterQuality.bestBefore}.
                </p>
              </li>
              <li className="flex gap-3">
                <Icon name="droplet" className="mt-0.5 h-5 w-5 shrink-0 text-zam-aqua" />
                <p className="text-sm leading-relaxed text-white/75">
                  {waterQuality.storage.join(' ')}
                </p>
              </li>
            </ul>
          </div>
        </Reveal>
      </Container>

      {/* Water quality sits on white; the next band is the pale-ice Widows
          Project, so the wave is coloured for the section it flows into. */}
      <WaveDivider colour="ice" />
    </section>
  )
}
