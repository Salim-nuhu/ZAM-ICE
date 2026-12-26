import { useSearchParams } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta.js'
import Icon from '../components/ui/Icon.jsx'
import Container from '../components/ui/Container.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import WaveDivider from '../components/ui/WaveDivider.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Card from '../components/ui/Card.jsx'
import Button from '../components/ui/Button.jsx'
import MapEmbed from '../components/ui/MapEmbed.jsx'
import EnquiryForm from '../components/forms/EnquiryForm.jsx'
import { emailHref, site, whatsAppNumber } from '../data/site.js'

// ---------------------------------------------------------------------------
// CONTACT - how to reach us, and the order/enquiry form.
//
// TWO BANDS, ONE JOB
// The first band answers "how do I reach you?" in the way people actually prefer
// - phone, WhatsApp, email, and the address. Every row is a real link, so on a
// phone tapping the number opens the dialler. The second band holds the form and
// the map for anyone who would rather write than call.
//
// THE ?product= DEEP LINK
// The "Enquire about sachet water" buttons elsewhere on the site link to
// /contact?product=sachet-water. `useSearchParams` reads that value out of the
// URL and hands it to the form, so the dropdown arrives already set to the
// product the visitor clicked.
//
// The `key` on <EnquiryForm> is doing real work: React remounts the form when the
// product changes, which re-runs the initial values. Without it, someone who
// clicked "sachet water", went back, and clicked "bottled water" would still see
// the first choice. Remounting on the key is the tidiest way to say "this is a
// different starting point, start again".
//
// THE WHATSAPP ROW
// `whatsAppNumber` is null until a real number is in data/site.js, so while the
// placeholder text is still there the row reads as plain text rather than a link
// that goes nowhere.
// ---------------------------------------------------------------------------

export default function Contact() {
  usePageMeta({
    title: 'Contact and Orders | ZAM Ice Natural Mineral Water',
    description:
      'Order ZAM Ice sachet or bottled water, or ask about distribution. Zam Pac Company Limited, Teiman, Greater Accra.',
  })

  const [searchParams] = useSearchParams()
  const productFromUrl = searchParams.get('product') ?? 'unsure'

  const rows = [
    {
      icon: 'mapPin',
      label: 'Visit us',
      value: `${site.address.line1}, ${site.address.region}, ${site.address.country}`,
    },
    { icon: 'phone', label: 'Call us', value: site.contact.phone, href: `tel:${site.contact.phone}` },
    // `emailHref` is null while the address is still a placeholder, so this row
    // falls back to plain text rather than a dead mailto: link.
    { icon: 'mail', label: 'Email us', value: site.contact.email, href: emailHref ?? undefined },
    {
      icon: 'whatsapp',
      label: 'WhatsApp',
      value: site.contact.whatsapp,
      href: whatsAppNumber ? `https://wa.me/${whatsAppNumber}` : undefined,
    },
    { icon: 'clock', label: 'Opening hours', value: site.contact.hours },
  ]

  return (
    <>
      {/* Band 1 - how to reach us */}
      <section className="bg-zam-ice">
        <Container className="pb-8 pt-14 lg:pb-12 lg:pt-20">
          <Reveal>
            <SectionHeading
              level={1}
              eyebrow="Contact"
              title="Order water or ask us a question"
              description="Bulk orders, retail supply, event deliveries and distributor enquiries are all welcome. Tell us what you need and we will come back to you."
            />
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rows.map((row, index) => (
              <Reveal as="li" key={row.label} delay={index * 60} offset="sm">
                <Card className="flex h-full gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-zam-ice text-zam-navy">
                    <Icon name={row.icon} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-zam-muted">
                      {row.label}
                    </span>
                    {row.href ? (
                      <a href={row.href} className="mt-1 block break-words font-medium text-zam-navy underline">
                        {row.value}
                      </a>
                    ) : (
                      <span className="mt-1 block break-words font-medium text-zam-navy">{row.value}</span>
                    )}
                  </span>
                </Card>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={80}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`tel:${site.contact.phone}`}>
                <Icon name="phone" className="h-4 w-4" />
                Call us
              </Button>
              {/* Rendered only once emailHref exists - a Button with no target
                  would be a control that does nothing when pressed. */}
              {emailHref ? (
                <Button href={emailHref} variant="outline">
                  <Icon name="mail" className="h-4 w-4" />
                  Email us
                </Button>
              ) : null}
            </div>
          </Reveal>
        </Container>

        <WaveDivider colour="white" />
      </section>

      {/* Band 2 - the form and the map */}
      <section className="bg-white pb-16 lg:pb-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <Reveal>
              <SectionHeading
                eyebrow="Send us a message"
                title="Order or enquiry form"
                description="Fill this in and we will get back to you. If your order is urgent, the phone number above is faster."
              />

              <Card className="mt-8">
                <EnquiryForm key={productFromUrl} defaultProduct={productFromUrl} />
              </Card>
            </Reveal>

            <Reveal delay={80}>
              <SectionHeading
                eyebrow="Find us"
                title={`${site.address.line1}, ${site.address.region}`}
                description="Our facility sits on the Teiman to Abokobi corridor, a short drive from Madina Market."
              />

              <MapEmbed
                query={site.address.mapQuery}
                title={`Map showing the location of ${site.legalName} at ${site.address.line1}, ${site.address.region}`}
                className="mt-8"
              />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  )
}
