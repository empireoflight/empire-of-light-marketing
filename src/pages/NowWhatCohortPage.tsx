import { useState } from 'react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { MarketingHeader } from '../components/MarketingHeader'
import { InquiryForm } from '../components/InquiryForm'
import { MarketingFooter } from '../components/MarketingFooter'
import { Seo } from '../components/Seo'
import { BOOKING_URL, DISPLAY, trackBooking } from '../components/shared'
import {
  Dawn,
  Drip,
  GooFilter,
  HeartLoop,
  IconHome,
  IconSprout,
  IconTogether,
  Starburst,
  Sun1,
  Sun2,
  Sun3,
  Sun4,
  Sun5,
  Sun6,
  SunBullet,
  Sundae,
} from './nowWhatArt'

const GRADIENT = 'linear-gradient(90deg,#FFF6AD 0%,#FFD0D3 50%,#FFA9F8 100%)'
const YELLOW = '#FFF6AD'
const PINK = '#FFA9F8'

const FACTS = ['Starts late January', 'Fridays at 11am Pacific · Online', 'Fewer than 10 people']

const STICKERS = [
  { text: 'Work?', color: YELLOW, rotate: -4 },
  { text: 'Live?', color: '#fff', rotate: 3 },
  { text: 'Play?', color: PINK, rotate: -2 },
  { text: 'Raise our kids?', color: '#fff', rotate: 2 },
  { text: 'Care for our elders?', color: YELLOW, rotate: -2 },
  { text: 'Build community?', color: PINK, rotate: 3 },
  { text: 'Spend our time and energy?', color: '#fff', rotate: -1 },
]

const MAYBES = [
  { Icon: IconHome, text: 'sell all our belongings and move to a commune together. Probably kidding!', rotate: -2, delay: '0s' },
  { Icon: IconTogether, text: 'become a support network that helps each other navigate life differently.', rotate: 1.5, delay: '-0.9s' },
  { Icon: IconSprout, text: 'incubate a new project, or discover something none of us had imagined.', rotate: -1, delay: '-1.8s' },
]

const CYCLE = [
  { stage: 'Reimagine', bg: YELLOW, body: 'Explore what you actually want, beyond what you’ve been taught is possible.' },
  { stage: 'Do', bg: '#FFE3BF', body: 'Start experimenting. Bring your vision into everyday life and see what we might create together.' },
  { stage: 'Unlearn', bg: '#FFD0D3', body: 'Notice the friction, fears, and old patterns that emerge, and question what you’ve been conditioned to accept.' },
  { stage: 'Evolve', bg: PINK, body: 'Learn from what happens. Let your vision grow and change.' },
]

