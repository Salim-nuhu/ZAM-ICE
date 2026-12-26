import { processSteps } from '../../data/process.js'
import Container from '../ui/Container.jsx'
import Card from '../ui/Card.jsx'
import Icon from '../ui/Icon.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import WaveDivider from '../ui/WaveDivider.jsx'

// ---------------------------------------------------------------------------
// OUR PROCESS - the six-step automated line, as a timeline.
//
// ONE LIST, TWO DIRECTIONS. The same <ol> runs down the page on a phone and
// across it on a desktop, by swapping flex direction at 1024px:
//
//   mobile   flex-col   icon on the left, text to its right, line runs down
//   desktop  lg:flex-row  icon on top, text beneath, line runs across
//
// The connecting line is a single 1px <span> whose orientation flips with it:
// `w-px` and anchored top/bottom for the vertical version, `lg:h-px` and
// anchored left/right for the horizontal one. The numbered icons sit on top of
// it with `z-10` and an opaque white background, so the line appears to pass
// behind them.
//
// Why not two separate lists (one hidden, one shown)? Because that would put the
// same six paragraphs in the page twice, and a screen reader or a search engine
// has to be told which copy is the real one. One list is one list.
//
// The steps themselves live in src/data/process.js.
// ---------------------------------------------------------------------------

export default function ProcessTimeline() {
  return (
    <section id="process" className="scroll-mt-24 bg-white">
      <Container className="pb-10 pt-14 lg:pb-14 lg:pt-20">
        <SectionHeading
          eyebrow="Our process"
          title="From empty bottle to sealed pack"
          description="Every bottle passes through the same six stages on our automated line at Teiman. Automating the sequence means fewer points where the product is handled by hand, and the same result from one bottle to the next."
        />

        <ol className="relative mt-10 flex flex-col gap-6 lg:mt-14 lg:flex-row lg:gap-5">
          <span
            aria-hidden="true"
            className="absolute left-6 top-3 bottom-3 w-px bg-zam-aqua/30 lg:left-0 lg:right-0 lg:top-6 lg:bottom-auto lg:h-px lg:w-auto"
          />

          {processSteps.map((processStep, index) => (
            <Reveal
              as="li"
              key={processStep.id}
              delay={Math.min(index, 5) * 70}
              className="relative flex gap-4 lg:flex-1 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
            >
              <span className="z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-zam-aqua/40 bg-white text-zam-navy shadow-soft">
                <Icon name={processStep.icon} />
              </span>

              <Card className="w-full lg:mt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-zam-aqua">
                  Step {processStep.step}
                </p>
                <h3 className="mt-1.5 text-lg lg:text-base">{processStep.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zam-muted">
                  {processStep.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </ol>
      </Container>

      <WaveDivider colour="ice" />
    </section>
  )
}
