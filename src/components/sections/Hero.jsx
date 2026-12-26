import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion.js'
import { site } from '../../data/site.js'
import Container from '../ui/Container.jsx'
import Badge from '../ui/Badge.jsx'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import WaveDivider from '../ui/WaveDivider.jsx'

// ---------------------------------------------------------------------------
// HERO - the first screen of the Home page.
//
// LAYOUT: one column on a phone, text on the left and the product photograph on
// the right from 1024px up. That is the `lg:grid-cols-2` below. Reading order is
// unchanged on mobile because the text comes first in the markup.
//
// THE THREE TAGS use the Badge component in its "outline" tone. They are labels,
// not buttons - a badge that looked pressable would invite taps that do nothing.
//
// ---------------------------------------------------------------------------
// THE BACKGROUND VIDEO
//
// The real footage of the ZAM Ice line plays behind everything, muted and on a
// loop. Two rules keep it from being a nuisance:
//
//   * it never plays for a visitor who has "reduce motion" turned on - the hook
//     below asks the system, and for them we simply render the gradient instead;
//   * it is always muted and has no controls, so it can never surprise anyone
//     with sound.
//
// Readability over moving water comes from the scrim just below it: a flat
// white wash, plus a left-to-right gradient that is nearly solid on the side
// where the words sit and fades to clear on the right where the video shows
// through. That is why the headline stays legible whatever frame is on screen.
//
// There is no `poster` frame on the video. A poster is only useful if it matches
// the footage, and we cannot crop one from the MP4 without ffmpeg - so rather
// than show a mismatched still, the gradient underneath simply shows through
// until the first frame paints.
//
// The file lives at public/media/hero.mp4 (864x496, about 1.7 MB).
// ---------------------------------------------------------------------------

const HERO_VIDEO = {
  enabled: true,
  src: '/media/hero.mp4',
}

const heroTags = [
  { label: 'Safe & Clean', icon: 'shield' },
  { label: 'Affordable', icon: 'tag' },
  { label: 'Made in Ghana', icon: 'check' },
]

export default function Hero() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const showVideo = HERO_VIDEO.enabled && !prefersReducedMotion

  return (
    <section id="hero" className="relative isolate overflow-hidden bg-zam-ice">
      {/* Background layer. `isolate` on the section creates a stacking context,
          so `-z-10` here sits above the section's own background but behind all
          of the content - no z-index fights with the header. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-zam-ice to-white" />

        {showVideo ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={HERO_VIDEO.src}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : null}

        {/* Scrim: a flat wash plus a left-to-right fade. Together they keep the
            navy headline readable over moving water. */}
        {showVideo ? (
          <>
            <div className="absolute inset-0 bg-white/70" />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/70 to-white/10" />
          </>
        ) : null}

        {/* Two soft colour blooms add depth without a single extra image. */}
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-zam-aqua/15 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-zam-navy/10 blur-3xl" />
      </div>

      <Container className="grid items-center gap-10 pb-14 pt-12 sm:pt-16 lg:grid-cols-2 lg:gap-14 lg:pb-20 lg:pt-24">
        <Reveal>
          <Badge tone="aqua" size="md" icon="droplet">
            Produced in Teiman, Greater Accra
          </Badge>

          <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl">
            Clean, safe drinking water, bottled fresh at Teiman.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zam-muted sm:text-lg">
            {site.brandFull} comes in sachets and bottles for households, retailers and
            events across Greater Accra &mdash; produced on our own automated line under
            strict hygiene standards.
          </p>

          {/* Primary action first, quieter action second. On a phone they stack
              and both fill the width, which keeps the tap targets generous. */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button to="/contact" size="lg">
              Order Now
            </Button>
            <Button to="/community" variant="outline" size="lg">
              Become a Distributor
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2">
            {heroTags.map((tag) => (
              <li key={tag.label}>
                <Badge tone="outline" icon={tag.icon}>
                  {tag.label}
                </Badge>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={140} className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
          {/* A blurred aqua halo behind the panel, so the photo appears to sit
              on a pool rather than float in space. */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-zam-aqua/30 via-white/50 to-zam-aqua/15 blur-2xl"
          />

          {/* Ripple rings - two thin aqua circles peeking out from behind the
              panel, like the rings left by a droplet. Purely decorative, so they
              are hidden from screen readers. */}
          <div
            aria-hidden="true"
            className="absolute -bottom-8 -right-8 -z-10 hidden h-40 w-40 rounded-full border border-zam-aqua/40 sm:block"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-14 -right-14 -z-10 hidden h-56 w-56 rounded-full border border-zam-aqua/25 sm:block"
          />

          <div className="relative overflow-hidden rounded-4xl border border-white/80 bg-white/70 shadow-lift backdrop-blur">
            <SmartImage
              src="/images/product-bottles-duo.jpg"
              alt="A 500 ml and a 750 ml bottle of ZAM Ice Natural Mineral Water standing side by side"
              // Above the fold, so load it immediately rather than lazily.
              loading="eager"
              className="h-64 w-full object-cover sm:h-80 lg:h-[26rem]"
              fallbackLabel="Bottles of ZAM Ice Natural Mineral Water"
            />

            {/* A chip laid over the top of the photograph, so the panel carries
                a fact rather than being a picture on its own. */}
            <div className="absolute left-4 top-4">
              <Badge tone="ice" size="md" icon="droplet" className="shadow-soft">
                Natural Mineral Water
              </Badge>
            </div>
          </div>

          {/* A small overlapping card in the bottom corner, showing the other
              format. Two photographs in one composition read as a designed
              panel rather than a single stock image. */}
          <div className="absolute -bottom-6 right-4 hidden w-32 overflow-hidden rounded-3xl border-4 border-white bg-white shadow-lift sm:block lg:w-40">
            <SmartImage
              src="/images/product-sachet.jpg"
              alt="A sealed ZAM Ice Natural Mineral Water sachet"
              loading="eager"
              className="h-20 w-full object-cover lg:h-24"
              fallbackLabel="ZAM Ice sachet"
            />
          </div>
        </Reveal>
      </Container>

      {/* The wave's fill matches the white section below, which is what stitches
          the two sections together. */}
      <WaveDivider colour="white" />
    </section>
  )
}
