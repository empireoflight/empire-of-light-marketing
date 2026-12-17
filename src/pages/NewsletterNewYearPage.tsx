import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { MarketingHeader } from '../components/MarketingHeader'
import { MarketingFooter } from '../components/MarketingFooter'
import { Seo } from '../components/Seo'
import { SubscribeForm } from '../components/SubscribeForm'
import { DISPLAY } from '../components/shared'
import { GooFilter } from './nowWhatArt'

// Web version of the "New Year, New Earth!" newsletter (also sent by email). Uses the same playful label style as the
// New Earth Incubator page (.nw rules in index.css).
const GRADIENT = 'linear-gradient(90deg,#FFF6AD 0%,#FFD0D3 50%,#FFA9F8 100%)'
const YELLOW = '#FFF6AD'
const PINK = '#FFA9F8'

const kicker = (color = '#131114'): CSSProperties => ({
  ...DISPLAY,
  margin: 0,
  fontWeight: 700,
  letterSpacing: '.1em',
  fontSize: 15,
  textTransform: 'uppercase',
  color,
})
const para: CSSProperties = { margin: 0, fontSize: 20, lineHeight: 1.65, color: '#131114' }
const cardParaStyle: CSSProperties = { margin: 0, fontSize: 19, lineHeight: 1.6, color: '#2b262e' }
const card = (bg: string, rotate: number): CSSProperties => ({
  background: bg,
  border: '3px solid #000',
  borderRadius: 22,
  boxShadow: '6px 6px 0 #000',
  padding: 'clamp(24px,3.4vw,36px)',
  transform: `rotate(${rotate}deg)`,
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
})
const cardH2: CSSProperties = {
  ...DISPLAY,
  margin: 0,
  fontWeight: 700,
  textTransform: 'uppercase',
  fontSize: 'clamp(26px,3.4vw,36px)',
  lineHeight: 1.15,
  color: '#000',
}
const button = (bg: string, color = '#000', border = '#000'): CSSProperties => ({
  ...DISPLAY,
  fontWeight: 700,
  fontSize: 18,
  lineHeight: 1,
  textDecoration: 'none',
  display: 'inline-block',
  padding: '20px 28px 15px',
  borderRadius: 18,
  background: bg,
  color,
  border: `3px solid ${border}`,
  alignSelf: 'flex-start',
})
const ext = { target: '_blank', rel: 'noreferrer' } as const
const link: CSSProperties = { color: '#000', fontWeight: 600, textDecorationThickness: 2, textUnderlineOffset: 3 }

