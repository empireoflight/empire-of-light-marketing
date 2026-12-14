import { useState, type CSSProperties, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
// The poster's heart diagram with its white background removed, so it sits directly on the page.
import heartCycle from '../assets/landing/heart-cycle-transparent.svg'
import logoMark from '../assets/logo-mark.png'
import { Seo } from '../components/Seo'
import { DISPLAY, SUBSTACK_URL, primaryButton, trackSubstack } from '../components/shared'

// Landing page for people who find Kelly's art at a show (the Kirkland Arts Center Holiday Market). Standalone on purpose:
// no site header or footer, so it reads as "the page the art points to" rather than a page inside the marketing site.
// Layout follows the "Landing page · art" mockup, but typography, buttons, the lightburst logo, the heart diagram and the
// black sections use the real site styling (same as the home page).

// Every image in src/assets/art, keyed by its file name without the extension.
const IMAGES = import.meta.glob('../assets/art/*.jpg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const img = (id: string) => IMAGES[`../assets/art/${id}.jpg`]

const BEBAS: CSSProperties = { fontFamily: "'Bebas Neue', sans-serif", fontWeight: 400 }
const INK = '#131114'
const BODY = '#2B262E'
const GOLD_TEXT = '#7A5414' // darker than the site's #A96D0F so small text stays readable on the pastel background
const GOLD_ON_DARK = '#FEE16A'
const RED = '#D7263D'
const PRINT_SHADOW = '0 8px 22px rgba(19,17,20,0.13)'
const GLOW = 'radial-gradient(120% 100% at 50% 100%, #FFF6AD 0%, rgba(254,225,106,.55) 28%, rgba(0,0,0,0) 72%)'

/** Rotated, white-bordered print. `y` nudges it up or down so a row of them looks hung by hand. */
function Print({ id, w, h, rotate, y = 0, round = false, border = 5, style, className = '' }: {
  id: string
  w: number
  h: number
  rotate: number
  y?: number
  round?: boolean
  border?: number
  style?: CSSProperties
  className?: string
}) {
  return (
    <img
      src={img(id)}
      alt=""
      width={w}
      height={h}
      loading="lazy"
      className={`block flex-none object-cover ${className}`}
      style={{
        width: w,
        height: h,
        border: round ? undefined : `${border}px solid #fff`,
        borderRadius: round ? '50%' : undefined,
        boxShadow: PRINT_SHADOW,
        transform: `rotate(${rotate}deg)${y ? ` translateY(${y}px)` : ''}`,
        ...style,
      }}
    />
  )
}

function Kicker({ children, color = GOLD_TEXT, center = false }: { children: React.ReactNode; color?: string; center?: boolean }) {
  return (
    <p className={`m-0 text-[13px] font-semibold uppercase tracking-[0.18em] md:text-[14px] ${center ? 'text-center' : ''}`} style={{ ...DISPLAY, color }}>
      {children}
    </p>
  )
}

const bodyText = 'm-0 text-[18px] leading-[1.65] md:text-[20px]'

const CYCLE = [
  { stage: 'Reimagine', body: 'Set an emotionally resonant, yet tangible vision.' },
  { stage: 'Do', body: 'Take action towards it without over thinking it.' },
  { stage: 'Unlearn', body: 'Process all the gunk that comes up as you try new things and start to move in a new direction.' },
  { stage: 'Evolve', body: 'Reflect and evolve the vision based on learnings.' },
]

const OFFERS = [
  {
    eyebrow: 'For teams',
    title: 'Team programs',
    body: 'Great for teams going through a pivot or embarking on something new that want to get moving quickly, together, in the right direction.',
    cta: 'Explore team programs',
    to: '/teams',
  },
  {
    eyebrow: 'For individuals',
    title: 'Cohort programs',
    body: 'For people experiencing significant life shifts who want to reimagine their lives and start making it happen.',
    cta: 'Join a cohort',
    to: '/new-earth-incubator',
  },
]

const UPCOMING = [
  {
    eyebrow: 'Cohort · Starts January',
    title: 'New Earth Incubator',
    body: 'Learn how to navigate change with your heart as a compass and become way more efficient in the process.',
    to: '/new-earth-incubator',
  },
  {
    eyebrow: 'Workshop · In the new year',
    title: 'Time Magician Workshop',
    body: 'Take back control of your time. Get clear on what you really want to focus on, then use the Empire of Light framework to decide what to cut.',
  },
  {
    eyebrow: 'Workshop · In the new year',
    title: 'Intuitive Art Workshop',
    body: 'Make art without overthinking it, then explore what the patterns reveal. No experience needed.',
  },
]

type SignupStatus = 'idle' | 'sending' | 'done' | 'error'

function SignupForm() {
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('') // honeypot
  const [status, setStatus] = useState<SignupStatus>('idle')
  const [error, setError] = useState('')

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, company }),
      })
      const data = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.')
      setStatus('done')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  return (
    <form
      onSubmit={submit}
      className="relative overflow-hidden rounded-2xl px-6 py-9 md:px-10 md:py-11"
      style={{ background: '#000', color: '#FBF7F2', boxShadow: '0 18px 48px rgba(19,17,20,.28)' }}
    >
      <div className="pointer-events-none absolute inset-0" style={{ background: GLOW, opacity: 0.4 }} />
      <div className="relative flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <img src={logoMark} alt="" width={48} height={48} className="block flex-none" style={{ borderRadius: 11 }} />
          <h3 className="m-0 text-[26px] leading-[1.15] font-light md:text-[34px]" style={{ ...DISPLAY, letterSpacing: '.02em', color: '#FFFFFF' }}>
            Get updates on events &amp; new art
          </h3>
        </div>

        {status === 'done' ? (
          <p role="status" className="m-0 text-[18px] leading-[1.6]" style={{ color: GOLD_ON_DARK }}>
            You&rsquo;re on the list! Thanks for joining. I&rsquo;ll be in touch when dates and details are set.
          </p>
        ) : (
          <>
            <label htmlFor="art-email" className="text-[15px] font-semibold" style={{ ...DISPLAY, color: GOLD_ON_DARK }}>
              Email address
            </label>
            {/* Honeypot: hidden from people, tempting to bots. */}
            <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
              <label>
                Company
                <input type="text" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
              </label>
            </div>
            <div className="flex flex-wrap gap-3">
              <input
                id="art-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="min-w-0 flex-[1_1_260px] rounded-lg px-4 text-[17px] outline-none focus:ring-2 focus:ring-[#FEE16A]"
                style={{ minHeight: 52, background: '#FBF7F2', color: INK, border: '1px solid rgba(251,247,242,.4)' }}
              />
              <button
                type="submit"
                disabled={status === 'sending'}
                className="flex-none rounded-lg px-7 text-[15px] font-semibold disabled:opacity-60"
                style={{ ...primaryButton(), minHeight: 52, cursor: status === 'sending' ? 'wait' : 'pointer', border: 0 }}
              >
                {status === 'sending' ? 'Sending…' : 'Keep me posted'}
              </button>
            </div>
            {status === 'error' && (
              <p role="alert" className="m-0 text-[15px]" style={{ color: '#FFB4B4' }}>
                {error}
              </p>
            )}
            <p className="m-0 text-[14px] leading-[1.5]" style={{ color: 'rgba(251,247,242,.6)' }}>
              Occasional emails only. Unsubscribe anytime.
            </p>
          </>
        )}
      </div>
    </form>
  )
}

