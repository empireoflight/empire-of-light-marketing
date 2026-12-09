import { Link } from 'react-router-dom'
import heartModel from '../assets/landing/heart-model.webp'
import { MarketingHeader } from '../components/MarketingHeader'
import { InquiryForm } from '../components/InquiryForm'
import { MarketingFooter } from '../components/MarketingFooter'
import { Seo } from '../components/Seo'
import { BOOKING_URL, DISPLAY, Eyebrow, primaryButton, secondaryButtonOnDark, trackBooking } from '../components/shared'

const FACTS = ['January cohort', 'Fridays at 11am Pacific · Online', 'Fewer than 10 people']

const MAYBES = [
  'sell all our belongings and move to a commune together. Probably kidding!',
  'become a support network that helps each other navigate life differently.',
  'incubate a new project, or discover something none of us had imagined.',
]

const CYCLE = [
  { stage: 'Reimagine', body: 'Explore what you actually want, beyond what you’ve been taught is possible.' },
  { stage: 'Do', body: 'Start experimenting. Bring your vision into everyday life and see what we might create together.' },
  { stage: 'Unlearn', body: 'Notice the friction, fears, and old patterns that emerge, and question what you’ve been conditioned to accept.' },
  { stage: 'Evolve', body: 'Learn from what happens. Let your vision grow and change.' },
]

const INCLUDES = [
  'A six-week collaborative incubator',
  'Live online sessions every Friday at 11am Pacific',
  'A small group of fewer than 10 people',
  'Guided vision-setting and individual reflection',
  'Experiments to bring new possibilities into everyday life',
  'Space to explore friction, patterns, and discoveries',
  'Access to the Empire of Light app and methodology',
]

const h2Class = 'm-0 text-[30px] leading-[1.12] font-light md:text-[42px] md:leading-[1.08]'
const h2Style = { ...DISPLAY, letterSpacing: '.02em', color: '#131114' }
const bodyClass = 'm-0 text-[17px] leading-[1.7] md:text-[18px]'

