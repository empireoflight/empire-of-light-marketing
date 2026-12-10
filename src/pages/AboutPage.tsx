import { Link } from 'react-router-dom'
import '../styles/dc-about.css'
import founderPhoto from '../assets/landing/founder-photo.jpg'
import { MarketingHeader } from '../components/MarketingHeader'
import { MarketingFooter } from '../components/MarketingFooter'
import { Seo } from '../components/Seo'
import { trackBooking } from '../components/shared'

/* Ported from the Claude Design export. The markup and inline styles come straight from the design; the animations live in styles/dc-about.css. */
export default function AboutPage() {
  return (
    <div style={{ width: '100%', overflowX: 'hidden', background: '#FDFAF4' }}>
      <Seo path="/about" />
      <MarketingHeader />
      <div className="dc-about" style={{ fontFamily: "'Work Sans',system-ui,sans-serif", fontSize: 16, color: "#131114", background: "#FDFAF4", width: "100%", overflow: "hidden", position: "relative" }}>
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <defs>
            <filter id="goo" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
              <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b" />
              <feColorMatrix in="b" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 22 -10" result="g" />
              <feComposite in="SourceGraphic" in2="g" operator="atop" />
            </filter>
          </defs>
        </svg>
        <section style={{ background: "#FDFAF4", padding: "clamp(56px,7vw,96px) clamp(20px,2.5vw,32px)", overflow: "hidden" }}>
          <div style={{ maxWidth: "1120px", margin: "0 auto", width: "100%", position: "relative", display: "flex", flexWrap: "wrap", gap: "48px 64px", alignItems: "center" }}>
            <div style={{ flex: "1 1 300px", minWidth: "0" }}>
              <div style={{ position: "relative", width: "min(100%,340px)", height: "400px", margin: "0 auto" }}>
                <svg className="tw" aria-hidden="true" viewBox="0 0 20 20" width="26" height="26" style={{ position: "absolute", left: "2%", top: "6%" }}>
                  <path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z" fill="#FEE16A" />
                </svg>
                <svg className="tw" aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" style={{ position: "absolute", left: "88%", top: "2%" }}>
                  <path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z" fill="#FFA9F8" />
                </svg>
                <svg className="tw" aria-hidden="true" viewBox="0 0 20 20" width="24" height="24" style={{ position: "absolute", left: "92%", top: "70%" }}>
                  <path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z" fill="#D99A22" />
                </svg>
                <div style={{ position: "absolute", left: "12%", top: "6%", width: "72%", background: "#fff", border: "1px solid #D8D2DC", boxShadow: "0 12px 28px rgba(19,17,20,.12)", padding: "12px 12px 0", transform: "rotate(-4deg)" }}>
                  <span aria-hidden="true" style={{ position: "absolute", left: "50%", top: "-14px", width: "84px", height: "26px", marginLeft: "-42px", background: "rgba(255,246,173,.92)", border: "1px solid #E8D98A", transform: "rotate(3deg)" }} />
                  <img src={founderPhoto} alt="Kelly Woznicki, founder of Empire of Light" style={{ display: "block", width: "100%", height: "auto" }} />
                  <p style={{ margin: "0", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "16px", textAlign: "center", padding: "12px 0 10px" }}>
                    Kelly, mid-laugh
                  </p>
                </div>
                <span className="stk" aria-hidden="true" style={{ position: "absolute", left: "-4%", top: "58%", transform: "rotate(-8deg)", background: "#FFF6AD", color: "#131114", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "700", fontSize: "14px", textTransform: "uppercase", letterSpacing: ".04em", lineHeight: "1", padding: "10px 12px 7px", borderRadius: "10px", border: "1.5px solid #131114", whiteSpace: "nowrap", animationDelay: "-3.2s" }}>
                  Product brain
                </span>
                <span className="stk" aria-hidden="true" style={{ position: "absolute", left: "70%", top: "40%", transform: "rotate(7deg)", background: "#FFA9F8", color: "#131114", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "700", fontSize: "14px", textTransform: "uppercase", letterSpacing: ".04em", lineHeight: "1", padding: "10px 12px 7px", borderRadius: "10px", border: "1.5px solid #131114", whiteSpace: "nowrap", animationDelay: "-2.8s" }}>
                  Big heart
                </span>
                <span className="stk" aria-hidden="true" style={{ position: "absolute", left: "30%", top: "88%", transform: "rotate(-3deg)", background: "#fff", color: "#131114", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "700", fontSize: "14px", textTransform: "uppercase", letterSpacing: ".04em", lineHeight: "1", padding: "10px 12px 7px", borderRadius: "10px", border: "1.5px solid #131114", whiteSpace: "nowrap", animationDelay: "-1.2s" }}>
                  Ex-triathlon coach
                </span>
              </div>
            </div>
            <div style={{ flex: "1.4 1 min(100%,440px)", minWidth: "0" }}>
              <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
                About
              </p>
              <h1 style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(40px,4.38vw,56px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#131114", textWrap: "pretty" }}>
                Hi, I’m Kelly Woznicki
              </h1>
              <p style={{ margin: "0 0 32px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "500", fontSize: "clamp(24px,2.6vw,32px)", lineHeight: "1.3" }}>
                I’m a
                {' '}
                <span style={{ position: "relative", display: "inline-block" }}>
                  transformation
                  <svg viewBox="0 0 200 24" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", left: "-2%", bottom: "-.25em", width: "104%", height: ".4em", overflow: "visible" }}>
                    <path className="draw" d="M4 16C48 6 120 4 196 12" fill="none" stroke="#D99A22" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                </span>
                {' '}
                person.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px" }}>
                <a target="_blank" href="https://www.linkedin.com/in/kellywoznicki/" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "14px", letterSpacing: ".1em", textTransform: "uppercase", color: "#A96D0F", textDecoration: "none", padding: "8px 0", display: "inline-block" }} rel="noreferrer">
                  Connect on LinkedIn →
                </a>
                <Link to="/lets-chat" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "14px", letterSpacing: ".1em", textTransform: "uppercase", color: "#A96D0F", textDecoration: "none", padding: "8px 0", display: "inline-block" }}>
                  Get in touch →
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section style={{ background: "#FDFAF4", padding: "0 clamp(20px,2.5vw,32px) clamp(60px,7.5vw,96px)", position: "relative" }}>
          <div style={{ maxWidth: "760px", margin: "0 auto", width: "100%", position: "relative" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.62", color: "#131114" }}>
                I got sick of being squeezed by a system that doesn’t work for me, so I partner with like-minded people to make work awesome and drive results.
              </p>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.62", color: "#544D5A" }}>
                For over 15 years, I worked in product management and UX inside tech — designing complex products, aligning cross-functional teams, navigating ambiguity, and shipping at scale. I learned how organizations actually work: where they stall, where they fracture, and where leverage lives.
              </p>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.62", color: "#544D5A" }}>
                I also learned how easy it is to burn out inside high-performance environments that ignore the human and energetic layers driving them.
              </p>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.62", color: "#544D5A" }}>
                Despite my best efforts to regulate myself, in 2022, I hit my own breaking point.
              </p>
              <figure style={{ margin: "16px 0", padding: "28px 0 28px 32px", borderLeft: "3px solid #D99A22", position: "relative" }}>
                <p style={{ margin: "0", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(26px,3vw,36px)", lineHeight: "1.3", color: "#131114" }}>
                  What followed wasn’t a rebrand. I completely
                  {' '}
                  <span className="rb" style={{ display: "inline-block" }}>
                    rebuilt
                  </span>
                  {' '}
                  myself from the ground up.
                </p>
              </figure>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.62", color: "#544D5A" }}>
                I cracked the code on how to navigate the matrix and quickly get to my higher self.
              </p>
              <div>
                <Link to="/living-proof" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "14px", letterSpacing: ".1em", textTransform: "uppercase", color: "#A96D0F", textDecoration: "none", padding: "8px 0", display: "inline-block" }}>
                  See the living proof →
                </Link>
              </div>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.62", color: "#544D5A" }}>
                Today, I work at the intersection of operational rigor and deep transformation. I help teams and communities align vision, strategy, structure, and energy so performance and wellbeing rise together.
              </p>
            </div>
          </div>
        </section>
        <section style={{ background: "#000", padding: "clamp(60px,7.5vw,96px) clamp(20px,2.5vw,32px)", position: "relative" }}>
          <div style={{ maxWidth: "1120px", margin: "0 auto", width: "100%", position: "relative" }}>
            <p style={{ margin: "0 0 32px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#FEE16A" }}>
              What I bring
            </p>
            <ul style={{ margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: "16px" }}>
              <li className="tilt" style={{ listStyle: "none", background: "#0C0A0D", border: "1px solid rgba(251,247,242,.14)", borderRadius: "14px", padding: "22px 22px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <svg className="bic" style={{ animationDelay: "-0.0s" }} viewBox="0 0 48 48" width="40" height="40" stroke="#FEE16A" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" fill="#FEE16A" aria-hidden="true">
                  <path d="M6 30h8l6-12 8 6 8-14 8 8" fill="none" />
                  <circle cx="44" cy="18" r="3" />
                </svg>
                <span style={{ fontSize: "16.5px", lineHeight: "1.55", color: "rgba(251,247,242,.88)" }}>
                  15+ years leading product and UX in complex organizations
                </span>
              </li>
              <li className="tilt" style={{ listStyle: "none", background: "#0C0A0D", border: "1px solid rgba(251,247,242,.14)", borderRadius: "14px", padding: "22px 22px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <svg className="bic" style={{ animationDelay: "-0.5s" }} viewBox="0 0 48 48" width="40" height="40" stroke="#FEE16A" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" fill="#FEE16A" aria-hidden="true">
                  <circle cx="24" cy="24" r="16" fill="none" />
                  <circle cx="24" cy="24" r="8" fill="none" />
                  <circle cx="24" cy="24" r="2" />
                  <path d="M42 6L26 22" fill="none" />
                </svg>
                <span style={{ fontSize: "16.5px", lineHeight: "1.55", color: "rgba(251,247,242,.88)" }}>
                  Deep expertise in systems design and organizational clarity — I can cut through noise like a laser beam
                </span>
              </li>
              <li className="tilt" style={{ listStyle: "none", background: "#0C0A0D", border: "1px solid rgba(251,247,242,.14)", borderRadius: "14px", padding: "22px 22px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <svg className="bic" style={{ animationDelay: "-1.0s" }} viewBox="0 0 48 48" width="40" height="40" stroke="#FEE16A" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" fill="#FEE16A" aria-hidden="true">
                  <path d="M4 36h40" fill="none" />
                  <path d="M14 36a10 10 0 0 1 20 0" fill="none" />
                  <path d="M24 20v-8M12 24l-5-5M36 24l5-5" fill="none" />
                </svg>
                <span style={{ fontSize: "16.5px", lineHeight: "1.55", color: "rgba(251,247,242,.88)" }}>
                  Lived experience navigating and rebuilding from burnout
                </span>
              </li>
              <li className="tilt" style={{ listStyle: "none", background: "#0C0A0D", border: "1px solid rgba(251,247,242,.14)", borderRadius: "14px", padding: "22px 22px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <svg className="bic" style={{ animationDelay: "-1.5s" }} viewBox="0 0 48 48" width="40" height="40" stroke="#FEE16A" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" fill="#FEE16A" aria-hidden="true">
                  <rect x="6" y="8" width="36" height="28" rx="4" fill="none" />
                  <circle cx="17" cy="19" r="4" fill="none" />
                  <path d="M6 32l12-8 8 6 8-6 8 6" fill="none" />
                </svg>
                <span style={{ fontSize: "16.5px", lineHeight: "1.55", color: "rgba(251,247,242,.88)" }}>
                  An unusual ability to simplify complex concepts into visuals that people can understand
                </span>
              </li>
              <li className="tilt" style={{ listStyle: "none", background: "#0C0A0D", border: "1px solid rgba(251,247,242,.14)", borderRadius: "14px", padding: "22px 22px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <svg className="bic" style={{ animationDelay: "-2.0s" }} viewBox="0 0 48 48" width="40" height="40" stroke="#FEE16A" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" fill="#FEE16A" aria-hidden="true">
                  <path d="M4 24q5-10 10 0t10 0 10 0 10 0" fill="none" />
                  <path d="M4 34q5-6 10 0t10 0 10 0 10 0M4 14q5-6 10 0t10 0 10 0 10 0" fill="none" opacity=".55" />
                </svg>
                <span style={{ fontSize: "16.5px", lineHeight: "1.55", color: "rgba(251,247,242,.88)" }}>
                  An unusual ability to sense and articulate group-level dynamics
                </span>
              </li>
              <li className="tilt" style={{ listStyle: "none", background: "#0C0A0D", border: "1px solid rgba(251,247,242,.14)", borderRadius: "14px", padding: "22px 22px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <svg className="bic" style={{ animationDelay: "-2.5s" }} viewBox="0 0 48 48" width="40" height="40" stroke="#FEE16A" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" fill="#FEE16A" aria-hidden="true">
                  <circle cx="12" cy="32" r="8" fill="none" />
                  <circle cx="36" cy="32" r="8" fill="none" />
                  <path d="M12 32l8-14h10l6 14M20 18l-3-6h-4M30 18l3-6" fill="none" />
                </svg>
                <span style={{ fontSize: "16.5px", lineHeight: "1.55", color: "rgba(251,247,242,.88)" }}>
                  A background in user-centered design and endurance sports coaching (MS Human Centered Design & Engineering, BS Movement Science, former triathlon and cycling coach)
                </span>
              </li>
              <li className="tilt" style={{ listStyle: "none", background: "#0C0A0D", border: "1px solid rgba(251,247,242,.14)", borderRadius: "14px", padding: "22px 22px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <svg className="bic" style={{ animationDelay: "-3.0s" }} viewBox="0 0 48 48" width="40" height="40" stroke="#FEE16A" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" fill="#FEE16A" aria-hidden="true">
                  <circle cx="24" cy="24" r="18" fill="none" />
                  <path d="M15 27q9 10 18 0" fill="none" />
                  <path d="M16 19h4M28 19h4" fill="none" />
                </svg>
                <span style={{ fontSize: "16.5px", lineHeight: "1.55", color: "rgba(251,247,242,.88)" }}>
                  A good sense of humor that adds levity to the team
                </span>
              </li>
              <li className="tilt" style={{ listStyle: "none", background: "#0C0A0D", border: "1px solid rgba(251,247,242,.14)", borderRadius: "14px", padding: "22px 22px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <svg className="bic" style={{ animationDelay: "-3.5s" }} viewBox="0 0 48 48" width="40" height="40" stroke="#FEE16A" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" fill="#FEE16A" aria-hidden="true">
                  <path d="M6 10h24v16H16l-6 6v-6H6z" fill="none" />
                  <path d="M24 30v4h10l6 6v-6h4V18H34" fill="none" />
                </svg>
                <span style={{ fontSize: "16.5px", lineHeight: "1.55", color: "rgba(251,247,242,.88)" }}>
                  A love for difficult conversations
                </span>
              </li>
              <li className="tilt" style={{ listStyle: "none", background: "#0C0A0D", border: "1px solid rgba(251,247,242,.14)", borderRadius: "14px", padding: "22px 22px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <svg className="bic" style={{ animationDelay: "-4.0s" }} viewBox="0 0 48 48" width="40" height="40" stroke="#FEE16A" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" fill="#FEE16A" aria-hidden="true">
                  <rect x="8" y="8" width="32" height="32" rx="6" fill="none" />
                  <path d="M16 24l6 6 12-12" fill="none" />
                </svg>
                <span style={{ fontSize: "16.5px", lineHeight: "1.55", color: "rgba(251,247,242,.88)" }}>
                  A pragmatic, get-stuff-done attitude
                </span>
              </li>
            </ul>
          </div>
        </section>
        <section style={{ background: "#fff", padding: "clamp(60px,7.5vw,96px) clamp(20px,2.5vw,32px)", position: "relative" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto", width: "100%", position: "relative" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px", margin: "0 0 -8px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", alignItems: "flex-start" }}>
                <span style={{ display: "inline-block", background: "#FFF6AD", border: "1.5px solid #131114", borderRadius: "99px", padding: "10px 16px 7px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "15px", whiteSpace: "nowrap" }}>
                  Roadmaps
                </span>
                <span style={{ display: "inline-block", background: "#fff", border: "1.5px solid #131114", borderRadius: "99px", padding: "10px 16px 7px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "15px", whiteSpace: "nowrap" }}>
                  Org charts
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", alignItems: "flex-end" }}>
                <span style={{ display: "inline-block", background: "#FFA9F8", border: "1.5px solid #131114", borderRadius: "99px", padding: "10px 16px 7px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "15px", whiteSpace: "nowrap" }}>
                  Shadow work
                </span>
                <span style={{ display: "inline-block", background: "#FFD0D3", border: "1.5px solid #131114", borderRadius: "99px", padding: "10px 16px 7px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "15px", whiteSpace: "nowrap" }}>
                  Coherence
                </span>
              </div>
            </div>
            <svg viewBox="0 0 900 200" width="100%" style={{ display: "block", overflow: "visible" }} role="img" aria-label="A bridge between roadmaps and org charts on one side and shadow work and coherence on the other">
              <path d="M60 170H840" stroke="#131114" strokeWidth="3" strokeLinecap="round" />
              <path className="arch" d="M150 170Q450 -10 750 170" fill="none" stroke="#D99A22" strokeWidth="5" strokeLinecap="round" />
              <path d="M210 170V137" stroke="#D99A22" strokeWidth="2.500" />
              <path d="M270 170V111" stroke="#D99A22" strokeWidth="2.500" />
              <path d="M330 170V93" stroke="#D99A22" strokeWidth="2.500" />
              <path d="M390 170V82" stroke="#D99A22" strokeWidth="2.500" />
              <path d="M450 170V78" stroke="#D99A22" strokeWidth="2.500" />
              <path d="M510 170V82" stroke="#D99A22" strokeWidth="2.500" />
              <path d="M570 170V93" stroke="#D99A22" strokeWidth="2.500" />
              <path d="M630 170V111" stroke="#D99A22" strokeWidth="2.500" />
              <path d="M690 170V137" stroke="#D99A22" strokeWidth="2.500" />
              <g className="walker">
                <animateMotion dur="7s" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear" path="M150 170Q450 -10 750 170" />
                <circle r="15" cy="-15" fill="#FFA9F8" stroke="#131114" strokeWidth="3" />
                <circle cx="-5" cy="-18" r="2.200" />
                <circle cx="5" cy="-18" r="2.200" />
                <path d="M-5 -11q5 5 10 0" fill="none" stroke="#131114" strokeWidth="2.200" strokeLinecap="round" />
              </g>
            </svg>
            <div style={{ maxWidth: "760px", margin: "40px auto 0", display: "flex", flexDirection: "column", gap: "20px" }}>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.62", color: "#131114" }}>
                I am as comfortable with roadmaps and org charts as I am with shadow work and coherence. Because the future won’t be built by choosing one or the other. It will be built by people who can bridge both. Empire of Light is my commitment to that bridge.
              </p>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.62", color: "#544D5A" }}>
                If you’re ready to evolve your system — and yourself — we’ll get along well.
              </p>
            </div>
          </div>
        </section>
        <section style={{ position: "relative", background: "#000", overflow: "hidden", padding: "clamp(72px,8.7vw,112px) 24px 0" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: "0", opacity: ".5", background: "radial-gradient(120% 100% at 50% 100%,#FFF6AD 0%,rgba(254,225,106,.55) 28%,rgba(0,0,0,0) 72%)" }} />
          <div style={{ position: "relative", maxWidth: "760px", margin: "0 auto", textAlign: "center" }}>
            <p style={{ margin: "0 0 24px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#FEE16A" }}>
              The big why
            </p>
            <h2 style={{ margin: "0 0 24px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(33px,3.59vw,46px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#FBF7F2", textWrap: "pretty" }}>
              The old ways of working are breaking down. That’s not a crisis. It’s an opportunity.
            </h2>
            <p style={{ margin: "0 auto 36px", maxWidth: "560px", fontSize: "19px", lineHeight: "1.62", color: "rgba(251,247,242,.85)" }}>
              To build organizations — and communities — that actually work for humans.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}>
              <a className="b" href="https://calendar.app.google/2jPMzZfFstQKM49p7" target="_blank" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "15px", lineHeight: "1.5", textDecoration: "none", textAlign: "center", padding: "17px 32px 14px", borderRadius: "8px", background: "#CC973F", color: "#1A120B", boxShadow: "0 0 40px rgba(254,225,106,.28)", border: "1px solid #CC973F" }} onClick={() => trackBooking('about_1')} rel="noreferrer">
                Book a conversation
              </a>
              <Link to="/thesis" className="b" target="_blank" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "15px", lineHeight: "1.5", textDecoration: "none", textAlign: "center", padding: "17px 32px 14px", borderRadius: "8px", color: "#FBF7F2", border: "1px solid rgba(251,247,242,.32)" }} rel="noreferrer">
                Check out the thesis
              </Link>
              <Link to="/living-proof" className="b" target="_blank" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "15px", lineHeight: "1.5", textDecoration: "none", textAlign: "center", padding: "17px 32px 14px", borderRadius: "8px", color: "#FBF7F2", border: "1px solid rgba(251,247,242,.32)" }} rel="noreferrer">
                See the living proof
              </Link>
            </div>
          </div>
          <div style={{ position: "relative", margin: "48px -24px 0" }}>
            <svg viewBox="0 0 1280 300" width="100%" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style={{ display: "block", height: "clamp(140px,15vw,210px)" }}>
              <path className="ray" style={{ animationDelay: "-0.00s" }} d="M544.1 294.5L165.6 287.3L543.8 298.0Z" fill="#FEE16A" />
              <path className="ray" style={{ animationDelay: "-0.37s" }} d="M545.6 286.1L377.1 278.8L544.2 291.5Z" fill="#FFF6AD" />
              <path className="ray" style={{ animationDelay: "-0.74s" }} d="M547.6 279.7L272.1 249.9L546.1 283.2Z" fill="#F6C64F" />
              <path className="ray" style={{ animationDelay: "-1.11s" }} d="M551.4 271.8L426.2 258.3L548.2 276.8Z" fill="#FEE16A" />
              <path className="ray" style={{ animationDelay: "-1.48s" }} d="M555.0 265.8L341.5 222.9L552.3 269.0Z" fill="#FFF6AD" />
              <path className="ray" style={{ animationDelay: "-1.85s" }} d="M560.7 258.6L462.6 241.8L556.0 263.1Z" fill="#F6C64F" />
              <path className="ray" style={{ animationDelay: "-2.22s" }} d="M565.8 253.3L264.4 147.0L562.1 256.1Z" fill="#FEE16A" />
              <path className="ray" style={{ animationDelay: "-2.59s" }} d="M573.4 247.1L447.2 203.5L567.2 251.0Z" fill="#FFF6AD" />
              <path className="ray" style={{ animationDelay: "-2.96s" }} d="M579.6 242.7L392.5 148.2L575.1 245.0Z" fill="#F6C64F" />
              <path className="ray" style={{ animationDelay: "-0.33s" }} d="M588.7 237.7L509.8 201.5L581.4 240.8Z" fill="#FEE16A" />
              <path className="ray" style={{ animationDelay: "-0.70s" }} d="M595.9 234.4L478.6 147.0L590.7 236.2Z" fill="#FFF6AD" />
              <path className="ray" style={{ animationDelay: "-1.07s" }} d="M606.2 230.9L557.6 198.9L597.9 233.1Z" fill="#F6C64F" />
              <path className="ray" style={{ animationDelay: "-1.44s" }} d="M614.1 228.9L497.8 61.5L608.3 229.9Z" fill="#FEE16A" />
              <path className="ray" style={{ animationDelay: "-1.81s" }} d="M625.0 227.0L573.1 128.6L616.2 228.1Z" fill="#FFF6AD" />
              <path className="ray" style={{ animationDelay: "-2.18s" }} d="M633.3 226.2L591.9 51.3L627.3 226.6Z" fill="#F6C64F" />
              <path className="ray" style={{ animationDelay: "-2.55s" }} d="M644.5 226.0L640.0 150.0L635.5 226.0Z" fill="#FEE16A" />
              <path className="ray" style={{ animationDelay: "-2.92s" }} d="M652.7 226.6L682.0 82.4L646.7 226.2Z" fill="#FFF6AD" />
              <path className="ray" style={{ animationDelay: "-0.29s" }} d="M663.8 228.1L692.6 165.3L655.0 227.0Z" fill="#F6C64F" />
              <path className="ray" style={{ animationDelay: "-0.66s" }} d="M671.7 229.9L782.2 61.5L665.9 228.9Z" fill="#FEE16A" />
              <path className="ray" style={{ animationDelay: "-1.03s" }} d="M682.1 233.1L744.9 171.3L673.8 230.9Z" fill="#FFF6AD" />
              <path className="ray" style={{ animationDelay: "-1.40s" }} d="M689.3 236.2L824.4 125.1L684.1 234.4Z" fill="#F6C64F" />
              <path className="ray" style={{ animationDelay: "-1.77s" }} d="M698.6 240.8L770.2 201.5L691.3 237.7Z" fill="#FEE16A" />
              <path className="ray" style={{ animationDelay: "-2.14s" }} d="M704.9 245.0L856.6 167.2L700.4 242.7Z" fill="#FFF6AD" />
              <path className="ray" style={{ animationDelay: "-2.51s" }} d="M712.8 251.0L791.5 224.2L706.6 247.1Z" fill="#F6C64F" />
              <path className="ray" style={{ animationDelay: "-2.88s" }} d="M717.9 256.1L1015.6 147.0L714.2 253.3Z" fill="#FEE16A" />
              <path className="ray" style={{ animationDelay: "-0.25s" }} d="M724.0 263.1L865.7 225.9L719.3 258.6Z" fill="#FFF6AD" />
              <path className="ray" style={{ animationDelay: "-0.62s" }} d="M727.7 269.0L981.2 211.9L725.0 265.8Z" fill="#F6C64F" />
              <path className="ray" style={{ animationDelay: "-0.99s" }} d="M731.8 276.8L853.8 258.3L728.6 271.8Z" fill="#FEE16A" />
              <path className="ray" style={{ animationDelay: "-1.36s" }} d="M733.9 283.2L961.9 256.1L732.4 279.7Z" fill="#FFF6AD" />
              <path className="ray" style={{ animationDelay: "-1.73s" }} d="M735.8 291.5L846.6 283.3L734.4 286.1Z" fill="#F6C64F" />
              <path className="ray" style={{ animationDelay: "-2.10s" }} d="M736.2 298.0L1114.4 287.3L735.9 294.5Z" fill="#FEE16A" />
              <path d="M560 300a80 80 0 0 1 160 0z" fill="#FFF6AD" />
              <path d="M546 300a94 94 0 0 1 188 0" fill="none" stroke="#FEE16A" strokeWidth="2" />
              <rect x="0" y="298" width="1280" height="2" fill="#FEE16A" />
            </svg>
          </div>
        </section>
      </div>
      <MarketingFooter />
    </div>
  )
}