export default function ArtPage() {
  return (
    <div
      className="min-h-screen overflow-hidden"
      style={{
        width: '100%',
        background: '#FDFAF4',
        fontFamily: "'Work Sans', system-ui, sans-serif",
        color: BODY,
      }}
    >
      <Seo path="/art" />

      {/* Top art strip + intro. The pastel gradient lives only here and fades to the site's cream. */}
      <div style={{ background: 'linear-gradient(180deg, #FFF1B8 0%, #FFE2D6 38%, #FFEFF0 72%, #FDFAF4 100%)' }}>
      <div role="img" aria-label="A few pieces from my collection" className="flex flex-wrap items-center justify-center gap-x-7 gap-y-6 px-6 pt-8 pb-4 sm:pt-12 sm:pb-6">
        <Print id="a0c59b27ebc14c93d3738452974437fe" w={150} h={140} rotate={-4} />
        <Print id="3d68f6f69fa50989528847d9322eff7f" w={130} h={160} rotate={3} y={14} />
        <Print id="a46aad2c76fad04cc3dc1180631d5384" w={120} h={168} rotate={-2} />
        <Print id="a5e68b2e5f1aa0633df68e3cb948b72f" w={160} h={150} rotate={4} y={10} />
        <Print id="b259abb1625bf47c5775cb14c5c02c04" w={124} h={166} rotate={-3} className="max-sm:hidden" />
        <Print id="f0343fc34ef2d71f1d6c9887a5da7aed" w={140} h={156} rotate={2} y={16} className="max-sm:hidden" />
        <Print id="ce1e25c1f4cd6d550d070079ee397d2c" w={170} h={140} rotate={-4} className="max-sm:hidden" />
        <Print id="cc0f9df9e62b9cbc3948db211c7f6437" w={120} h={120} rotate={6} y={6} round className="max-sm:hidden" />
      </div>

      <div className="mx-auto box-border grid max-w-[1360px] grid-cols-[minmax(0,1fr)] px-6 pt-12 pb-24 min-[961px]:grid-cols-[minmax(0,1fr)_minmax(0,720px)_minmax(0,1fr)] min-[961px]:gap-x-10">
        {/* Left rail */}
        <div aria-hidden="true" className="hidden flex-col items-end min-[961px]:flex" style={{ gap: 220, paddingTop: 120 }}>
          <Print id="0e48299dbe81e550f34ddc504f30dc30" w={170} h={190} rotate={-5} />
          <Print id="fa44d2720088aa5712ff56ab3d596c01" w={150} h={196} rotate={3} style={{ marginRight: 40 }} />
        </div>

        {/* Main column */}
        <main className="flex min-w-0 flex-col" style={{ gap: 72 }}>
          <section className="flex flex-col gap-6">
            <Kicker>Found my art at the Kirkland Arts Center Holiday Market? Welcome!</Kicker>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
              <img
                src={img('b29e6d71ca424edbfd655b00775b562a')}
                alt="Kelly Woznicki, laughing, in a green top and orange-striped scarf"
                width={220}
                height={260}
                className="block flex-none object-cover"
                style={{ width: 220, height: 260, border: '6px solid #fff', boxShadow: PRINT_SHADOW, transform: 'rotate(-4deg)' }}
              />
              {/* Red label with white text: matches Kelly's printed cards from the art market. */}
              <h1 className="m-0" style={{ ...BEBAS, fontSize: 'clamp(56px, 11vw, 88px)', lineHeight: 1.12, letterSpacing: '0.01em' }}>
                <span style={{ background: RED, color: '#fff', padding: '2px 20px', borderRadius: 12, WebkitBoxDecorationBreak: 'clone', boxDecorationBreak: 'clone' }}>
                  Hi, I&rsquo;m Kelly!
                </span>
              </h1>
            </div>
            <p className={bodyText}>
              A few years ago, my whole life blew up. When I found myself in a very intense awakening journey, I started following my intuition and
              making a lot of art.
            </p>
            <p className={bodyText}>
              I just make the art without thinking, then analyze the patterns later. As I healed, my art (and my health, and my life) got better and
              better. Eventually, I discovered the pattern behind my transformation:
            </p>
          </section>

          {/* The cycle */}
          <section aria-labelledby="cycle" className="flex flex-col items-center gap-9">
            <h2 id="cycle" className="m-0 text-center text-[32px] leading-[1.15] font-light md:text-[48px] md:leading-[1.1]" style={{ ...DISPLAY, letterSpacing: '.02em', color: INK }}>
              Reimagine. Do. Unlearn. Evolve.
            </h2>
            <img
              src={heartCycle}
              alt="Heart diagram: Reimagine leads to Do, Do to Unlearn, Unlearn to Evolve, and Evolve back to Reimagine, in a loop"
              width={730}
              height={566}
              className="block w-full max-w-[560px]"
              style={{ aspectRatio: '730 / 566', filter: 'drop-shadow(0 10px 22px rgba(90,20,60,.16))' }}
            />
            <dl className="m-0 grid w-full gap-x-6 gap-y-4 md:grid-cols-[auto_minmax(0,1fr)]">
              {CYCLE.map((item) => (
                <div key={item.stage} className="contents">
                  <dt className="text-[15px] font-bold uppercase tracking-[0.14em] md:pt-1.5 md:text-right" style={{ ...DISPLAY, color: GOLD_TEXT }}>
                    {item.stage}
                  </dt>
                  <dd className="m-0 -mt-2 text-[18px] leading-[1.6] md:mt-0 md:text-[20px]">{item.body}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="flex flex-col gap-6">
            <p className={bodyText}>
              My best art tends to come during the <strong>evolve</strong> phase, usually after I&rsquo;ve processed some difficult feelings and
              reached a new state of awareness.
            </p>
            <p className={bodyText}>
              I presented a poster about this methodology at The Science of Consciousness conference in October, and now it&rsquo;s the foundation
              of my business, Empire of Light.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="/science-of-consciousness/"
                className="inline-flex items-center gap-2.5 rounded-lg px-7 py-4 text-[15px] font-semibold"
                style={primaryButton({ boxShadow: '0 6px 20px rgba(169,109,15,.28)' })}
              >
                See the conference poster
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </section>
        </main>

        {/* Right rail */}
        <div aria-hidden="true" className="hidden flex-col items-start min-[961px]:flex" style={{ gap: 200, paddingTop: 40 }}>
          <Print id="c8d354093dec8062cb9aaf03774e7299" w={160} h={196} rotate={4} />
          <Print id="a20b66063fe8fbfdb2c847d9096f9ccb" w={150} h={200} rotate={-3} style={{ marginLeft: 40 }} />
        </div>
      </div>

      </div>

      {/* Empire of Light: black band, same treatment as the home page hero */}
      <section aria-labelledby="eol" className="relative overflow-hidden px-6 py-20 md:px-8 md:py-[112px]" style={{ background: '#000', color: '#FBF7F2' }}>
        <div className="pointer-events-none absolute inset-0" style={{ background: GLOW, opacity: 0.55 }} />
        <div className="relative mx-auto flex max-w-[1040px] flex-col items-center gap-6 text-center">
          <img src={logoMark} alt="" width={96} height={96} className="block" style={{ borderRadius: 20, boxShadow: '0 0 60px rgba(254,225,106,.22)' }} />
          <Kicker color={GOLD_ON_DARK} center>
            A heart-centered operating system
          </Kicker>
          <h2 id="eol" className="m-0 text-[38px] leading-[1.1] font-light md:text-[56px] md:leading-[1.06]" style={{ ...DISPLAY, letterSpacing: '.02em', color: '#FBF7F2' }}>
            What&rsquo;s Empire of Light?
          </h2>
          <p className="m-0 max-w-[720px] text-[18px] leading-[1.55] md:text-[21px]" style={{ color: 'rgba(251,247,242,.78)' }}>
            It&rsquo;s a heart-centered operating framework, designed to bring out the best in people and bring good things into the world.
          </p>
          <div className="mt-6 grid w-full grid-cols-1 gap-5 text-left min-[961px]:grid-cols-2">
            {OFFERS.map((offer) => (
              <Link
                key={offer.title}
                to={offer.to}
                className="group flex flex-col gap-3.5 rounded-2xl border p-7 transition-colors hover:border-[rgba(254,225,106,.55)] md:p-9"
                style={{
                  borderColor: 'rgba(254,225,106,.24)',
                  background: 'linear-gradient(180deg, rgba(255,255,255,.07) 0%, rgba(255,255,255,.02) 100%)',
                  boxShadow: 'inset 0 1px 0 rgba(254,225,106,.18)',
                }}
              >
                <Kicker color={GOLD_ON_DARK}>{offer.eyebrow}</Kicker>
                <h3 className="m-0 text-[28px] leading-[1.15] font-light md:text-[34px]" style={{ ...DISPLAY, letterSpacing: '.02em', color: '#FBF7F2' }}>
                  {offer.title}
                </h3>
                <p className="m-0 grow text-[16px] leading-[1.62] md:text-[17px]" style={{ color: 'rgba(251,247,242,.72)' }}>
                  {offer.body}
                </p>
                <span className="mt-2 text-[14px] font-semibold uppercase tracking-[0.1em]" style={{ ...DISPLAY, color: GOLD_ON_DARK }}>
                  {offer.cta} <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
                </span>
              </Link>
            ))}
          </div>
          <p className="m-0 mt-4 text-[24px] leading-[1.3] font-light italic md:text-[30px]" style={{ ...DISPLAY, color: GOLD_ON_DARK }}>
            Unconventional is celebrated here!
          </p>
        </div>
      </section>

      {/* Upcoming + email signup */}
      <section id="upcoming" aria-labelledby="upcoming-h" className="px-6 pt-20 pb-12 md:pt-24">
        <div className="mx-auto flex max-w-[1040px] flex-col gap-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <Kicker center>Coming up in the new year</Kicker>
            <h2 id="upcoming-h" className="m-0 text-[32px] leading-[1.12] font-light md:text-[48px]" style={{ ...DISPLAY, letterSpacing: '.02em', color: INK }}>
              More to look forward to
            </h2>
            <p className="m-0 max-w-[640px] text-[18px] leading-[1.6] md:text-[20px]">Join my email list to be the first to hear when dates and details are set.</p>
          </div>
          <div className="grid grid-cols-1 gap-5 min-[961px]:grid-cols-3">
            {UPCOMING.map((item) => (
              <div key={item.title} className="flex flex-col gap-3 rounded-2xl border p-7" style={{ background: '#FFFFFF', borderColor: '#D8D2DC', boxShadow: '0 1px 2px rgba(19,17,20,.06), 0 12px 32px rgba(90,20,60,.08)' }}>
                <Kicker>{item.eyebrow}</Kicker>
                <h3 className="m-0 text-[24px] leading-[1.2] font-light md:text-[26px]" style={{ ...DISPLAY, letterSpacing: '.02em', color: INK }}>
                  {item.title}
                </h3>
                <p className="m-0 grow text-[16px] leading-[1.6]" style={{ color: '#544D5A' }}>
                  {item.body}
                </p>
                {item.to && (
                  <Link to={item.to} className="mt-1 text-[14px] font-semibold uppercase tracking-[0.1em]" style={{ ...DISPLAY, color: GOLD_TEXT }}>
                    Learn more &rarr;
                  </Link>
                )}
              </div>
            ))}
          </div>
          <SignupForm />
        </div>
      </section>

      {/* Bottom art strip */}
      <div aria-hidden="true" className="flex flex-wrap items-center justify-center gap-7 px-6 pt-12 pb-10">
        <Print id="45923e14ba253f1374faf9aac7f19543" w={140} h={166} rotate={3} />
        <Print id="3ed79b5402af1d8781edc4af405fe53f" w={130} h={162} rotate={-4} y={12} />
        <Print id="0fdb2cb68477b031ae17facc5d232682" w={120} h={168} rotate={2} />
        <Print id="5e870443b3f987643934f33290df1f35" w={124} h={166} rotate={-3} y={8} />
        <Print id="10bf18dd1f1b61cbff22d4b5c5cfe5fc" w={160} h={166} rotate={-3} className="max-sm:hidden" />
        <Print id="27799eb3fe719f62fb832b88f31405c9" w={150} h={166} rotate={4} y={14} className="max-sm:hidden" />
        <Print id="25371981ef4445fc5583007c468e129d" w={116} h={170} rotate={-2} className="max-sm:hidden" />
        <Print id="eea10ea937f54ed26b52736ec9ce45e2" w={140} h={160} rotate={3} y={10} className="max-sm:hidden" />
      </div>

      <section aria-labelledby="follow" className="flex flex-col items-center gap-5 px-6 pt-4 pb-10">
        <h2 id="follow" className="m-0 text-center text-[30px] leading-[1.2] font-light md:text-[38px]" style={{ ...DISPLAY, letterSpacing: '.02em', color: INK }}>
          Follow along
        </h2>
        <nav aria-label="Social media" className="flex flex-wrap justify-center gap-3.5">
          {[
            { label: 'Instagram', href: 'https://www.instagram.com/kellywoz.io' },
            { label: 'TikTok', href: 'https://www.tiktok.com/@kellywoz.io' },
            { label: 'Substack', href: SUBSTACK_URL, onClick: () => trackSubstack('art_page') },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kellywoznicki/' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              onClick={link.onClick}
              className="inline-flex w-[140px] items-center justify-center rounded-lg text-[16px] font-semibold transition-colors hover:bg-[#B01E33]"
              // Josefin sits high in its line box, so the extra top padding centers the letters optically.
              style={{ ...DISPLAY, minHeight: 52, padding: '4px 0 0', color: '#FFFFFF', background: RED, boxShadow: '0 6px 16px rgba(215,38,61,.25)' }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </section>

      <footer className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t px-6 pt-8 pb-14 text-[15px] font-medium" style={{ borderColor: 'rgba(19,17,20,.12)' }}>
        <span className="text-[14px] font-semibold uppercase tracking-[0.14em]" style={{ ...DISPLAY, color: INK }}>
          Empire of Light
        </span>
        <Link to="/" style={{ color: GOLD_TEXT }}>
          empireoflightcollective.com
        </Link>
        <a href="mailto:kelly@empireoflightcollective.com" style={{ color: GOLD_TEXT }}>
          kelly@empireoflightcollective.com
        </a>
      </footer>
    </div>
  )
}