export default function NowWhatCohortPage() {
  return (
    <div style={{ width: '100%', overflowX: 'hidden', background: '#FDFAF4', color: '#131114', fontFamily: "'Work Sans', system-ui, sans-serif" }}>
      <Seo path="/now-what-cohort" />
      <MarketingHeader />

      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-24 md:px-8 md:py-[120px]" style={{ background: '#000000' }}>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(120% 100% at 50% 100%, #FFF6AD 0%, rgba(254,225,106,.55) 28%, rgba(0,0,0,0) 72%)',
            opacity: 0.5,
          }}
        />
        <div className="relative mx-auto max-w-[900px] text-center">
          <div className="mb-7 text-[13px] font-semibold uppercase tracking-[0.16em]" style={{ ...DISPLAY, color: '#FEE16A' }}>
            A new experiment from Empire of Light
          </div>
          <h1
            className="m-0 mb-8 text-[38px] leading-[1.1] font-light md:text-[56px] lg:text-[64px] lg:leading-[1.06]"
            style={{ ...DISPLAY, letterSpacing: '.02em', color: '#FBF7F2' }}
          >
            Now What? New Earth Incubator
          </h1>
          <p className="mx-auto mb-6 max-w-[760px] text-[22px] leading-[1.35] font-light md:text-[30px]" style={{ ...DISPLAY, letterSpacing: '.01em', color: '#FEE16A' }}>
            What if we stopped trying to make the existing world work for us&mdash;and started creating a better one?
          </p>
          <p className="mx-auto mb-10 max-w-[620px] text-[18px] leading-[1.5] font-semibold md:text-[21px]" style={{ color: '#FBF7F2' }}>
            First we dream about a different world. Then we start building it.
          </p>
          <div className="mx-auto mb-10 flex max-w-[760px] flex-wrap justify-center gap-2.5">
            {FACTS.map((fact) => (
              <span
                key={fact}
                className="rounded-full border px-4 py-2 text-[14px] font-medium"
                style={{ borderColor: 'rgba(251,247,242,.32)', color: 'rgba(251,247,242,.9)' }}
              >
                {fact}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a href="#inquire" className="rounded-lg px-8 py-4 text-[15px] font-semibold" style={primaryButton({ boxShadow: '0 0 40px rgba(254,225,106,.28)' })}>
              Send an inquiry
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackBooking('cohort_hero')}
              className="rounded-lg px-8 py-4 text-[15px] font-semibold"
              style={secondaryButtonOnDark}
            >
              Book a conversation
            </a>
          </div>
        </div>
      </section>

      {/* The better way */}
      <section className="px-6 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[760px]">
          <h2 className={`${h2Class} mb-8`} style={h2Style}>
            There has got to be a better way.
          </h2>
          <div className="flex flex-col gap-5">
            <p className={bodyClass} style={{ color: '#131114' }}>
              You can feel it. The way we&rsquo;ve been living, working, and relating isn&rsquo;t it. Maybe you&rsquo;ve unmasked, left a
              relationship, questioned everything you thought you knew, or simply started imagining something radically different.
            </p>
            <p className="m-0 mt-3 text-[24px] leading-[1.3] font-light md:text-[30px]" style={{ ...DISPLAY, letterSpacing: '.01em', color: '#131114' }}>
              What would it look like to build a life that actually works for us?
            </p>
            <p className="m-0 text-[19px] leading-[1.6] md:text-[21px]" style={{ ...DISPLAY, fontWeight: 500, color: '#A96D0F' }}>
              How do we want to work? Live? Play? Raise our kids? Care for our elders? Build community? Spend our time and energy?
            </p>
            <p className={bodyClass} style={{ color: '#544D5A' }}>
              New Earth Incubator is a space to rethink these things together, and start doing something about them.
            </p>
          </div>
        </div>
      </section>

      {/* Let's build the future now */}
      <section className="px-6 py-16 md:px-8 md:py-24" style={{ background: '#FFFFFF' }}>
        <div className="mx-auto max-w-[1000px]">
          <h2 className={`${h2Class} mb-6`} style={h2Style}>
            Let&rsquo;s build the future now.
          </h2>
          <p className={`${bodyClass} mb-10 max-w-[760px]`} style={{ color: '#544D5A' }}>
            Over six weeks, we&rsquo;ll explore our individual visions, discover where they intersect, and start experimenting with what we
            might create together.
          </p>
          <div className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {MAYBES.map((item) => (
              <div
                key={item}
                className="relative flex flex-col gap-3 overflow-hidden rounded-xl border px-7 py-8"
                style={{ borderColor: '#D8D2DC', background: '#FDFAF4' }}
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[4px]" style={{ background: '#D99A22' }} />
                <span className="text-[13px] font-semibold uppercase tracking-[0.16em]" style={{ ...DISPLAY, color: '#A96D0F' }}>
                  Maybe we
                </span>
                <p className="m-0 text-[20px] leading-[1.4] font-light" style={{ ...DISPLAY, letterSpacing: '.01em', color: '#131114' }}>
                  {item}
                </p>
              </div>
            ))}
          </div>
          <p className="m-0 mb-3 text-[24px] leading-[1.3] font-light md:text-[30px]" style={{ ...DISPLAY, letterSpacing: '.01em', color: '#131114' }}>
            The possibilities are open.
          </p>
          <p className={`${bodyClass} max-w-[760px]`} style={{ color: '#544D5A' }}>
            We&rsquo;re not here to prescribe the future. We&rsquo;re here to explore what it could be, and start bringing it to life.
          </p>
        </div>
      </section>

      {/* Unlearning */}
      <section className="px-6 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[760px]">
          <Eyebrow>Why unlearning matters</Eyebrow>
          <h2 className={`${h2Class} mb-8`} style={h2Style}>
            We can&rsquo;t create something fundamentally different without unlearning.
          </h2>
          <div className="flex flex-col gap-5">
            <p className={bodyClass} style={{ color: '#131114' }}>
              It&rsquo;s easy to imagine a better world. It&rsquo;s much harder to actually build one.
            </p>
            <p className={bodyClass} style={{ color: '#544D5A' }}>
              We carry so many assumptions about relationships, family, money, work, success, and what it means to be a good person.
              Even when we want something different, we can find ourselves recreating the same patterns.
            </p>
            <p className={bodyClass} style={{ color: '#544D5A' }}>
              As we experiment, we&rsquo;ll pay attention to the discomfort, fears, and old patterns that surface, and create space to
              question them and work through them.
            </p>
          </div>
          <div className="mt-10 border-l-4 py-2 pl-6" style={{ borderColor: '#D99A22' }}>
            <p className="m-0 mb-3 text-[22px] leading-[1.3] font-light md:text-[28px]" style={{ ...DISPLAY, letterSpacing: '.01em', color: '#131114' }}>
              We don&rsquo;t want to recreate the past with a fresh coat of paint.
            </p>
            <p className={bodyClass} style={{ color: '#544D5A' }}>
              We want to discover what becomes possible when we let go of the assumptions that got us here.
            </p>
          </div>
        </div>
      </section>

      {/* How we do it: the cycle */}
      <section id="how" className="px-6 py-16 md:px-8 md:py-24" style={{ background: '#FFFFFF' }}>
        <div className="mx-auto max-w-[1120px]">
          <div className="grid items-center gap-12 md:grid-cols-2 md:gap-[56px]">
            <div>
              <Eyebrow>How we do it</Eyebrow>
              <h2 className={`${h2Class} mb-6`} style={h2Style}>
                The Empire of Light framework
              </h2>
              <p className="m-0 text-[20px] leading-[1.5] font-semibold md:text-[22px]" style={{ ...DISPLAY, color: '#A96D0F' }}>
                Reimagine &rarr; Do &rarr; Unlearn &rarr; Evolve
              </p>
            </div>
            <img
              src={heartModel}
              alt="Empire of Light framework diagram"
              width={750}
              height={549}
              className="block w-full rounded-2xl object-cover"
              style={{ aspectRatio: '750 / 549' }}
            />
          </div>
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 md:mt-16">
            {CYCLE.map((item, i) => (
              <div key={item.stage} className="rounded-xl border p-7" style={{ borderColor: '#D8D2DC', boxShadow: '0 1px 2px rgba(19,17,20,.06)' }}>
                <div className="mb-3 text-[13px] font-semibold tracking-[0.16em]" style={{ ...DISPLAY, color: '#A96D0F' }}>
                  0{i + 1}
                </div>
                <h3 className="m-0 mb-3 text-[20px] font-semibold leading-[1.26]" style={{ ...DISPLAY, color: '#131114' }}>
                  {item.stage}
                </h3>
                <p className="m-0 text-[15.5px] leading-[1.62]" style={{ color: '#544D5A' }}>
                  {item.body}
                </p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-12 mb-0 max-w-[700px] text-center text-[18px] leading-[1.65] md:text-[20px]" style={{ color: '#544D5A' }}>
            The group is an integral part of this process. We learn from each other, discover unexpected alignment, and explore what might
            be possible together.
          </p>
        </div>
      </section>

      {/* What's included */}
      <section className="px-6 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1120px]">
          <div
            className="grid items-center gap-10 rounded-[20px] px-6 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-16 md:px-12 md:py-14"
            style={{ background: 'linear-gradient(90deg,#FFF6AD 0%,#FFD0D3 50%,#FFA9F8 100%)' }}
          >
            <div>
              <Eyebrow>What&rsquo;s included</Eyebrow>
              <h2 className="m-0 text-[26px] leading-[1.1] font-light md:text-[34px] md:leading-[1.06]" style={{ ...DISPLAY, letterSpacing: '.02em', color: '#131114' }}>
                Six weeks, together
              </h2>
            </div>
            <div className="rounded-[20px] p-8 md:p-10" style={{ background: '#FFFFFF' }}>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {INCLUDES.map((item) => (
                  <li key={item} className="flex gap-3 text-[16px] leading-[1.5]" style={{ color: '#131114' }}>
                    <span className="mt-[9px] h-[7px] w-[7px] flex-none rounded-full" style={{ background: '#D99A22' }} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t pt-7" style={{ borderColor: '#EDE9EF' }}>
                <Eyebrow>January cohort</Eyebrow>
                <div className="text-[32px] leading-[1.2] font-light md:text-[40px]" style={{ ...DISPLAY, letterSpacing: '.02em', color: '#131114' }}>
                  $250 <span className="text-[16px] md:text-[18px]" style={{ color: '#544D5A' }}>per person</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden px-6 py-20 md:px-8 md:py-[112px]" style={{ background: '#000000' }}>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(120% 100% at 50% 100%, #FFF6AD 0%, rgba(254,225,106,.55) 28%, rgba(0,0,0,0) 72%)',
            opacity: 0.45,
          }}
        />
        <div className="relative mx-auto max-w-[760px] text-center">
          <h2 className="m-0 mb-6 text-[32px] leading-[1.1] font-light md:text-[48px] md:leading-[1.06]" style={{ ...DISPLAY, letterSpacing: '.02em', color: '#FBF7F2' }}>
            Ready to build something different?
          </h2>
          <div className="mx-auto mb-9 flex max-w-[580px] flex-col gap-4 text-[17px] leading-[1.55] md:text-[19px]" style={{ color: 'rgba(251,247,242,.72)' }}>
            <p className="m-0">
              If you&rsquo;re tired of trying to fit into a world that doesn&rsquo;t feel like yours, and curious what we might create
              instead, I&rsquo;d love to hear from you.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3.5">
            <a href="#inquire" className="rounded-lg px-8 py-4 text-[15px] font-semibold" style={primaryButton({ boxShadow: '0 0 40px rgba(254,225,106,.28)' })}>
              Send an inquiry
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackBooking('cohort_page')}
              className="rounded-lg px-8 py-4 text-[15px] font-semibold"
              style={secondaryButtonOnDark}
            >
              Book a conversation
            </a>
          </div>
          <div className="mt-8 flex flex-col gap-2 text-[14px]" style={{ color: 'rgba(251,247,242,.5)' }}>
            <p className="m-0">
              Here with a team?{' '}
              <Link to="/teams" style={{ color: '#FEE16A' }}>
                Explore the Team Program &rarr;
              </Link>
            </p>
            <p className="m-0">
              Curious about the ideas behind this?{' '}
              <Link to="/living-proof" style={{ color: '#FEE16A' }}>
                See where this came from &rarr;
              </Link>
            </p>
          </div>
        </div>
      </section>

      <InquiryForm
        offer="cohort"
        page="Now What? New Earth Incubator page"
        heading="Interested? Let’s talk."
        intro="Tell me a little about what brought you here and I’ll share more about the January cohort."
        messageLabel="Anything you’d like me to know? (optional)"
      />

      <MarketingFooter />
    </div>
  )
}
