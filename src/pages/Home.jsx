import { usePageMeta } from '../hooks/usePageMeta.js'
import Hero from '../components/sections/Hero.jsx'
import WhyZam from '../components/sections/WhyZam.jsx'
import ProductShowcase from '../components/sections/ProductShowcase.jsx'
import ProcessTimeline from '../components/sections/ProcessTimeline.jsx'
import CompanyStory from '../components/sections/CompanyStory.jsx'
import WaterQuality from '../components/sections/WaterQuality.jsx'
import WidowsProject from '../components/sections/WidowsProject.jsx'
import NewsSection from '../components/sections/NewsSection.jsx'
import Testimonials from '../components/sections/Testimonials.jsx'
import OrderBanner from '../components/sections/OrderBanner.jsx'

// ---------------------------------------------------------------------------
// HOME - the full page, all ten sections.
//
// Read this file top to bottom and you have the whole page. Every section is a
// single component, in the order the brief asks for, and none of them knows
// anything about the others - each one just brings its own background and its
// own wave divider, and they stack.
//
// That is the payoff of the last three stages: this page contains no styling at
// all. To reorder the home page you move one line here. To change the colour of
// every card on the site you edit tailwind.config.js.
//
// SECTION BACKGROUNDS, and why they alternate:
//
//   Hero              pale ice  -> wave to white
//   Why ZAM Ice       white     -> wave to ice
//   Products          pale ice  -> wave to white
//   Our process       white     -> wave to ice
//   Company story     pale ice  -> wave to white
//   Water quality     white     -> wave to ice (navy panel on white)
//   Widows Project    pale ice  -> wave to white
//   News              white     (no wave; the banner owns its own top wave)
//   Testimonials      white, but hidden while the data file is empty
//   Order banner      navy, with a flipped white wave across its top
//
// The wave divider's colour always matches the section it flows INTO. That one
// rule is what makes the edges look deliberate rather than accidental.
// ---------------------------------------------------------------------------

export default function Home() {
  usePageMeta({
    title: 'ZAM Ice Natural Mineral Water | Zam Pac Company Limited',
    description:
      'Sachet and bottled natural mineral water from Teiman, Greater Accra. Produced on an automated bottling line by Zam Pac Company Limited.',
  })

  return (
    <>
      <Hero />
      <WhyZam />
      <ProductShowcase />
      <ProcessTimeline />
      <CompanyStory />
      <WaterQuality />
      <WidowsProject />
      <NewsSection />
      <Testimonials />
      <OrderBanner />
    </>
  )
}
