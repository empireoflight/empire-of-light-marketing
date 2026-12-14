import { Link } from 'react-router-dom'
import '../styles/dc-home.css'
import founderPhoto from '../assets/landing/founder-photo.jpg'
import homeStepReflect from '../assets/landing/home-step-reflect.webp'
import homeStepActions from '../assets/landing/home-step-actions.webp'
import teamVisionScreen from '../assets/landing/team-vision-screen.webp'
import { isSnowSeason } from '../seasonal'
import { MarketingHeader } from '../components/MarketingHeader'
import { MarketingFooter } from '../components/MarketingFooter'
import { Seo } from '../components/Seo'
import { trackBooking } from '../components/shared'

/* Ported from the Claude Design export. The markup and inline styles come straight from the design; the animations live in styles/dc-home.css. */
export default function HomePage() {
  const snowing = isSnowSeason()
  return (
    <div style={{ width: '100%', overflowX: 'hidden', background: '#FDFAF4' }}>
      <Seo path="/" />
      <MarketingHeader />
      <div className="dc-home" style={{ fontFamily: "'Work Sans',system-ui,sans-serif", fontSize: 16, color: "#131114", background: "#FDFAF4", width: "100%", overflow: "hidden", position: "relative" }}>
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <defs>
            <filter id="goo" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
              <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b" />
              <feColorMatrix in="b" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 22 -10" result="g" />
              <feComposite in="SourceGraphic" in2="g" operator="atop" />
            </filter>
          </defs>
        </svg>
        <section style={{ position: "relative", background: "#000", overflow: "hidden", padding: "clamp(72px,9.4vw,120px) 24px 0" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: "0", opacity: ".5", background: "radial-gradient(120% 100% at 50% 100%,#FFF6AD 0%,rgba(254,225,106,.55) 28%,rgba(0,0,0,0) 72%)" }} />
          {snowing && (
            <div aria-hidden="true" style={{ position: "absolute", inset: "0", overflow: "hidden", pointerEvents: "none" }}>
              <svg className="snow" viewBox="0 0 24 24" width="12" height="12" style={{ left: "5%", animationDuration: "11s", animationDelay: "-0.0s" }} aria-hidden="true">
                <path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="#CFE6FA" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg className="snow" viewBox="0 0 24 24" width="18" height="18" style={{ left: "42%", animationDuration: "13s", animationDelay: "-2.3s" }} aria-hidden="true">
                <path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="#CFE6FA" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg className="snow" viewBox="0 0 24 24" width="10" height="10" style={{ left: "79%", animationDuration: "15s", animationDelay: "-4.6s" }} aria-hidden="true">
                <path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="#CFE6FA" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg className="snow" viewBox="0 0 24 24" width="15" height="15" style={{ left: "18%", animationDuration: "17s", animationDelay: "-6.9s" }} aria-hidden="true">
                <path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="#CFE6FA" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg className="snow" viewBox="0 0 24 24" width="12" height="12" style={{ left: "55%", animationDuration: "19s", animationDelay: "-9.2s" }} aria-hidden="true">
                <path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="#CFE6FA" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg className="snow" viewBox="0 0 24 24" width="18" height="18" style={{ left: "92%", animationDuration: "11s", animationDelay: "-11.5s" }} aria-hidden="true">
                <path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="#CFE6FA" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg className="snow" viewBox="0 0 24 24" width="10" height="10" style={{ left: "31%", animationDuration: "13s", animationDelay: "-13.8s" }} aria-hidden="true">
                <path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="#CFE6FA" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg className="snow" viewBox="0 0 24 24" width="15" height="15" style={{ left: "68%", animationDuration: "15s", animationDelay: "-1.1s" }} aria-hidden="true">
                <path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="#CFE6FA" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg className="snow" viewBox="0 0 24 24" width="12" height="12" style={{ left: "7%", animationDuration: "17s", animationDelay: "-3.4s" }} aria-hidden="true">
                <path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="#CFE6FA" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg className="snow" viewBox="0 0 24 24" width="18" height="18" style={{ left: "44%", animationDuration: "19s", animationDelay: "-5.7s" }} aria-hidden="true">
                <path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="#CFE6FA" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg className="snow" viewBox="0 0 24 24" width="10" height="10" style={{ left: "81%", animationDuration: "11s", animationDelay: "-8.0s" }} aria-hidden="true">
                <path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="#CFE6FA" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg className="snow" viewBox="0 0 24 24" width="15" height="15" style={{ left: "20%", animationDuration: "13s", animationDelay: "-10.3s" }} aria-hidden="true">
                <path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="#CFE6FA" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg className="snow" viewBox="0 0 24 24" width="12" height="12" style={{ left: "57%", animationDuration: "15s", animationDelay: "-12.6s" }} aria-hidden="true">
                <path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="#CFE6FA" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg className="snow" viewBox="0 0 24 24" width="18" height="18" style={{ left: "94%", animationDuration: "17s", animationDelay: "-14.9s" }} aria-hidden="true">
                <path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="#CFE6FA" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg className="snow" viewBox="0 0 24 24" width="10" height="10" style={{ left: "33%", animationDuration: "19s", animationDelay: "-2.2s" }} aria-hidden="true">
                <path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="#CFE6FA" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg className="snow" viewBox="0 0 24 24" width="15" height="15" style={{ left: "70%", animationDuration: "11s", animationDelay: "-4.5s" }} aria-hidden="true">
                <path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9 4l3 3 3-3M9 20l3-3 3 3" fill="none" stroke="#CFE6FA" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          )}
          <div style={{ position: "relative", maxWidth: "960px", margin: "0 auto", textAlign: "center" }}>
            <svg className="mk" viewBox="0 0 240 150" width="112" height="70" style={{ display: "block", margin: "0 auto 32px", overflow: "visible" }} aria-hidden="true">
              <defs>
                <radialGradient id="mh" gradientUnits="userSpaceOnUse" cx="120" cy="138" r="125">
                  <stop offset="0" stopColor="#FFFBE6" />
                  <stop offset=".3" stopColor="#FEE16A" />
                  <stop offset="1" stopColor="#C98A2B" />
                </radialGradient>
              </defs>
              <g className="mg">
                <path d="M120.0 135.0L22.4 138.0L120.0 141.0ZM120.6 135.1L60.2 126.1L119.4 140.9ZM121.1 135.2L36.6 103.5L118.9 140.8ZM121.7 135.5L73.3 106.8L118.3 140.5ZM122.1 135.9L51.0 69.0L117.9 140.1ZM122.5 136.3L86.1 87.3L117.5 139.7ZM122.8 136.9L85.5 54.6L117.2 139.1ZM122.9 137.4L109.1 83.0L117.1 138.6ZM123.0 138.0L120.0 9.9L117.0 138.0ZM122.9 138.6L130.9 83.0L117.1 137.4ZM122.8 139.1L154.5 54.6L117.2 136.9ZM122.5 139.7L153.9 87.3L117.5 136.3ZM122.1 140.1L189.0 69.0L117.9 135.9ZM121.7 140.5L166.7 106.8L118.3 135.5ZM121.1 140.8L203.4 103.5L118.9 135.2ZM120.6 140.9L179.8 126.1L119.4 135.1ZM120.0 141.0L217.6 138.0L120.0 135.0Z" fill="url(#mh)" />
              </g>
              <path d="M4 146Q120 126 236 146Q120 132 4 146z" fill="url(#mh)" />
            </svg>
            <p style={{ margin: "0 0 28px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#FEE16A" }}>
              A heart-centered operating system
            </p>
            <h1 style={{ margin: "0 0 28px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(46px,5.00vw,64px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#FBF7F2", textWrap: "pretty" }}>
              Bring more
              {' '}
              <span style={{ background: "linear-gradient(90deg,#FFF6AD,#FFD0D3 55%,#FFA9F8)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                ambitious visions
              </span>
              {' '}
              to life faster, with more
              {' '}
              <span style={{ position: "relative", display: "inline-block" }}>
                unity.
                <svg viewBox="0 0 200 24" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", left: "-2%", bottom: "-.2em", width: "104%", height: ".32em", overflow: "visible" }}>
                  <path className="draw" d="M4 16C48 6 120 4 196 12" fill="none" stroke="#FEE16A" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p style={{ margin: "0 auto 40px", maxWidth: "640px", fontSize: "21px", lineHeight: "1.62", color: "rgba(251,247,242,.85)" }}>
              Empire of Light helps people and teams develop a shared vision, move toward it, navigate the friction that emerges, and evolve as they learn.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}>
              <a className="b" href="#how" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "15px", lineHeight: "1.5", textDecoration: "none", textAlign: "center", padding: "17px 32px 14px", borderRadius: "8px", background: "#CC973F", color: "#1A120B", boxShadow: "0 0 40px rgba(254,225,106,.28)", border: "1px solid #CC973F" }}>
                Explore the possibilities
              </a>
              <a className="b" href="https://calendar.app.google/2jPMzZfFstQKM49p7" target="_blank" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "15px", lineHeight: "1.5", textDecoration: "none", textAlign: "center", padding: "17px 32px 14px", borderRadius: "8px", color: "#FBF7F2", border: "1px solid rgba(251,247,242,.32)" }} onClick={() => trackBooking('home_1')} rel="noreferrer">
                Book a conversation
              </a>
            </div>
          </div>
          <div className="rise" style={{ position: "relative", margin: "28px -24px 0" }}>
            <svg viewBox="0 0 1280 300" width="100%" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style={{ display: "block", height: "clamp(150px,16vw,220px)" }}>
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
        <section style={{ background: "#FDFAF4", padding: "clamp(60px,7.5vw,96px) clamp(20px,2.5vw,32px)", position: "relative" }}>
          <div style={{ maxWidth: "1120px", margin: "0 auto", width: "100%", position: "relative" }}>
            <div style={{ maxWidth: "820px", margin: "0 auto", textAlign: "center" }}>
              <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
                The opportunity
              </p>
              <h2 style={{ margin: "0 0 24px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(34px,3.75vw,48px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#131114", textWrap: "pretty" }}>
                What if we could work together differently?
              </h2>
              <p style={{ margin: "0 auto 40px", maxWidth: "640px", fontSize: "20px", lineHeight: "1.62", color: "#131114" }}>
                We spend enormous amounts of time trying to achieve ambitious things together. But the way we work often gets in the way.
              </p>
            </div>
            <ul style={{ margin: "0 0 48px", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,230px),1fr))", gap: "20px" }}>
              <li className="card" style={{ listStyle: "none", transform: "rotate(-2deg)", background: "#FFF6AD", border: "1.5px solid #131114", borderRadius: "16px", padding: "24px 22px" }}>
                <p style={{ margin: "0 0 8px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "700", fontSize: "22px", lineHeight: "1.15" }}>
                  We plan
                </p>
                <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.5", color: "#3d3742" }}>
                  without really aligning.
                </p>
              </li>
              <li className="card" style={{ listStyle: "none", transform: "rotate(1.5deg)", background: "#fff", border: "1.5px solid #131114", borderRadius: "16px", padding: "24px 22px" }}>
                <p style={{ margin: "0 0 8px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "700", fontSize: "22px", lineHeight: "1.15" }}>
                  We act
                </p>
                <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.5", color: "#3d3742" }}>
                  without understanding what we’re learning.
                </p>
              </li>
              <li className="card" style={{ listStyle: "none", transform: "rotate(-1deg)", background: "#FFD0D3", border: "1.5px solid #131114", borderRadius: "16px", padding: "24px 22px" }}>
                <p style={{ margin: "0 0 8px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "700", fontSize: "22px", lineHeight: "1.15" }}>
                  We avoid friction
                </p>
                <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.5", color: "#3d3742" }}>
                  until it becomes a problem.
                </p>
              </li>
              <li className="card" style={{ listStyle: "none", transform: "rotate(2deg)", background: "#FCD9F0", border: "1.5px solid #131114", borderRadius: "16px", padding: "24px 22px" }}>
                <p style={{ margin: "0 0 8px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "700", fontSize: "22px", lineHeight: "1.15" }}>
                  We measure results
                </p>
                <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.5", color: "#3d3742" }}>
                  without examining the conditions that created them.
                </p>
              </li>
            </ul>
            <p style={{ margin: "0 auto", maxWidth: "860px", textAlign: "center", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(24px,2.6vw,34px)", lineHeight: "1.35" }}>
              What if, instead, we could tap into the intelligence already within us and create something
              {' '}
              <span style={{ background: "linear-gradient(90deg,#FFF6AD 0%,#FFD0D3 50%,#FFA9F8 100%)", padding: ".12em .28em 0", borderRadius: ".25em", WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }}>
                none of us could have imagined alone?
              </span>
            </p>
          </div>
        </section>
        <section style={{ background: "#fff", padding: "clamp(60px,7.5vw,96px) clamp(20px,2.5vw,32px)", position: "relative" }}>
          <div style={{ maxWidth: "1120px", margin: "0 auto", width: "100%", position: "relative" }}>
            <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
              Why this is different
            </p>
            <h2 style={{ margin: "0 0 48px", maxWidth: "900px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(31px,3.44vw,44px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#131114", textWrap: "pretty" }}>
              Focus on what we can influence. Let the rest emerge.
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: "56px", alignItems: "center" }}>
              <div>
                <p style={{ margin: "0 0 20px", fontSize: "18px", lineHeight: "1.62", color: "#544D5A" }}>
                  When you’re creating something genuinely new, the outcome isn’t fully within your control. Empire of Light focuses instead on what you can influence: your vision, your actions, and the collective intelligence of the group.
                </p>
                <p style={{ margin: "0 0 16px", fontWeight: "600", fontSize: "18px", lineHeight: "1.62", color: "#131114" }}>
                  That’s the answer to everything above: a simple cycle you repeat together.
                </p>
                <ul style={{ margin: "4px 0 24px", padding: "0", display: "flex", flexWrap: "wrap", gap: "12px 10px", justifyContent: "flex-start" }}>
                  <li style={{ listStyle: "none", transform: "rotate(-3deg)" }}>
                    <span className="stk" style={{ display: "inline-block", animationDelay: "-0.00s", background: "#000", color: "#FFF6AD", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "17px", lineHeight: "1", padding: "11px 13px 7px", borderRadius: "10px" }}>
                      Reimagine.
                    </span>
                  </li>
                  <li style={{ listStyle: "none", transform: "rotate(2deg)" }}>
                    <span className="stk" style={{ display: "inline-block", animationDelay: "-0.43s", background: "#000", color: "#fff", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "17px", lineHeight: "1", padding: "11px 13px 7px", borderRadius: "10px" }}>
                      Do.
                    </span>
                  </li>
                  <li style={{ listStyle: "none", transform: "rotate(-1.5deg)" }}>
                    <span className="stk" style={{ display: "inline-block", animationDelay: "-0.86s", background: "#000", color: "#FFA9F8", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "17px", lineHeight: "1", padding: "11px 13px 7px", borderRadius: "10px" }}>
                      Unlearn.
                    </span>
                  </li>
                  <li style={{ listStyle: "none", transform: "rotate(3deg)" }}>
                    <span className="stk" style={{ display: "inline-block", animationDelay: "-1.29s", background: "#000", color: "#FFF6AD", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "17px", lineHeight: "1", padding: "11px 13px 7px", borderRadius: "10px" }}>
                      Evolve.
                    </span>
                  </li>
                  <li style={{ listStyle: "none", transform: "rotate(-2deg)" }}>
                    <span className="stk" style={{ display: "inline-block", animationDelay: "-1.72s", background: "#000", color: "#fff", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "17px", lineHeight: "1", padding: "11px 13px 7px", borderRadius: "10px" }}>
                      Repeat.
                    </span>
                  </li>
                </ul>
              </div>
              <div style={{ background: "linear-gradient(90deg,#FFF6AD 0%,#FFD0D3 50%,#FFA9F8 100%)", borderRadius: "20px", padding: "clamp(28px,3.4vw,44px)", position: "relative", overflow: "hidden" }}>
                <svg className="bob" viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="#131114" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", margin: "0 0 20px" }} aria-hidden="true">
                  <circle cx="32" cy="32" r="26" fill="#fff" />
                  <path d="M32 12l6 20-6 20-6-20z" fill="#FF3131" />
                  <circle cx="32" cy="32" r="3" fill="#131114" />
                </svg>
                <p style={{ margin: "0 0 14px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(28px,3vw,40px)", lineHeight: "1.15" }}>
                  Results are feedback, not the compass.
                </p>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3d3742" }}>
                  Results aren’t ignored. They feed back into the system, helping you understand what to change and where to go next.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="how" style={{ background: "#FDFAF4", padding: "clamp(60px,7.5vw,96px) clamp(20px,2.5vw,32px)", position: "relative" }}>
          <div style={{ maxWidth: "1120px", margin: "0 auto", width: "100%", position: "relative" }}>
            <div style={{ maxWidth: "760px", margin: "0 0 48px" }}>
              <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
                How it works
              </p>
              <h2 style={{ margin: "0 0 16px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(31px,3.44vw,44px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#131114", textWrap: "pretty" }}>
                What it looks like in practice
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.62", color: "#544D5A" }}>
                Each step starts with individual reflection, then becomes something the group can act on together.
              </p>
            </div>
            <ol style={{ margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))", gap: "24px" }}>
              <li style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "14px" }}>
                <div className="card" style={{ transform: "rotate(-1.5deg)", border: "1px solid #D8D2DC", borderRadius: "16px", overflow: "hidden", background: "#fff", boxShadow: "0 6px 18px rgba(19,17,20,.06)" }}>
                  <img src={homeStepReflect} alt="Reflection questions in the app" style={{ display: "block", width: "100%", height: "220px", objectFit: "cover", objectPosition: "top" }} />
                </div>
                <p style={{ margin: "8px 0 0", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "13px", letterSpacing: ".14em", color: "#A96D0F" }}>
                  01
                </p>
                <h3 style={{ margin: "0", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "23px", lineHeight: "1.2" }}>
                  Reflect individually
                </h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.62", color: "#544D5A" }}>
                  Everyone answers the vision questions on their own first, so the loudest voice in the room isn’t automatically the vision.
                </p>
              </li>
              <li style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "14px" }}>
                <div className="card" style={{ transform: "rotate(1.2deg)", border: "1px solid #D8D2DC", borderRadius: "16px", overflow: "hidden", background: "#fff", boxShadow: "0 6px 18px rgba(19,17,20,.06)" }}>
                  <div style={{ height: "220px", display: "flex", alignItems: "center", background: "#FDFAF4" }}>
                    <svg viewBox="0 0 400 300" width="100%" style={{ display: "block", background: "#FDFAF4" }} role="img" aria-label="Overlapping circles showing where a team is aligned and where it is not">
                      <g stroke="#131114" strokeWidth="3.500">
                        <circle className="v1" cx="160" cy="125" r="80" fill="#FFF6AD" fillOpacity=".85" />
                        <circle className="v2" cx="240" cy="125" r="80" fill="#FFA9F8" fillOpacity=".7" />
                        <circle className="v3" cx="200" cy="190" r="80" fill="#FFD0D3" fillOpacity=".7" />
                      </g>
                      <path d="M200 162c-12-9-16-15-14-21 3-7 11-7 14-1 3-6 11-6 14 1 2 6-2 12-14 21z" fill="#FF3131" stroke="#131114" strokeWidth="2.500" />
                      <text x="200" y="292" textAnchor="middle" fontFamily="Josefin Sans, sans-serif" fontWeight="700" fontSize="17" letterSpacing="1" fill="#131114">
                        WHERE WE ALREADY AGREE
                      </text>
                    </svg>
                  </div>
                </div>
                <p style={{ margin: "8px 0 0", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "13px", letterSpacing: ".14em", color: "#A96D0F" }}>
                  02
                </p>
                <h3 style={{ margin: "0", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "23px", lineHeight: "1.2" }}>
                  Discover alignment and disconnect
                </h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.62", color: "#544D5A" }}>
                  The app synthesizes everyone’s answers and flags where you’re already aligned, and where you quietly aren’t.
                </p>
              </li>
              <li style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "14px" }}>
                <div className="card" style={{ transform: "rotate(-1deg)", border: "1px solid #D8D2DC", borderRadius: "16px", overflow: "hidden", background: "#fff", boxShadow: "0 6px 18px rgba(19,17,20,.06)" }}>
                  <img src={teamVisionScreen} alt="A shared vision in the app" style={{ display: "block", width: "100%", height: "220px", objectFit: "cover", objectPosition: "top" }} />
                </div>
                <p style={{ margin: "8px 0 0", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "13px", letterSpacing: ".14em", color: "#A96D0F" }}>
                  03
                </p>
                <h3 style={{ margin: "0", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "23px", lineHeight: "1.2" }}>
                  Co-create a shared vision
                </h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.62", color: "#544D5A" }}>
                  Together, turn the disconnect into a bigger view of the problem, and a vision more ambitious than anyone could reach alone.
                </p>
              </li>
              <li style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "14px" }}>
                <div className="card" style={{ transform: "rotate(1.5deg)", border: "1px solid #D8D2DC", borderRadius: "16px", overflow: "hidden", background: "#fff", boxShadow: "0 6px 18px rgba(19,17,20,.06)" }}>
                  <img src={homeStepActions} alt="Owners and actions in the app" style={{ display: "block", width: "100%", height: "220px", objectFit: "cover", objectPosition: "top" }} />
                </div>
                <p style={{ margin: "8px 0 0", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "13px", letterSpacing: ".14em", color: "#A96D0F" }}>
                  04
                </p>
                <h3 style={{ margin: "0", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "23px", lineHeight: "1.2" }}>
                  Act, learn and evolve
                </h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.62", color: "#544D5A" }}>
                  Small experiments with clear owners move the vision forward, and what you learn feeds the next cycle.
                </p>
              </li>
            </ol>
          </div>
        </section>
        <section id="paths" style={{ background: "#FDFAF4", padding: "clamp(60px,7.5vw,96px) clamp(20px,2.5vw,32px)", position: "relative" }}>
          <div style={{ maxWidth: "1120px", margin: "0 auto", width: "100%", position: "relative" }}>
            <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
              Choose your path
            </p>
            <h2 style={{ margin: "0 0 40px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(31px,3.44vw,44px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#131114", textWrap: "pretty" }}>
              Unlock the future of your dreams
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: "24px" }}>
              <Link to="/teams" className="pc" style={{ background: "#fff", border: "1px solid #D8D2DC", borderRadius: "16px", boxShadow: "0 1px 2px rgba(19,17,20,.06)", padding: "clamp(24px,3.1vw,40px)", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "flex-start", textDecoration: "none", color: "#131114" }}>
                <div aria-hidden="true" style={{ alignSelf: "center", position: "relative", width: "min(100%,230px)", height: "250px", boxSizing: "border-box", border: "3px solid #131114", borderRadius: "115px 115px 0 0", overflow: "hidden", background: "linear-gradient(90deg,#FFF6AD 0%,#FFD0D3 50%,#FFA9F8 100%)", perspective: "900px", margin: "0 0 28px" }}>
                  <div className="rays" />
                  <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", display: "flex", justifyContent: "flex-end" }}>
                    <svg className="cute sync" viewBox="0 30 640 590" width="86%" style={{ display: "block", marginRight: "-12%" }} aria-hidden="true">
                      <g className="arm" style={{ transformOrigin: "235px 320px", animationDelay: "-0.00s" }}>
                        <g>
                          <path d="M235 320C150 330 120 400 70 380C30 362 30 300 70 296" fill="none" stroke="#000" strokeWidth="50" strokeLinecap="round" />
                          <path className="skin" style={{ animationDelay: "-0.0s" }} d="M235 320C150 330 120 400 70 380C30 362 30 300 70 296" fill="none" stroke="#FFF6AD" strokeWidth="39" strokeLinecap="round" />
                        </g>
                      </g>
                      <g className="arm" style={{ transformOrigin: "405px 320px", animationDelay: "-0.37s" }}>
                        <g transform="translate(640 0) scale(-1 1)">
                          <path d="M235 320C150 330 120 400 70 380C30 362 30 300 70 296" fill="none" stroke="#000" strokeWidth="50" strokeLinecap="round" />
                          <path className="skin" style={{ animationDelay: "-0.6s" }} d="M235 320C150 330 120 400 70 380C30 362 30 300 70 296" fill="none" stroke="#FF8FC8" strokeWidth="39" strokeLinecap="round" />
                        </g>
                      </g>
                      <g className="arm" style={{ transformOrigin: "255px 350px", animationDelay: "-0.74s" }}>
                        <g>
                          <path d="M255 350C200 400 190 480 120 480C70 478 60 430 95 415" fill="none" stroke="#000" strokeWidth="50" strokeLinecap="round" />
                          <path className="skin" style={{ animationDelay: "-1.2s" }} d="M255 350C200 400 190 480 120 480C70 478 60 430 95 415" fill="none" stroke="#8FD3FF" strokeWidth="39" strokeLinecap="round" />
                        </g>
                      </g>
                      <g className="arm" style={{ transformOrigin: "385px 350px", animationDelay: "-1.11s" }}>
                        <g transform="translate(640 0) scale(-1 1)">
                          <path d="M255 350C200 400 190 480 120 480C70 478 60 430 95 415" fill="none" stroke="#000" strokeWidth="50" strokeLinecap="round" />
                          <path className="skin" style={{ animationDelay: "-1.8s" }} d="M255 350C200 400 190 480 120 480C70 478 60 430 95 415" fill="none" stroke="#FFB56B" strokeWidth="39" strokeLinecap="round" />
                        </g>
                      </g>
                      <g className="arm" style={{ transformOrigin: "285px 365px", animationDelay: "-0.18s" }}>
                        <g>
                          <path d="M285 365C270 430 250 520 190 535C150 545 130 515 155 495" fill="none" stroke="#000" strokeWidth="50" strokeLinecap="round" />
                          <path className="skin" style={{ animationDelay: "-2.4s" }} d="M285 365C270 430 250 520 190 535C150 545 130 515 155 495" fill="none" stroke="#B9F08A" strokeWidth="39" strokeLinecap="round" />
                        </g>
                      </g>
                      <g className="arm" style={{ transformOrigin: "355px 365px", animationDelay: "-0.55s" }}>
                        <g transform="translate(640 0) scale(-1 1)">
                          <path d="M285 365C270 430 250 520 190 535C150 545 130 515 155 495" fill="none" stroke="#000" strokeWidth="50" strokeLinecap="round" />
                          <path className="skin" style={{ animationDelay: "-3.0s" }} d="M285 365C270 430 250 520 190 535C150 545 130 515 155 495" fill="none" stroke="#C9A7FF" strokeWidth="39" strokeLinecap="round" />
                        </g>
                      </g>
                      <g className="arm" style={{ transformOrigin: "308px 370px", animationDelay: "-0.92s" }}>
                        <g>
                          <path d="M308 370C305 450 310 520 270 560C250 578 225 570 228 548" fill="none" stroke="#000" strokeWidth="50" strokeLinecap="round" />
                          <path className="skin" style={{ animationDelay: "-3.6s" }} d="M308 370C305 450 310 520 270 560C250 578 225 570 228 548" fill="none" stroke="#FF9E8A" strokeWidth="39" strokeLinecap="round" />
                        </g>
                      </g>
                      <g className="arm" style={{ transformOrigin: "332px 370px", animationDelay: "-1.29s" }}>
                        <g transform="translate(640 0) scale(-1 1)">
                          <path d="M308 370C305 450 310 520 270 560C250 578 225 570 228 548" fill="none" stroke="#000" strokeWidth="50" strokeLinecap="round" />
                          <path className="skin" style={{ animationDelay: "-4.2s" }} d="M308 370C305 450 310 520 270 560C250 578 225 570 228 548" fill="none" stroke="#FFE16A" strokeWidth="39" strokeLinecap="round" />
                        </g>
                      </g>
                      <path d="M320 55C440 55 490 150 462 240C452 290 446 345 420 372H220C194 345 188 290 178 240C150 150 200 55 320 55Z" fill="#FFA9F8" stroke="#000" strokeWidth="6" />
                      <circle cx="268" cy="240" r="34" fill="#fff" stroke="#000" strokeWidth="6" />
                      <circle cx="372" cy="240" r="34" fill="#fff" stroke="#000" strokeWidth="6" />
                      <g className="eyes">
                        <circle cx="272" cy="244" r="15" />
                        <circle cx="376" cy="244" r="15" />
                        <circle cx="278" cy="238" r="5" fill="#fff" />
                        <circle cx="382" cy="238" r="5" fill="#fff" />
                      </g>
                      <ellipse cx="222" cy="292" rx="20" ry="12" fill="#FF6EBE" />
                      <ellipse cx="418" cy="292" rx="20" ry="12" fill="#FF6EBE" />
                      <path className="hap" d="M290 300q30 34 60 0" fill="none" stroke="#000" strokeWidth="7" strokeLinecap="round" />
                      <path className="wor" d="M282 312q10-16 20 0t20 0t20 0t18 0" fill="none" stroke="#000" strokeWidth="7" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div className="leaf" style={{ position: "absolute", inset: "0", background: "#FFA9F8", borderRight: "3px solid #131114", transformOrigin: "0 50%" }}>
                    <svg viewBox="0 0 230 250" width="100%" height="100%" preserveAspectRatio="none" style={{ display: "block" }}>
                      <g fill="none" stroke="#131114" strokeWidth="3">
                        <path d="M34 128V104a81 72 0 0 1 162 0v24z" fill="#fff" />
                        <rect x="34" y="150" width="162" height="80" rx="8" />
                      </g>
                      <circle cx="205" cy="145" r="9" fill="#FFE16A" stroke="#131114" strokeWidth="3" />
                    </svg>
                  </div>
                </div>
                <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
                  For teams and groups
                </p>
                <h3 style={{ margin: "0 0 16px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(26px,2.50vw,32px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#131114", textWrap: "pretty" }}>
                  Team Program
                </h3>
                <p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.62", color: "#544D5A" }}>
                  What if we ran teams from a place of unconditional love and focused on shifting the hive mind of the team so they can move faster, together, towards a common goal? For corporate teams, co-housing and community-building projects, and interdisciplinary groups.
                </p>
                <span style={{ marginTop: "auto", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "14px", letterSpacing: ".1em", textTransform: "uppercase", color: "#A96D0F" }}>
                  Explore the Team Program →
                </span>
              </Link>
              <Link to="/new-earth-incubator" className="pc" style={{ background: "#fff", border: "1px solid #D8D2DC", borderRadius: "16px", boxShadow: "0 1px 2px rgba(19,17,20,.06)", padding: "clamp(24px,3.1vw,40px)", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "flex-start", textDecoration: "none", color: "#131114" }}>
                <div aria-hidden="true" style={{ alignSelf: "center", position: "relative", width: "min(100%,230px)", height: "250px", boxSizing: "border-box", border: "3px solid #131114", borderRadius: "115px 115px 0 0", overflow: "hidden", background: "linear-gradient(90deg,#FFF6AD 0%,#FFD0D3 50%,#FFA9F8 100%)", perspective: "900px", margin: "0 0 28px" }}>
                  <div className="rays" />
                  <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", display: "flex", justifyContent: "flex-end" }}>
                    <div className="jig" style={{ width: "46%", margin: "0 9% 8px 0" }}>
                      <svg viewBox="0 0 260 300" width="100%" aria-hidden="true" style={{ display: "block" }}>
                        <g stroke="#000" strokeWidth="6" strokeLinejoin="round">
                          <g transform="rotate(12 180 100)">
                            <rect x="164" y="6" width="26" height="130" fill="#FF6EBE" />
                          </g>
                          <path d="M50 130c-10-40 24-58 44-44 8-38 66-42 78-4 34-10 52 18 40 48z" fill="#FFFCF4" />
                          <circle cx="112" cy="52" r="24" fill="#EB1E50" />
                          <path d="M114 30c4-18 16-26 30-26" fill="none" strokeLinecap="round" />
                          <path d="M44 130H216L192 292H68Z" fill="#FFF6AD" />
                          <path d="M106 220q24 24 48 0" fill="none" strokeLinecap="round" />
                        </g>
                        <circle cx="104" cy="190" r="7" />
                        <circle cx="156" cy="190" r="7" />
                      </svg>
                    </div>
                  </div>
                  <div className="leaf" style={{ position: "absolute", inset: "0", background: "#FFF6AD", borderRight: "3px solid #131114", transformOrigin: "0 50%" }}>
                    <svg viewBox="0 0 230 250" width="100%" height="100%" preserveAspectRatio="none" style={{ display: "block" }}>
                      <g fill="none" stroke="#131114" strokeWidth="3">
                        <path d="M34 128V104a81 72 0 0 1 162 0v24z" fill="#fff" />
                        <rect x="34" y="150" width="162" height="80" rx="8" />
                      </g>
                      <circle cx="205" cy="145" r="9" fill="#FFE16A" stroke="#131114" strokeWidth="3" />
                    </svg>
                  </div>
                </div>
                <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
                  For individuals
                </p>
                <h3 style={{ margin: "0 0 16px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(26px,2.50vw,32px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#131114", textWrap: "pretty" }}>
                  <span className="goo" style={{ display: "inline-block", fontWeight: "700", textTransform: "uppercase", fontSize: ".86em", lineHeight: "1.5" }}>
                    <span className="lab">
                      <span style={{ color: "#FFF6AD" }}>
                        Now What?
                      </span>
                    </span>
                  </span>
                  <span style={{ display: "block", paddingTop: "14px" }}>
                    New Earth Incubator
                  </span>
                </h3>
                <p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.62", color: "#544D5A" }}>
                  What if we stopped trying to make the existing world work for us and started creating a better one? A six-week online incubator for people who are ready to reimagine how they want to live, work, and care for one another, and start building it together.
                </p>
                <span style={{ marginTop: "auto", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "14px", letterSpacing: ".1em", textTransform: "uppercase", color: "#A96D0F" }}>
                  Explore the New Earth Incubator →
                </span>
              </Link>
            </div>
          </div>
        </section>
        <section style={{ background: "#fff", padding: "clamp(60px,7.5vw,96px) clamp(20px,2.5vw,32px)", position: "relative" }}>
          <div style={{ maxWidth: "1120px", margin: "0 auto", width: "100%", position: "relative" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: "56px", alignItems: "center", margin: "0 0 56px" }}>
              <div>
                <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
                  The deeper philosophy
                </p>
                <h2 style={{ margin: "0 0 24px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(31px,3.44vw,44px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#131114", textWrap: "pretty" }}>
                  A heart model for collective transformation
                </h2>
                <p style={{ margin: "0 0 20px", fontSize: "18px", lineHeight: "1.62", color: "#544D5A" }}>
                  This cycle came out of my own personal transformation. It turns out to work just as well for teams and groups, which is why there are two ways in.
                </p>
                <p style={{ margin: "0 0 24px", fontSize: "18px", lineHeight: "1.62", color: "#544D5A" }}>
                  Underneath it is a bigger idea: that we can build on collective intelligence and unconditional love instead of repeating old patterns.
                </p>
                <Link to="/thesis" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "14px", letterSpacing: ".1em", textTransform: "uppercase", color: "#A96D0F", textDecoration: "none", padding: "8px 0", display: "inline-block" }}>
                  Explore the full thesis →
                </Link>
              </div>
              <svg viewBox="0 0 750 549" width="100%" style={{ display: "block", borderRadius: "16px" }} role="img" aria-label="A heart model for collective transformation: Reimagine, Do, Unlearn, Evolve, in a continuous loop">
                <defs>
                  <linearGradient id="hg">
                    <stop offset="0" stopColor="#FFF6AD" />
                    <stop offset=".5" stopColor="#FFD0D3" />
                    <stop offset="1" stopColor="#F3ABF5" />
                  </linearGradient>
                </defs>
                <rect width="750" height="549" fill="url(#hg)" />
                <text x="375" y="60" textAnchor="middle" fontFamily="Josefin Sans, sans-serif" fontWeight="700" fontSize="23" letterSpacing=".4" fill="#000">
                  A HEART MODEL FOR COLLECTIVE TRANSFORMATION
                </text>
                <g transform="translate(75 55)">
                  <path d="M300 150C270 80 190 50 130 95C70 140 80 230 130 290L300 450L470 290C520 230 530 140 470 95C410 50 330 80 300 150Z" fill="#EBEB85" stroke="#000" strokeWidth="6" strokeLinejoin="round" />
                  <g>
                    <animateMotion dur="11s" repeatCount="indefinite" path="M300 150C330 80 410 50 470 95C530 140 520 230 470 290L300 450L130 290C80 230 70 140 130 95C190 50 270 80 300 150Z" />
                    <circle r="17" fill="#FFF6AD" stroke="#000" strokeWidth="3.500" />
                    <circle cx="-5" cy="-3" r="2.500" />
                    <circle cx="5" cy="-3" r="2.500" />
                    <path d="M-6 4q6 6 12 0" fill="none" stroke="#000" strokeWidth="2.500" strokeLinecap="round">
                      <animate attributeName="d" dur="11s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.32;.42;.6;.72;1" keySplines=".4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1" values="M-6 4q6 6 12 0;M-6 4q6 6 12 0;M-6 7q6 -6 12 0;M-6 7q6 -6 12 0;M-6 4q6 6 12 0;M-6 4q6 6 12 0" />
                    </path>
                  </g>
                  <path transform="translate(140 88) rotate(-28)" d="M16 0L-9 -13V13z" fill="#000" />
                  <path transform="translate(497 122) rotate(58)" d="M16 0L-9 -13V13z" fill="#000" />
                  <path transform="translate(400 356) rotate(136)" d="M16 0L-9 -13V13z" fill="#000" />
                  <path transform="translate(200 356) rotate(-136)" d="M16 0L-9 -13V13z" fill="#000" />
                  <rect x="205.0" y="124" width="190" height="52" rx="10" fill="#fff" />
                  <text x="300" y="160" textAnchor="middle" fontFamily="Josefin Sans, sans-serif" fontWeight="700" fontSize="28" fill="#000">
                    REIMAGINE
                  </text>
                  <rect x="466.0" y="206" width="84" height="52" rx="10" fill="#fff" />
                  <text x="508" y="242" textAnchor="middle" fontFamily="Josefin Sans, sans-serif" fontWeight="700" fontSize="28" fill="#000">
                    DO
                  </text>
                  <rect x="215.0" y="412" width="170" height="52" rx="10" fill="#fff" />
                  <text x="300" y="448" textAnchor="middle" fontFamily="Josefin Sans, sans-serif" fontWeight="700" fontSize="28" fill="#000">
                    UNLEARN
                  </text>
                  <rect x="17.0" y="206" width="150" height="52" rx="10" fill="#fff" />
                  <text x="92" y="242" textAnchor="middle" fontFamily="Josefin Sans, sans-serif" fontWeight="700" fontSize="28" fill="#000">
                    EVOLVE
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </section>
        <section style={{ background: "#fff", padding: "0 clamp(20px,2.5vw,32px) clamp(60px,7.5vw,96px)", position: "relative" }}>
          <div style={{ maxWidth: "1120px", margin: "0 auto", width: "100%", position: "relative" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: "24px" }}>
              <div style={{ background: "#FDFAF4", border: "1px solid #D8D2DC", borderRadius: "16px", boxShadow: "0 1px 2px rgba(19,17,20,.06)", padding: "clamp(24px,3.1vw,40px)", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                <div style={{ margin: "0 0 24px" }}>
                  <svg style={{ display: "block", margin: "0 0 14px" }} viewBox="0 -16 120 102" width="64" aria-hidden="true">
                    <defs>
                      <clipPath id="tz4">
                        <rect x="0" y="-40" width="120" height="118" />
                      </clipPath>
                    </defs>
                    <g clipPath="url(#tz4)">
                      <line x1="85.0" y1="52.0" x2="99.6" y2="52.0" stroke="#D99A22" strokeWidth="3" strokeLinecap="round" />
                      <line x1="81.7" y1="64.5" x2="94.3" y2="71.8" stroke="#D99A22" strokeWidth="3" strokeLinecap="round" />
                      <line x1="72.5" y1="73.7" x2="79.8" y2="86.3" stroke="#D99A22" strokeWidth="3" strokeLinecap="round" />
                      <line x1="60.0" y1="77.0" x2="60.0" y2="91.6" stroke="#D99A22" strokeWidth="3" strokeLinecap="round" />
                      <line x1="47.5" y1="73.7" x2="40.2" y2="86.3" stroke="#D99A22" strokeWidth="3" strokeLinecap="round" />
                      <line x1="38.3" y1="64.5" x2="25.7" y2="71.8" stroke="#D99A22" strokeWidth="3" strokeLinecap="round" />
                      <line x1="35.0" y1="52.0" x2="20.4" y2="52.0" stroke="#D99A22" strokeWidth="3" strokeLinecap="round" />
                      <line x1="38.3" y1="39.5" x2="25.7" y2="32.2" stroke="#D99A22" strokeWidth="3" strokeLinecap="round" />
                      <line x1="47.5" y1="30.3" x2="40.2" y2="17.7" stroke="#D99A22" strokeWidth="3" strokeLinecap="round" />
                      <line x1="60.0" y1="27.0" x2="60.0" y2="12.4" stroke="#D99A22" strokeWidth="3" strokeLinecap="round" />
                      <line x1="72.5" y1="30.3" x2="79.8" y2="17.7" stroke="#D99A22" strokeWidth="3" strokeLinecap="round" />
                      <line x1="81.7" y1="39.5" x2="94.3" y2="32.2" stroke="#D99A22" strokeWidth="3" strokeLinecap="round" />
                      <circle cx="60" cy="52.0" r="20" fill="#FFE16A" stroke="#D99A22" strokeWidth="3" />
                    </g>
                    <line x1="8" y1="78" x2="112" y2="78" stroke="#D99A22" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </div>
                <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
                  The thesis
                </p>
                <h3 style={{ margin: "0 0 16px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(26px,2.19vw,28px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#131114", textWrap: "pretty" }}>
                  We need new ways of operating
                </h3>
                <p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.62", color: "#544D5A" }}>
                  People are tired, and no one is going to save us. Here’s the working theory behind Empire of Light: why we can’t keep repeating old patterns, and what it could look like to build on collective intelligence and unconditional love instead.
                </p>
                <div style={{ marginTop: "auto" }}>
                  <Link to="/thesis" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "14px", letterSpacing: ".1em", textTransform: "uppercase", color: "#131114", textDecoration: "none", padding: "8px 0", display: "inline-block" }}>
                    Read the full thesis →
                  </Link>
                </div>
              </div>
              <div style={{ background: "#FDFAF4", border: "1px solid #D8D2DC", borderRadius: "16px", boxShadow: "0 1px 2px rgba(19,17,20,.06)", padding: "clamp(24px,3.1vw,40px)", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                <div style={{ position: "relative", background: "#fff", border: "1px solid #D8D2DC", boxShadow: "0 8px 20px rgba(19,17,20,.1)", padding: "10px 10px 0", width: "140px", transform: "rotate(-4deg)", margin: "10px 0 28px 4px" }}>
                  <span aria-hidden="true" style={{ position: "absolute", left: "50%", top: "-12px", width: "64px", height: "22px", marginLeft: "-32px", background: "rgba(255,246,173,.92)", border: "1px solid #E8D98A", transform: "rotate(3deg)" }} />
                  <img src={founderPhoto} alt="Kelly, founder of Empire of Light" style={{ display: "block", width: "100%", height: "auto" }} />
                  <p style={{ margin: "0", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "14px", textAlign: "center", padding: "9px 0 8px" }}>
                    Kelly, founder
                  </p>
                </div>
                <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
                  Living proof
                </p>
                <h3 style={{ margin: "0 0 26px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(26px,2.19vw,28px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#131114", textWrap: "pretty" }}>
                  It started when my life
                  {' '}
                  <span className="tum" style={{ transform: "rotate(7deg) translateY(.08em)" }}>
                    fell
                  </span>
                  {' '}
                  <span className="tum" style={{ transform: "rotate(-12deg) translateY(.3em)", color: "#A96D0F" }}>
                    apart
                  </span>
                </h3>
                <p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.62", color: "#544D5A" }}>
                  Burnout, divorce, a layoff all at once, and the rebuilding that followed. I noticed a pattern in how I was transforming my life, and I’ve since watched that same pattern help teams move together differently. This is where I keep the proof, and it keeps growing.
                </p>
                <div style={{ marginTop: "auto" }}>
                  <Link to="/living-proof" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "14px", letterSpacing: ".1em", textTransform: "uppercase", color: "#131114", textDecoration: "none", padding: "8px 0", display: "inline-block" }}>
                    See the living proof →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="start" style={{ position: "relative", background: "#000", overflow: "hidden", padding: "clamp(72px,8.7vw,112px) 24px 0" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: "0", opacity: ".5", background: "radial-gradient(120% 100% at 50% 100%,#FFF6AD 0%,rgba(254,225,106,.55) 28%,rgba(0,0,0,0) 72%)" }} />
          <div style={{ position: "relative", maxWidth: "760px", margin: "0 auto", textAlign: "center" }}>
            <h2 style={{ margin: "0 0 24px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(37px,4.06vw,52px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#FBF7F2", textWrap: "pretty" }}>
              Find your starting point
            </h2>
            <p style={{ margin: "0 auto 36px", maxWidth: "560px", fontSize: "19px", lineHeight: "1.62", color: "rgba(251,247,242,.85)" }}>
              Book a conversation, and we’ll help you work out where to begin.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}>
              <a className="b" href="https://calendar.app.google/2jPMzZfFstQKM49p7" target="_blank" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "15px", lineHeight: "1.5", textDecoration: "none", textAlign: "center", padding: "17px 32px 14px", borderRadius: "8px", background: "#CC973F", color: "#1A120B", boxShadow: "0 0 40px rgba(254,225,106,.28)", border: "1px solid #CC973F" }} onClick={() => trackBooking('home_2')} rel="noreferrer">
                Book a conversation
              </a>
            </div>
          </div>
          <div style={{ position: "relative", margin: "40px -24px 0" }}>
            <svg viewBox="0 0 1280 420" width="100%" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style={{ display: "block", height: "clamp(150px,17vw,230px)" }}>
              <defs>
                <radialGradient id="gde24" gradientUnits="userSpaceOnUse" cx="640" cy="400" r="640">
                  <stop offset="0" stopColor="#FFF6C8" />
                  <stop offset=".35" stopColor="#F3BE62" />
                  <stop offset="1" stopColor="#B86A14" stopOpacity=".25" />
                </radialGradient>
                <radialGradient id="gle24" gradientUnits="userSpaceOnUse" cx="640" cy="400" r="385">
                  <stop offset="0" stopColor="#FFE9A0" stopOpacity=".95" />
                  <stop offset=".3" stopColor="#E9A640" stopOpacity=".4" />
                  <stop offset="1" stopColor="#E9A640" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="1280" height="400" fill="url(#gle24)" />
              <g className="grow">
                <path d="M640.0 393.0L20.0 400.0L640.0 407.0ZM640.8 393.0L375.3 370.2L639.2 407.0ZM641.6 393.2L254.8 312.1L638.4 406.8ZM642.3 393.4L437.1 329.0L637.7 406.6ZM643.0 393.7L179.1 178.1L637.0 406.3ZM643.7 394.1L454.4 283.4L636.3 405.9ZM644.4 394.5L386.0 197.4L635.6 405.5ZM644.9 395.1L514.6 274.6L635.1 404.9ZM645.5 395.6L375.3 68.1L634.5 404.4ZM645.9 396.3L542.2 244.4L634.1 403.7ZM646.3 397.0L520.1 151.0L633.7 403.0ZM646.6 397.7L589.3 255.0L633.4 402.3ZM646.8 398.4L556.3 33.2L633.2 401.6ZM647.0 399.2L621.3 233.8L633.0 400.8ZM647.0 400.0L640.0 11.5L633.0 400.0ZM647.0 400.8L658.7 233.8L633.0 399.2ZM646.8 401.6L723.7 33.2L633.2 398.4ZM646.6 402.3L690.7 255.0L633.4 397.7ZM646.3 403.0L759.9 151.0L633.7 397.0ZM645.9 403.7L737.8 244.4L634.1 396.3ZM645.5 404.4L904.7 68.1L634.5 395.6ZM644.9 404.9L765.4 274.6L635.1 395.1ZM644.4 405.5L894.0 197.4L635.6 394.5ZM643.7 405.9L825.6 283.4L636.3 394.1ZM643.0 406.3L1100.9 178.1L637.0 393.7ZM642.3 406.6L842.9 329.0L637.7 393.4ZM641.6 406.8L1025.2 312.1L638.4 393.2ZM640.8 407.0L904.7 370.2L639.2 393.0ZM640.0 407.0L1260.0 400.0L640.0 393.0Z" fill="url(#gde24)" />
              </g>
              <rect x="0" y="398" width="1280" height="4" fill="#FFE9A0" />
            </svg>
          </div>
        </section>
      </div>
      <MarketingFooter />
    </div>
  )
}