const WEEKS: { label: string; title: string; body: string; bg: string; suns: (typeof Sun1)[] }[] = [
  { label: 'Week 1', title: 'Kickoff', body: 'Meet each other and get oriented to the Empire of Light method.', bg: YELLOW, suns: [Sun1] },
  {
    label: 'Week 2',
    title: 'Vision workshop',
    body: 'Everyone reflects on their own first, then we come together to share what we see. Together we map the themes and trends in our collective vision for a new earth.',
    bg: '#FFE3BF',
    suns: [Sun2],
  },
  {
    label: 'Week 3',
    title: 'Idea selection',
    body: 'We choose a theme (or two) worth exploring together, brainstorm actions and experiments, and sketch a rough plan for incubating it.',
    bg: '#FFD0D3',
    suns: [Sun3],
  },
  {
    label: 'Weeks 4–5',
    title: 'Explore & incubate',
    body: 'Using a human-centered design process, we put our ideas to the test. Expect things like market research, interviews or surveys with real people, and prototypes of our ideas.',
    bg: PINK,
    suns: [Sun4, Sun5],
  },
  {
    label: 'Week 6',
    title: 'Where we go from here',
    body: 'We decide what comes next. Do we carry the love and lessons with us, or keep incubating this into a real thing?',
    bg: '#fff',
    suns: [Sun6],
  },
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

const kicker = (color = '#131114'): CSSProperties => ({
  ...DISPLAY,
  margin: 0,
  fontWeight: 700,
  letterSpacing: '.1em',
  fontSize: 15,
  textTransform: 'uppercase',
  color,
})
const labH2 = (size: string): CSSProperties => ({
  ...DISPLAY,
  margin: 0,
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '.02em',
  fontSize: size,
  lineHeight: 1.52,
})
const wrap: CSSProperties = { maxWidth: 1120, margin: '0 auto', width: '100%', boxSizing: 'border-box' }
const sectionPad = 'clamp(60px,6.6vw,84px) 24px'
const buttonBase: CSSProperties = {
  ...DISPLAY,
  fontWeight: 700,
  fontSize: 18,
  lineHeight: 1,
  textDecoration: 'none',
  display: 'inline-block',
  padding: '20px 28px 15px',
  borderRadius: 18,
}
const body20: CSSProperties = { margin: 0, fontSize: 20, lineHeight: 1.6 }

export default function NowWhatCohortPage() {
  const [idea, setIdea] = useState('')
  const [prefill, setPrefill] = useState<{ text: string; nonce: number }>({ text: '', nonce: 0 })

  return (
    <div className="nw" style={{ width: '100%', overflowX: 'hidden', background: '#FDFAF4', color: '#131114', fontFamily: "'Work Sans', system-ui, sans-serif" }}>
      <Seo path="/new-earth-incubator" />
      <GooFilter />
      <MarketingHeader />

      {/* Hero */}
      <section style={{ position: 'relative', background: GRADIENT, overflow: 'hidden' }}>
        <div className="nw-rays" aria-hidden="true" />
        <div
          style={{
            ...wrap,
            position: 'relative',
            padding: 'clamp(56px,7vw,88px) 24px clamp(60px,6.6vw,84px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 26,
          }}
        >
          <p style={kicker()}>New Earth Incubator</p>
          <div className="nw-bob nw-slow" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <p className="nw-goo" style={{ ...labH2('clamp(14px,3vw,38px)'), lineHeight: 1.52, position: 'relative', zIndex: 1, whiteSpace: 'nowrap' }}>
              <span className="nw-lab">Do you ever look around and think</span>
            </p>
            <h1 className="nw-goo" style={{ ...labH2('clamp(48px,11vw,142px)'), lineHeight: 1.18, whiteSpace: 'nowrap', marginTop: '.03em' }}>
              <span className="nw-lab nw-big">
                <span style={{ color: YELLOW }}>Now What?</span>
              </span>
            </h1>
          </div>
          <p style={{ ...DISPLAY, margin: '8px 0 0', maxWidth: 760, fontWeight: 600, fontSize: 'clamp(24px,2.8vw,34px)', lineHeight: 1.25, textWrap: 'balance' }}>
            What if we stopped trying to make the existing world work for us&mdash;and started creating a better one?
          </p>
          <p style={{ margin: 0, fontSize: 20, lineHeight: 1.5 }}>First we dream about a different world. Then we start building it.</p>
          <ul style={{ margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
            {FACTS.map((fact) => (
              <li key={fact} style={{ listStyle: 'none', background: '#fff', border: '2px solid #000', borderRadius: 99, padding: '9px 18px', fontSize: 16, fontWeight: 600 }}>
                {fact}
              </li>
            ))}
          </ul>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
            <a className="nw-pop" href="#inquire" style={{ ...buttonBase, background: '#000', color: '#fff', border: '2px solid #000' }}>
              Send an inquiry
            </a>
            <a
              className="nw-pop"
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackBooking('cohort_hero')}
              style={{ ...buttonBase, background: '#fff', color: '#000', border: '2px solid #000' }}
            >
              Book a conversation
            </a>
          </div>
        </div>
      </section>

      {/* There has got to be a better way */}
      <section style={{ borderTop: '3px solid #000' }}>
        <div style={{ ...wrap, padding: sectionPad, display: 'flex', flexDirection: 'column', gap: 56 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '28px 64px', alignItems: 'center' }}>
            <div style={{ flex: '1 1 380px' }}>
              <h2 className="nw-goo" style={labH2('clamp(34px,4.6vw,60px)')}>
                <span className="nw-lab">There has got to be a better way.</span>
              </h2>
            </div>
            <p style={{ ...body20, flex: '1 1 380px' }}>
              You can feel it. The way we&rsquo;ve been living, working, and relating isn&rsquo;t it. Maybe you&rsquo;ve unmasked, left a relationship,
              questioned everything you thought you knew, or simply started imagining something radically different.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30, textAlign: 'center' }}>
            <p style={{ ...DISPLAY, margin: 0, fontWeight: 600, fontSize: 'clamp(26px,3.2vw,40px)', lineHeight: 1.2, maxWidth: 820, textWrap: 'balance' }}>
              What would it look like to build a life that actually works for us? How do we want to&hellip;
            </p>
            <ul style={{ margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', gap: '18px 16px', justifyContent: 'center', maxWidth: 960 }}>
              {STICKERS.map((s, i) => (
                <li key={s.text} style={{ listStyle: 'none', transform: `rotate(${s.rotate}deg)` }}>
                  <span
                    className="nw-stk"
                    style={{
                      display: 'inline-block',
                      animationDelay: `${(-0.43 * i).toFixed(2)}s`,
                      background: '#000',
                      color: s.color,
                      ...DISPLAY,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      fontSize: 'clamp(20px,2.6vw,32px)',
                      lineHeight: 1,
                      padding: '.62em .7em .42em',
                      borderRadius: '.55em',
                    }}
                  >
                    {s.text}
                  </span>
                </li>
              ))}
            </ul>
            <p style={{ ...body20, maxWidth: 640 }}>New Earth Incubator is a space to rethink these things together, and start doing something about them.</p>
          </div>
        </div>
      </section>

      {/* Let's build the future now: sunrise */}
      <section style={{ position: 'relative', background: '#000', color: '#fff', overflow: 'hidden' }}>
        <div
          style={{
            ...wrap,
            position: 'relative',
            zIndex: 1,
            padding: 'clamp(72px,9vw,120px) 24px 0',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <h2 style={{ ...DISPLAY, margin: 0, fontWeight: 700, textTransform: 'uppercase', fontSize: 'clamp(40px,7.6vw,100px)', lineHeight: 1.02, letterSpacing: '.01em', textWrap: 'balance' }}>
            <span style={{ color: YELLOW }}>Let&rsquo;s</span> build the future <span style={{ color: YELLOW }}>now.</span>
          </h2>
          <p style={{ ...body20, maxWidth: 640 }}>
            Over six weeks, we&rsquo;ll explore our individual visions, discover where they intersect, and start experimenting with what we might create together.
          </p>
        </div>
        <Dawn />
      </section>

      {/* Maybe we... */}
      <section style={{ background: GRADIENT, position: 'relative', overflow: 'hidden' }}>
        <div
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, WebkitMaskImage: 'linear-gradient(#000 55%,transparent)', maskImage: 'linear-gradient(#000 55%,transparent)' }}
        >
          <div className="nw-rays" />
        </div>
        <div style={{ ...wrap, position: 'relative', padding: sectionPad, display: 'flex', flexDirection: 'column', gap: 44 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 30, alignItems: 'stretch' }}>
            {MAYBES.map(({ Icon, text, rotate, delay }) => (
              <article
                key={text}
                className="nw-card"
                style={{
                  flex: '1 1 240px',
                  background: '#fff',
                  border: '3px solid #000',
                  borderRadius: 28,
                  padding: '28px 26px',
                  transform: `rotate(${rotate}deg)`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <Icon style={{ animationDelay: delay }} />
                <h3 style={{ ...DISPLAY, margin: 0, fontWeight: 700, fontSize: 24, lineHeight: 1, textTransform: 'uppercase' }}>Maybe we</h3>
                <p style={{ margin: 0, fontSize: 18, lineHeight: 1.5 }}>{text}</p>
              </article>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 20 }}>
            <h2 className="nw-goo" style={labH2('clamp(30px,4.2vw,54px)')}>
              <span className="nw-lab">The possibilities are open.</span>
            </h2>
            <p style={{ ...body20, maxWidth: 640 }}>
              We&rsquo;re not here to prescribe the future. We&rsquo;re here to explore what it could be, and start bringing it to life.
            </p>
            <div
              style={{
                background: '#000',
                borderRadius: 28,
                padding: '22px 22px 22px 28px',
                display: 'flex',
                flexWrap: 'wrap',
                gap: 14,
                alignItems: 'center',
                width: '100%',
                maxWidth: 820,
                boxSizing: 'border-box',
                textAlign: 'left',
              }}
            >
              <label htmlFor="nw-maybe" style={{ ...DISPLAY, fontWeight: 700, textTransform: 'uppercase', fontSize: 26, color: YELLOW, paddingTop: 7 }}>
                Maybe we
              </label>
              <input
                id="nw-maybe"
                type="text"
                placeholder="your idea goes here"
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                style={{ flex: '1 1 220px', minWidth: 0, font: 'inherit', fontSize: 18, padding: '14px 16px', border: 0, borderRadius: 14, background: '#fff', color: '#000' }}
              />
              <a
                className="nw-pop"
                href="#inquire"
                onClick={() => {
                  if (idea.trim()) setPrefill((p) => ({ text: `Maybe we ${idea.trim()}`, nonce: p.nonce + 1 }))
                }}
                style={{ ...DISPLAY, fontWeight: 700, fontSize: 17, lineHeight: 1, background: PINK, color: '#000', textDecoration: 'none', borderRadius: 14, padding: '19px 22px 14px' }}
              >
                Bring it with me
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why unlearning matters */}
      <section style={{ position: 'relative', background: '#FDFAF4' }}>
        <Drip />
        <div style={{ ...wrap, padding: '24px 24px clamp(72px,9vw,112px)', display: 'flex', flexWrap: 'wrap', gap: '36px 64px', alignItems: 'flex-start' }}>
          <div style={{ flex: '1 1 420px', display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p style={kicker('#7A4C00')}>Why unlearning matters</p>
            <h2 className="nw-goo" style={labH2('clamp(30px,3.9vw,50px)')}>
              <span className="nw-lab">
                We can&rsquo;t create something fundamentally different without <span style={{ color: PINK }}>unlearning.</span>
              </span>
            </h2>
          </div>
          <div style={{ flex: '1 1 420px', display: 'flex', flexDirection: 'column', gap: 18, fontSize: 18, lineHeight: 1.6 }}>
            <p style={{ margin: 0, fontWeight: 600, fontSize: 20 }}>It&rsquo;s easy to imagine a better world. It&rsquo;s much harder to actually build one.</p>
            <p style={{ margin: 0 }}>
              We carry so many assumptions about relationships, family, money, work, success, and what it means to be a good person. Even when we want
              something different, we can find ourselves recreating the same patterns.
            </p>
            <p style={{ margin: 0 }}>
              As we experiment, we&rsquo;ll pay attention to the discomfort, fears, and old patterns that surface, and create space to question them and
              work through them.
            </p>
            <p style={{ ...DISPLAY, margin: '10px 0 0', fontWeight: 600, fontSize: 28, lineHeight: 1.3 }}>
              We don&rsquo;t want to recreate the past with a{' '}
              <span style={{ background: GRADIENT, padding: '.16em .3em 0', borderRadius: '.3em', WebkitBoxDecorationBreak: 'clone', boxDecorationBreak: 'clone' }}>
                fresh coat of paint.
              </span>
            </p>
            <p style={{ ...DISPLAY, margin: 0, fontWeight: 600, fontSize: 28, lineHeight: 1.3 }}>
              We want to discover what becomes possible when we let go of the assumptions that got us here.
            </p>
          </div>
        </div>
      </section>

      {/* How we do it */}
      <section id="how" style={{ background: '#fff', borderTop: '3px solid #000' }}>
        <div style={{ ...wrap, padding: sectionPad, display: 'flex', flexDirection: 'column', gap: 40 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center' }}>
            <p style={kicker('#7A4C00')}>How we do it</p>
            <h2 className="nw-goo" style={labH2('clamp(30px,4.2vw,54px)')}>
              <span className="nw-lab">The Empire of Light framework</span>
            </h2>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px 64px', alignItems: 'center' }}>
            <div style={{ flex: '1 1 460px', minWidth: 0 }}>
              <HeartLoop />
            </div>
            <ol style={{ flex: '1 1 400px', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 26 }}>
              {CYCLE.map((item, i) => (
                <li key={item.stage} style={{ listStyle: 'none', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                  <span
                    aria-hidden="true"
                    style={{
                      flex: 'none',
                      width: 52,
                      height: 52,
                      borderRadius: '50%',
                      background: item.bg,
                      border: '3px solid #000',
                      boxSizing: 'border-box',
                      ...DISPLAY,
                      fontWeight: 700,
                      fontSize: 24,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      paddingTop: 5,
                    }}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 style={{ ...DISPLAY, margin: '0 0 4px', fontWeight: 700, fontSize: 26, lineHeight: 1.2 }}>{item.stage}</h3>
                    <p style={{ margin: 0, fontSize: 17, lineHeight: 1.55, color: '#3d3742' }}>{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <p style={{ ...body20, margin: '0 auto', maxWidth: 760, textAlign: 'center' }}>
            The group is an integral part of this process. We learn from each other, discover unexpected alignment, and explore what might be possible together.
          </p>
        </div>
      </section>

      {/* Week by week */}
      <section id="weeks" style={{ background: '#FDFAF4', borderTop: '3px solid #000' }}>
        <div style={{ ...wrap, padding: sectionPad, display: 'flex', flexDirection: 'column', gap: 44 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center' }}>
            <p style={kicker('#7A4C00')}>Week by week</p>
            <h2 className="nw-goo" style={labH2('clamp(34px,4.6vw,60px)')}>
              <span className="nw-lab">Six weeks, together</span>
            </h2>
          </div>
          <ol style={{ margin: '0 auto', padding: 0, width: '100%', maxWidth: 900, display: 'flex', flexDirection: 'column', gap: 24 }}>
            {WEEKS.map((w, i) => (
              <li
                key={w.label}
                style={{
                  listStyle: 'none',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '16px 28px',
                  alignItems: 'center',
                  background: w.bg,
                  border: '3px solid #000',
                  borderRadius: 22,
                  boxShadow: '6px 6px 0 #000',
                  padding: 'clamp(20px,3vw,30px)',
                  transform: `rotate(${i % 2 ? 0.5 : -0.5}deg)`,
                }}
              >
                <div style={{ flex: 'none', display: 'flex', gap: 6, width: w.suns.length > 1 ? 210 : 110 }}>
                  {w.suns.map((Sun, j) => (
                    <div key={j} style={{ flex: 1 }}>
                      <Sun />
                    </div>
                  ))}
                </div>
                <div style={{ flex: '1 1 300px', minWidth: 0 }}>
                  <p style={{ ...kicker('#7A4C00'), fontSize: 14, marginBottom: 4 }}>{w.label}</p>
                  <h3 style={{ ...DISPLAY, margin: '0 0 6px', fontWeight: 700, fontSize: 28, lineHeight: 1.15 }}>{w.title}</h3>
                  <p style={{ margin: 0, fontSize: 18, lineHeight: 1.55, color: '#2b262e' }}>{w.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What's included */}
      <section style={{ background: YELLOW, borderTop: '3px solid #000' }}>
        <div style={{ ...wrap, padding: sectionPad, display: 'flex', flexDirection: 'column', gap: 40 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center' }}>
            <p style={kicker()}>What&rsquo;s included</p>
            <h2 className="nw-goo" style={labH2('clamp(34px,4.6vw,60px)')}>
              <span className="nw-lab">What you get</span>
            </h2>
          </div>
          <ul style={{ margin: '0 auto', padding: 0, width: '100%', maxWidth: 980, columns: '2 380px', columnGap: 56 }}>
            {INCLUDES.map((item) => (
              <li
                key={item}
                style={{
                  breakInside: 'avoid',
                  listStyle: 'none',
                  display: 'flex',
                  gap: 14,
                  alignItems: 'center',
                  fontSize: 18,
                  lineHeight: 1.45,
                  padding: '12px 0',
                  borderBottom: '2px solid rgba(0,0,0,.12)',
                }}
              >
                <SunBullet />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Price + final CTA */}
      <section style={{ background: '#000', color: '#fff' }}>
        <div style={{ ...wrap, padding: sectionPad, display: 'flex', flexWrap: 'wrap', gap: '40px 72px', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: 210, height: 210, flex: 'none' }}>
            <Starburst />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                transform: 'rotate(-8deg)',
                color: '#000',
                ...DISPLAY,
                fontWeight: 700,
              }}
            >
              <span style={{ fontSize: 60, lineHeight: 0.9, paddingTop: 12 }}>$250</span>
              <span style={{ fontSize: 18 }}>per person</span>
            </div>
          </div>
          <div style={{ flex: '1 1 440px', maxWidth: 680, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p style={kicker(YELLOW)}>January cohort</p>
            <h2 style={{ ...DISPLAY, margin: 0, fontWeight: 700, textTransform: 'uppercase', fontSize: 'clamp(34px,4.8vw,62px)', lineHeight: 1.05, textWrap: 'balance' }}>
              Ready to build something different?
            </h2>
            <p style={{ margin: 0, fontSize: 19, lineHeight: 1.6, color: 'rgba(255,255,255,.88)' }}>
              If you&rsquo;re tired of trying to fit into a world that doesn&rsquo;t feel like yours, and curious what we might create instead, I&rsquo;d love to
              hear from you.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <a className="nw-pop" href="#inquire" style={{ ...buttonBase, background: YELLOW, color: '#000', border: `2px solid ${YELLOW}` }}>
                Send an inquiry
              </a>
              <a
                className="nw-pop"
                href={BOOKING_URL}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackBooking('cohort_page')}
                style={{ ...buttonBase, background: 'transparent', color: '#fff', border: '2px solid #fff' }}
              >
                Book a conversation
              </a>
            </div>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.9, color: 'rgba(255,255,255,.8)' }}>
              Here with a team?{' '}
              <Link to="/teams" style={{ color: YELLOW }}>
                Explore the Team Program &rarr;
              </Link>
              <br />
              Curious about the ideas behind this?{' '}
              <Link to="/living-proof" style={{ color: YELLOW }}>
                See where this came from &rarr;
              </Link>
            </p>
          </div>
        </div>
      </section>

      <InquiryForm
        variant="playful"
        offer="cohort"
        page="Now What? New Earth Incubator page"
        heading={
          <>
            Interested? <span style={{ color: YELLOW }}>Let&rsquo;s talk.</span>
          </>
        }
        intro="Tell me a little about what brought you here and I’ll share more about the January cohort."
        messageLabel="Anything you’d like me to know? (optional)"
        illustration={<Sundae />}
        prefill={prefill}
      />

      <MarketingFooter />
    </div>
  )
}