export default function NewsletterNewYearPage() {
  return (
    <div className="nw" style={{ width: '100%', overflowX: 'hidden', background: '#FDFAF4', color: '#131114', fontFamily: "'Work Sans', system-ui, sans-serif" }}>
      <Seo path="/newsletter/new-year-new-earth" />
      <GooFilter />
      <MarketingHeader />

      {/* Hero */}
      <section style={{ position: 'relative', background: GRADIENT, overflow: 'hidden' }}>
        <div className="nw-rays" aria-hidden="true" />
        <div
          style={{
            position: 'relative',
            maxWidth: 1120,
            margin: '0 auto',
            padding: 'clamp(56px,7vw,88px) 24px clamp(56px,6.6vw,80px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 28,
          }}
        >
          <p style={kicker()}>A note from Kelly &middot; December 2026</p>
          <h1 className="nw-goo nw-bob nw-slow" style={{ ...DISPLAY, margin: 0, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.02em', fontSize: 'clamp(40px,9vw,112px)', lineHeight: 1.22 }}>
            <span className="nw-lab nw-big">
              <span style={{ color: YELLOW }}>New Year,</span>
            </span>
            <br />
            <span className="nw-lab nw-big">
              <span style={{ color: YELLOW }}>New Earth!</span>
            </span>
          </h1>
          <a className="nw-pop" href="#subscribe" style={{ ...button('#000', YELLOW, '#000'), alignSelf: 'center' }}>
            Subscribe
          </a>
        </div>
      </section>

      {/* The letter */}
      <article style={{ maxWidth: 760, margin: '0 auto', padding: 'clamp(48px,6vw,72px) 24px 8px', display: 'flex', flexDirection: 'column', gap: 22 }}>
        <p style={para}>Thank you so much for being here! I hope you are finding moments for peace and wonder during this holiday season.</p>
        <p style={para}>
          While the road may be bumpy to get there, I really do believe we are at the beginning of a shift towards a much better world. Much of that shift is
          an inner shift. You can see it in the Blue Wave. The vote to release the Epstein Files. In the strange wave of illnesses that seem to be plaguing a
          lot of people.
        </p>
        <p style={para}>
          I see it all as part of the collective awakening! It&rsquo;s a physical and emotional process that we all seem to be going through to purge the
          shadow from ourselves. Keep going!
        </p>
      </article>

      {/* New Earth Incubator */}
      <section style={{ maxWidth: 820, margin: '0 auto', padding: '40px 24px 24px' }}>
        <div style={card(YELLOW, -0.6)}>
          <p style={kicker('#7A4C00')}>&#9728; Starting in January</p>
          <h2 style={cardH2}>New Earth Incubator</h2>
          <p style={cardParaStyle}>
            Do you ever look around and think &ldquo;Now What?&rdquo; The ways we&rsquo;ve been living feel like they&rsquo;ve run their course, but it&rsquo;s
            not clear what&rsquo;s next. That&rsquo;s because we have to build it!
          </p>
          <p style={cardParaStyle}>
            In late January, I&rsquo;m launching the New Earth Incubator. Together, using the Empire of Light heart-centered methodology, we will tap into our
            hearts to clarify what we really want out of life, and then we&rsquo;ll apply human-centered design principles to explore and prototype ideas
            together.
          </p>
          <p style={cardParaStyle}>
            We may end up with a new business at the end, but at minimum, I promise it will be like a breath of fresh air. Come join us!
          </p>
          <Link className="nw-pop" to="/new-earth-incubator" style={button(PINK)}>
            Learn more &rarr;
          </Link>
        </div>
      </section>

      {/* 2027 */}
      <section style={{ maxWidth: 820, margin: '0 auto', padding: '24px 24px 24px' }}>
        <div style={card('#FFD0D3', 0.6)}>
          <h2 style={cardH2}>Other things I&rsquo;m exploring in 2027</h2>
          <p style={cardParaStyle}>
            &#9728;&nbsp; <strong>Open a slightly feral, authentic wellness space or pop up series.</strong> Think twerk classes, kid friendly flailing tube
            dance parties, psi games, non-serious drum and didgeridoo circles, collaborative art, and milkshake and french fry parties. We all need more silly,
            stupid fun! (This is my flavor of unmasking, spirituality, and consciousness expansion. It does not have to be so serious!)
          </p>
          <p style={cardParaStyle}>
            &#9728;&nbsp; <strong>Less AI; More Psi!</strong> What&rsquo;s Psi? Psi is the umbrella term for things like extrasensory perception, telekinesis,
            remote viewing, telepathy, etc. I find that I really love these communities, and I will lean into them more in 2027. I recently joined the{' '}
            <a href="https://jointhedisco.com/" {...ext} style={link}>
              Disco Community
            </a>
            , and it&rsquo;s been cool to be in a group of like-minded people. I want to attend events like{' '}
            <a href="https://theplasmaparadigm.com/" {...ext} style={link}>
              The Plasma Paradigm
            </a>
            ,{' '}
            <a href="https://psigamesinternational.com/" {...ext} style={link}>
              The Psi Games
            </a>
            , and{' '}
            <a href="https://atomikaroswell.com/" {...ext} style={link}>
              ATOMIKA
            </a>
            . I don&rsquo;t know if I will attend all of those events, but that&rsquo;s the vibe I&rsquo;m going for in 2027! Of course, I will still use AI to
            bring my ideas to life, but I realized in 2026 that I do not like the AI space in itself. We need to figure out what&rsquo;s worth building first.
          </p>
        </div>
      </section>

      {/* Sign-off */}
      <section style={{ maxWidth: 760, margin: '0 auto', padding: '40px 24px clamp(56px,6vw,80px)', display: 'flex', flexDirection: 'column', gap: 22 }}>
        <p style={para}>
          As we go into 2027, I invite you to open your mind to things you may have believed are impossible. I&rsquo;d love to hear from you. Just hit reply on
          the email and tell me what you&rsquo;re feeling in the air.
        </p>
        <p style={para}>
          With love, light and authentic truth,
          <br />
          <span style={{ ...DISPLAY, fontWeight: 700, fontSize: 28 }}>Kelly</span>
        </p>
      </section>

      {/* Subscribe */}
      <section id="subscribe" style={{ background: '#000', color: '#fff', borderTop: '3px solid #000' }}>
        <div
          style={{
            maxWidth: 1120,
            margin: '0 auto',
            padding: 'clamp(56px,6.6vw,84px) 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 22,
          }}
        >
          <p style={kicker(YELLOW)}>Join the list</p>
          <h2 style={{ ...DISPLAY, margin: 0, fontWeight: 700, textTransform: 'uppercase', fontSize: 'clamp(30px,4.6vw,56px)', lineHeight: 1.1, textWrap: 'balance' }}>
            Want notes like this in your inbox?
          </h2>
          <p style={{ margin: 0, maxWidth: 560, fontSize: 19, lineHeight: 1.6, color: 'rgba(255,255,255,.88)' }}>
            Occasional letters about the shift, what I&rsquo;m building, and what I&rsquo;m learning along the way.
          </p>
          <SubscribeForm source="newsletter-new-year-new-earth" />
        </div>
      </section>

      <MarketingFooter />
    </div>
  )
}
