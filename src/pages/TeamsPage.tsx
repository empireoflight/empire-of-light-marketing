import { Link } from 'react-router-dom'
import '../styles/dc-teams.css'
import { useState } from 'react'
import teamStep1 from '../assets/landing/team-step-1-connect.webp'
import teamStep2 from '../assets/landing/team-step-2-reflect.webp'
import teamStep3 from '../assets/landing/team-step-3-vision.webp'
import teamStep4 from '../assets/landing/team-step-4-actions.webp'
import teamVisionScreen from '../assets/landing/team-vision-screen.webp'
import teamFriction from '../assets/landing/team-friction.webp'
import teamVibeCheck from '../assets/landing/team-vibe-check.webp'
import { InquiryForm } from '../components/InquiryForm'
import { MarketingHeader } from '../components/MarketingHeader'
import { MarketingFooter } from '../components/MarketingFooter'
import { Seo } from '../components/Seo'
import { trackBooking } from '../components/shared'

/* Ported from the Claude Design export. The markup and inline styles come straight from the design; the animations live in styles/dc-teams.css. */
export default function TeamsPage() {
  const [synced, setSynced] = useState(false)
  const octoClass = synced ? 'octo sync' : 'octo wild'
  const octoBtn = synced ? 'Let them go rogue' : 'Get its arms in sync'
  const toggle = () => setSynced((v) => !v)
  return (
    <div style={{ width: '100%', overflowX: 'hidden', background: '#FDFAF4' }}>
      <Seo path="/teams" />
      <MarketingHeader />
      <div className="dc-teams" style={{ fontFamily: "'Work Sans',system-ui,sans-serif", fontSize: 16, color: "#131114", background: "#FDFAF4", width: "100%", overflow: "hidden", position: "relative" }}>
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <defs>
            <filter id="goo" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
              <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b" />
              <feColorMatrix in="b" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 22 -10" result="g" />
              <feComposite in="SourceGraphic" in2="g" operator="atop" />
            </filter>
          </defs>
        </svg>
        <section style={{ position: "relative", overflow: "hidden", background: "linear-gradient(90deg,#FFF6AD 0%,#FFD0D3 50%,#FFA9F8 100%)", borderBottom: "1px solid rgba(19,17,20,.1)" }}>
          <div className="rays" style={{ top: "55%", left: "72%", opacity: ".7" }} />
          <div style={{ maxWidth: "1120px", margin: "0 auto", width: "100%", position: "relative", boxSizing: "border-box", padding: "clamp(56px,7vw,96px) clamp(20px,2.5vw,32px)", display: "flex", flexWrap: "wrap", gap: "40px 56px", alignItems: "center" }}>
            <div style={{ flex: "1.2 1 min(100%,440px)", minWidth: "0" }}>
              <p style={{ margin: "0 0 24px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#7A4C00" }}>
                The Team Program
              </p>
              <h1 style={{ margin: "0 0 24px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(46px,5.00vw,64px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#131114", textWrap: "pretty" }}>
                A different way of running a team
              </h1>
              <p style={{ margin: "0 0 36px", maxWidth: "560px", fontSize: "20px", lineHeight: "1.62", color: "#131114" }}>
                Empire of Light helps teams develop a shared vision, move towards it, navigate the friction that emerges, and evolve as they learn. Unlock the collective intelligence already on your team.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
                <a className="b" href="#inquire" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "15px", lineHeight: "1.5", textDecoration: "none", textAlign: "center", padding: "17px 32px 14px", borderRadius: "8px", background: "#131114", color: "#FBF7F2", border: "1px solid #131114" }}>
                  Send an inquiry
                </a>
                <a className="b" href="https://calendar.app.google/2jPMzZfFstQKM49p7" target="_blank" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "15px", lineHeight: "1.5", textDecoration: "none", textAlign: "center", padding: "17px 32px 14px", borderRadius: "8px", color: "#131114", border: "1px solid #131114", background: "rgba(255,255,255,.5)" }} onClick={() => trackBooking('teams_1')} rel="noreferrer">
                  Book a conversation
                </a>
              </div>
            </div>
            <div style={{ flex: "1 1 340px", minWidth: "0" }}>
              <svg viewBox="0 0 440 440" width="100%" style={{ display: "block", maxWidth: "440px", margin: "0 auto", overflow: "visible" }} role="img" aria-label="Eight team members connected around one shared heart">
                <g className="spinr" style={{ transformOrigin: "220px 220px" }}>
                  <circle cx="220" cy="220" r="160" fill="none" stroke="#131114" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" opacity=".5" />
                  <line className="flow" style={{ animationDelay: "-0.0s" }} x1="220.0" y1="60.0" x2="220" y2="220" stroke="#131114" strokeWidth="2.500" strokeDasharray="6 9" strokeLinecap="round" />
                  <line className="flow" style={{ animationDelay: "-0.3s" }} x1="333.1" y1="106.9" x2="220" y2="220" stroke="#131114" strokeWidth="2.500" strokeDasharray="6 9" strokeLinecap="round" />
                  <line className="flow" style={{ animationDelay: "-0.6s" }} x1="380.0" y1="220.0" x2="220" y2="220" stroke="#131114" strokeWidth="2.500" strokeDasharray="6 9" strokeLinecap="round" />
                  <line className="flow" style={{ animationDelay: "-0.9s" }} x1="333.1" y1="333.1" x2="220" y2="220" stroke="#131114" strokeWidth="2.500" strokeDasharray="6 9" strokeLinecap="round" />
                  <line className="flow" style={{ animationDelay: "-1.2s" }} x1="220.0" y1="380.0" x2="220" y2="220" stroke="#131114" strokeWidth="2.500" strokeDasharray="6 9" strokeLinecap="round" />
                  <line className="flow" style={{ animationDelay: "-1.5s" }} x1="106.9" y1="333.1" x2="220" y2="220" stroke="#131114" strokeWidth="2.500" strokeDasharray="6 9" strokeLinecap="round" />
                  <line className="flow" style={{ animationDelay: "-1.8s" }} x1="60.0" y1="220.0" x2="220" y2="220" stroke="#131114" strokeWidth="2.500" strokeDasharray="6 9" strokeLinecap="round" />
                  <line className="flow" style={{ animationDelay: "-2.1s" }} x1="106.9" y1="106.9" x2="220" y2="220" stroke="#131114" strokeWidth="2.500" strokeDasharray="6 9" strokeLinecap="round" />
                  <g className="node" style={{ animationDelay: "-0.00s", transformOrigin: "220.0px 60.0px" }}>
                    <circle cx="220.0" cy="60.0" r="26" fill="#FFF6AD" stroke="#131114" strokeWidth="3.500" />
                    <circle cx="213.0" cy="57.0" r="3" />
                    <circle cx="227.0" cy="57.0" r="3" />
                    <path d="M212.0 66.0q8 7 16 0" fill="none" stroke="#131114" strokeWidth="2.500" strokeLinecap="round" />
                  </g>
                  <g className="node" style={{ animationDelay: "-0.25s", transformOrigin: "333.1px 106.9px" }}>
                    <circle cx="333.1" cy="106.9" r="26" fill="#FFA9F8" stroke="#131114" strokeWidth="3.500" />
                    <circle cx="326.1" cy="103.9" r="3" />
                    <circle cx="340.1" cy="103.9" r="3" />
                    <path d="M325.1 112.9q8 7 16 0" fill="none" stroke="#131114" strokeWidth="2.500" strokeLinecap="round" />
                  </g>
                  <g className="node" style={{ animationDelay: "-0.50s", transformOrigin: "380.0px 220.0px" }}>
                    <circle cx="380.0" cy="220.0" r="26" fill="#FFFFFF" stroke="#131114" strokeWidth="3.500" />
                    <circle cx="373.0" cy="217.0" r="3" />
                    <circle cx="387.0" cy="217.0" r="3" />
                    <path d="M372.0 226.0q8 7 16 0" fill="none" stroke="#131114" strokeWidth="2.500" strokeLinecap="round" />
                  </g>
                  <g className="node" style={{ animationDelay: "-0.75s", transformOrigin: "333.1px 333.1px" }}>
                    <circle cx="333.1" cy="333.1" r="26" fill="#FFE16A" stroke="#131114" strokeWidth="3.500" />
                    <circle cx="326.1" cy="330.1" r="3" />
                    <circle cx="340.1" cy="330.1" r="3" />
                    <path d="M325.1 339.1q8 7 16 0" fill="none" stroke="#131114" strokeWidth="2.500" strokeLinecap="round" />
                  </g>
                  <g className="node" style={{ animationDelay: "-1.00s", transformOrigin: "220.0px 380.0px" }}>
                    <circle cx="220.0" cy="380.0" r="26" fill="#FFD0D3" stroke="#131114" strokeWidth="3.500" />
                    <circle cx="213.0" cy="377.0" r="3" />
                    <circle cx="227.0" cy="377.0" r="3" />
                    <path d="M212.0 386.0q8 7 16 0" fill="none" stroke="#131114" strokeWidth="2.500" strokeLinecap="round" />
                  </g>
                  <g className="node" style={{ animationDelay: "-1.25s", transformOrigin: "106.9px 333.1px" }}>
                    <circle cx="106.9" cy="333.1" r="26" fill="#FFA9F8" stroke="#131114" strokeWidth="3.500" />
                    <circle cx="99.9" cy="330.1" r="3" />
                    <circle cx="113.9" cy="330.1" r="3" />
                    <path d="M98.9 339.1q8 7 16 0" fill="none" stroke="#131114" strokeWidth="2.500" strokeLinecap="round" />
                  </g>
                  <g className="node" style={{ animationDelay: "-1.50s", transformOrigin: "60.0px 220.0px" }}>
                    <circle cx="60.0" cy="220.0" r="26" fill="#FFF6AD" stroke="#131114" strokeWidth="3.500" />
                    <circle cx="53.0" cy="217.0" r="3" />
                    <circle cx="67.0" cy="217.0" r="3" />
                    <path d="M52.0 226.0q8 7 16 0" fill="none" stroke="#131114" strokeWidth="2.500" strokeLinecap="round" />
                  </g>
                  <g className="node" style={{ animationDelay: "-1.75s", transformOrigin: "106.9px 106.9px" }}>
                    <circle cx="106.9" cy="106.9" r="26" fill="#FFFFFF" stroke="#131114" strokeWidth="3.500" />
                    <circle cx="99.9" cy="103.9" r="3" />
                    <circle cx="113.9" cy="103.9" r="3" />
                    <path d="M98.9 112.9q8 7 16 0" fill="none" stroke="#131114" strokeWidth="2.500" strokeLinecap="round" />
                  </g>
                </g>
                <g className="beat2" style={{ transformOrigin: "220px 220px" }}>
                  <path d="M220 262C176 232 160 210 168 188c8-22 36-24 52-4 16-20 44-18 52 4 8 22-8 44-52 74z" fill="#FF3131" stroke="#131114" strokeWidth="4" strokeLinejoin="round" />
                </g>
              </svg>
            </div>
          </div>
        </section>
        <section id="how" style={{ background: "#000", padding: "80px 24px", position: "relative" }}>
          <div style={{ maxWidth: "860px", margin: "0 auto", width: "100%", position: "relative" }}>
            <div style={{ textAlign: "center" }}>
              <p style={{ margin: "0 0 24px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#FEE16A" }}>
                Watch the overview
              </p>
            </div>
            <video
              controls
              preload="metadata"
              poster="/video/eol-explainer-poster.jpg"
              style={{ display: "block", width: "100%", borderRadius: "16px", boxShadow: "0 0 60px rgba(254,225,106,.22)" }}
            >
              <source src="/video/eol-explainer.mp4" type="video/mp4" />
            </video>
          </div>
        </section>
        <section style={{ background: "#FDFAF4", padding: "clamp(56px,6vw,80px) 24px clamp(56px,6vw,80px)", position: "relative" }}>
          <div style={{ maxWidth: "840px", margin: "0 auto", width: "100%", position: "relative" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
              <button className="ob" type="button" onClick={toggle} aria-label={octoBtn} style={{ background: "none", border: "0", padding: "0", cursor: "pointer", margin: "0 0 4px", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: "min(100%,300px)" }}>
                  <svg className={`cute ${octoClass}`} viewBox="0 30 640 590" width="100%" style={{ display: "block" }} aria-hidden="true">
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
                <span style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "13px", letterSpacing: ".12em", textTransform: "uppercase", color: "#1A120B", background: "#CC973F", borderRadius: "8px", padding: "15px 24px 12px", marginTop: "18px" }}>
                  {octoBtn}
                </span>
              </button>
              <p style={{ margin: "32px 0 24px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(22px,2.35vw,30px)", lineHeight: "1.35", letterSpacing: ".02em" }}>
                An octopus has nine brains: one in its head, and one in each arm. Imagine them not being in sync. Trying to camouflage against the reef, it ends up flashing through seven different colors at once, broadcasting exactly the confusion it’s trying to hide. This is how most teams operate.
              </p>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.62", color: "#544D5A" }}>
                Empire of Light is the rhythm — and the app — that helps a team tap into its collective intelligence, get its arms working from the same signal, and move together toward something they actually want to create.
              </p>
            </div>
          </div>
        </section>
        <section style={{ background: "#fff", padding: "clamp(40px,5vw,64px) clamp(20px,2.5vw,32px)", position: "relative" }}>
          <div style={{ maxWidth: "1120px", margin: "0 auto", width: "100%", position: "relative" }}>
            <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
              <defs>
                <filter id="goored" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
                  <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b" />
                  <feColorMatrix in="b" type="matrix" values="0 0 0 0 1  0 0 0 0 .192  0 0 0 0 .192  0 0 0 22 -10" result="g" />
                  <feComposite in="SourceGraphic" in2="g" operator="atop" />
                </filter>
              </defs>
            </svg>
            <div style={{ background: "linear-gradient(90deg,#FFF6AD 0%,#FFD0D3 50%,#FFA9F8 100%)", borderRadius: "20px", padding: "clamp(32px,4.4vw,56px) clamp(20px,3.8vw,48px)", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px", textAlign: "center" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
                <h2 className="goo red" style={{ margin: "0", maxWidth: "820px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", textTransform: "uppercase", fontSize: "40px", lineHeight: "1.2", textWrap: "balance" }}>
                  <span className="lab">
                    <b>
                      What if your Team planning could be delightful, fun, and really really efficient?
                    </b>
                  </span>
                </h2>
              </div>
              <p className="goo red bob" style={{ margin: "0", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "clamp(22px,2.7vw,34px)", lineHeight: "1.52" }}>
                <span className="lab">
                  It can be!
                </span>
              </p>
              <p style={{ margin: "0", maxWidth: "640px", fontSize: "18px", lineHeight: "1.62", color: "#131114" }}>
                Great for annual planning, team kicking off a new strategy, initiative, or direction, and brand-new teams in formation.
              </p>
              <ol style={{ margin: "8px 0", padding: "0", width: "100%", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,210px),1fr))", gap: "20px" }}>
                <li className="card" style={{ listStyle: "none", transform: "rotate(-1.5deg)", border: "3px solid #fff", borderRadius: "16px", overflow: "hidden" }}>
                  <img src={teamStep1} alt="Step 1: Connect with each other. App screens show a team bio card and a one-minute Shake it off exercise." style={{ display: "block", width: "100%", height: "auto" }} />
                </li>
                <li className="card" style={{ listStyle: "none", transform: "rotate(1deg)", border: "3px solid #fff", borderRadius: "16px", overflow: "hidden" }}>
                  <img src={teamStep2} alt="Step 2: Individually reflect. App screens show a guided moment to arrive and the vision questions." style={{ display: "block", width: "100%", height: "auto" }} />
                </li>
                <li className="card" style={{ listStyle: "none", transform: "rotate(-1deg)", border: "3px solid #fff", borderRadius: "16px", overflow: "hidden" }}>
                  <img src={teamStep3} alt="Step 3: Co-create a tangible vision. App screens show where the team is aligned and a shared north star." style={{ display: "block", width: "100%", height: "auto" }} />
                </li>
                <li className="card" style={{ listStyle: "none", transform: "rotate(1.5deg)", border: "3px solid #fff", borderRadius: "16px", overflow: "hidden" }}>
                  <img src={teamStep4} alt="Step 4: Turn that vision into a clear list of owners and actions. The app screen shows a list of tasks and experiments." style={{ display: "block", width: "100%", height: "auto" }} />
                </li>
              </ol>
              <a className="b" href="#inquire" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "15px", lineHeight: "1.5", textDecoration: "none", textAlign: "center", padding: "17px 32px 14px", borderRadius: "8px", background: "#CC973F", color: "#1A120B", boxShadow: "0 0 40px rgba(0,0,0,0)", border: "1px solid #CC973F" }}>
                Send an inquiry
              </a>
            </div>
          </div>
        </section>
        <section style={{ background: "#fff", padding: "clamp(60px,7.5vw,96px) clamp(20px,2.5vw,32px)", position: "relative" }}>
          <div style={{ maxWidth: "1120px", margin: "0 auto", width: "100%", position: "relative" }}>
            <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
              Why this is different
            </p>
            <h2 style={{ margin: "0 0 48px", maxWidth: "900px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(31px,3.44vw,44px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#131114", textWrap: "pretty" }}>
              What if we made a project management system rooted in unconditional love?
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: "56px", alignItems: "center" }}>
              <div>
                <p style={{ margin: "0 0 20px", fontSize: "18px", lineHeight: "1.62", color: "#544D5A" }}>
                  Most teams run on fear. Get the results or else. Ship this thing. This is so limiting when it comes to creating value for customers and creating a good environment for your team. Empire of Light focuses on making the whole team organism better. Results aren’t ignored. They feed back into the system, helping the team understand what to change and where to go next.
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
                <p style={{ margin: "0 0 20px", fontSize: "18px", lineHeight: "1.62", color: "#544D5A" }}>
                  Most tools ask a team to report on how it’s doing, after the fact. This gives the team a shared vision, a way to move on it, a way to work through the friction that shows up, and a way to keep evolving together. A rhythm the team owns, rather than something handed down from above.
                </p>
                <Link to="/thesis" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "14px", letterSpacing: ".1em", textTransform: "uppercase", color: "#131114", textDecoration: "none", padding: "8px 0", display: "inline-block" }}>
                  Read the full thesis →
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
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,270px),1fr))", gap: "20px", marginTop: "64px" }}>
              <div className="card" style={{ transform: "rotate(-1.2deg)", background: "#fff", border: "1px solid #D8D2DC", borderRadius: "12px", padding: "28px" }}>
                <svg className="bob" style={{ display: "block", margin: "0 0 14px", animationDelay: "-0.0s" }} viewBox="0 0 100 100" width="56" height="56" stroke="#131114" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M50 84C20 62 10 46 18 30c8-14 26-10 32 4 6-14 24-18 32-4 8 16-2 32-32 54z" fill="#FFA9F8" />
                  <path d="M40 56q10 9 20 0" fill="none" />
                </svg>
                <h3 style={{ margin: "0 0 12px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "21px", lineHeight: "1.25" }}>
                  Heart-centered
                </h3>
                <p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.62", color: "#544D5A" }}>
                  We start from the assumption that everyone is doing their best with what they have. Nothing here is scored, ranked, or kept as a performance record, so people can be honest without it being held against them.
                </p>
              </div>
              <div className="card" style={{ transform: "rotate(1deg)", background: "#fff", border: "1px solid #D8D2DC", borderRadius: "12px", padding: "28px" }}>
                <svg className="bob" style={{ display: "block", margin: "0 0 14px", animationDelay: "-0.8s" }} viewBox="0 0 100 100" width="56" height="56" stroke="#131114" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 50q44-58 88 0q-44 58-88 0z" fill="#fff" />
                  <circle cx="50" cy="50" r="18" fill="#FFF6AD" />
                  <circle cx="50" cy="50" r="6" fill="#000" />
                </svg>
                <h3 style={{ margin: "0 0 12px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "21px", lineHeight: "1.25" }}>
                  Transparent by design
                </h3>
                <p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.62", color: "#544D5A" }}>
                  Every question tells you who will see your answer before you type it. Nothing is collected quietly, and nothing gets reported behind the team’s back.
                </p>
              </div>
              <div className="card" style={{ transform: "rotate(-0.8deg)", background: "#fff", border: "1px solid #D8D2DC", borderRadius: "12px", padding: "28px" }}>
                <svg className="bob" style={{ display: "block", margin: "0 0 14px", animationDelay: "-1.6s" }} viewBox="0 0 100 100" width="56" height="56" stroke="#131114" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="12" y="20" width="76" height="66" rx="10" fill="#fff" />
                  <path d="M12 40h76M32 10v18M68 10v18" fill="none" />
                  <path d="M34 62l12 12 22-24" fill="none" />
                </svg>
                <h3 style={{ margin: "0 0 12px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "21px", lineHeight: "1.25" }}>
                  Inside the work, not beside it
                </h3>
                <p style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.62", color: "#544D5A" }}>
                  A typical engagement survey runs twice a year and ends up as a slide. This runs weekly, built around the vision your team is already working toward, so whatever surfaces gets used that same week.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section style={{ background: "#FDFAF4", padding: "clamp(60px,7.5vw,96px) clamp(20px,2.5vw,32px)", position: "relative" }}>
          <div style={{ maxWidth: "1120px", margin: "0 auto", width: "100%", position: "relative" }}>
            <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
              Who it’s for
            </p>
            <h2 style={{ margin: "0 0 28px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(31px,3.44vw,44px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#131114", textWrap: "pretty" }}>
              Built for teams creating something new
            </h2>
            <ul style={{ margin: "0", padding: "0", display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <li className="pill" style={{ listStyle: "none", background: "#fff", border: "1.5px solid #131114", borderRadius: "99px", padding: "12px 20px", fontWeight: "500", fontSize: "16px", transform: "rotate(-2deg)" }}>
                AI transformation initiatives
              </li>
              <li className="pill" style={{ listStyle: "none", background: "#FFF6AD", border: "1.5px solid #131114", borderRadius: "99px", padding: "12px 20px", fontWeight: "500", fontSize: "16px", transform: "rotate(1.5deg)" }}>
                Company pivots and leadership changes
              </li>
              <li className="pill" style={{ listStyle: "none", background: "#FFD0D3", border: "1.5px solid #131114", borderRadius: "99px", padding: "12px 20px", fontWeight: "500", fontSize: "16px", transform: "rotate(-1deg)" }}>
                Product and GTM teams
              </li>
              <li className="pill" style={{ listStyle: "none", background: "#fff", border: "1.5px solid #131114", borderRadius: "99px", padding: "12px 20px", fontWeight: "500", fontSize: "16px", transform: "rotate(2deg)" }}>
                Cross-functional innovation teams
              </li>
              <li className="pill" style={{ listStyle: "none", background: "#FCD9F0", border: "1.5px solid #131114", borderRadius: "99px", padding: "12px 20px", fontWeight: "500", fontSize: "16px", transform: "rotate(-1.5deg)" }}>
                Think tanks and research collaborations
              </li>
              <li className="pill" style={{ listStyle: "none", background: "#fff", border: "1.5px solid #131114", borderRadius: "99px", padding: "12px 20px", fontWeight: "500", fontSize: "16px", transform: "rotate(-2deg)" }}>
                Incubators and interdisciplinary design teams
              </li>
              <li className="pill" style={{ listStyle: "none", background: "#FFF6AD", border: "1.5px solid #131114", borderRadius: "99px", padding: "12px 20px", fontWeight: "500", fontSize: "16px", transform: "rotate(1.5deg)" }}>
                Community-building projects
              </li>
              <li className="pill" style={{ listStyle: "none", background: "#FFD0D3", border: "1.5px solid #131114", borderRadius: "99px", padding: "12px 20px", fontWeight: "500", fontSize: "16px", transform: "rotate(-1deg)" }}>
                Regenerative business ecosystems
              </li>
            </ul>
          </div>
        </section>
        <section style={{ background: "#fff", padding: "clamp(60px,7.5vw,96px) clamp(20px,2.5vw,32px)", position: "relative" }}>
          <div style={{ maxWidth: "1120px", margin: "0 auto", width: "100%", position: "relative" }}>
            <div style={{ maxWidth: "720px", margin: "0 0 40px" }}>
              <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
                Results to expect
              </p>
              <h2 style={{ margin: "0 0 12px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(30px,3.28vw,42px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#131114", textWrap: "pretty" }}>
                What changes when teams move differently
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.62", color: "#544D5A" }}>
                Get your team aligned around a shared vision, moving on what matters, and better equipped to adapt as the work unfolds.
              </p>
            </div>
            <table className="ba" style={{ width: "100%", border: "1px solid #D8D2DC", borderRadius: "12px" }}>
              <thead>
                <tr>
                  <th scope="col" style={{ width: "50%", background: "#EDE9EF", color: "#544D5A", padding: "16px 24px", fontSize: "12px", fontWeight: "600", letterSpacing: ".12em", textTransform: "uppercase", textAlign: "left", fontFamily: "'Josefin Sans',sans-serif" }}>
                    Before
                  </th>
                  <th scope="col" style={{ width: "50%", background: "#FFF6E8", color: "#A96D0F", padding: "16px 24px", fontSize: "12px", fontWeight: "600", letterSpacing: ".12em", textTransform: "uppercase", textAlign: "left", fontFamily: "'Josefin Sans',sans-serif" }}>
                    After
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ borderTop: "1px solid #D8D2DC", background: "#fff", color: "#544D5A", padding: "18px clamp(12px,1.9vw,24px)", fontSize: "16px", lineHeight: "1.5" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", alignItems: "center" }}>
                      <svg viewBox="0 0 100 100" width="38" height="38" style={{ flex: "none", display: "block" }} aria-hidden="true">
                        <g stroke="#000" strokeWidth="5" strokeLinecap="round">
                          <circle cx="50" cy="50" r="45" fill="#E4E0E7" />
                          <path d="M34 68q16-14 32 0" fill="none" />
                        </g>
                        <circle cx="35" cy="42" r="5.5" />
                        <circle cx="65" cy="42" r="5.5" />
                      </svg>
                      <span style={{ flex: "1 1 130px" }}>
                        Team members didn’t contribute to the vision, so people pull in different directions and aren’t as engaged.
                      </span>
                    </div>
                  </td>
                  <td style={{ borderTop: "1px solid #D8D2DC", borderLeft: "1px solid #D8D2DC", background: "#fff", color: "#131114", padding: "18px clamp(12px,1.9vw,24px)", fontSize: "16px", lineHeight: "1.5" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", alignItems: "center" }}>
                      <svg viewBox="0 0 100 100" width="38" height="38" style={{ flex: "none", display: "block" }} aria-hidden="true">
                        <g stroke="#000" strokeWidth="5" strokeLinecap="round">
                          <circle cx="50" cy="50" r="45" fill="#FFE16A" />
                          <path d="M30 58q20 20 40 0" fill="none" />
                        </g>
                        <circle cx="35" cy="42" r="5.5" />
                        <circle cx="65" cy="42" r="5.5" />
                      </svg>
                      <span style={{ flex: "1 1 130px" }}>
                        Team members are bought into one vision, so decisions get made faster and actually stick.
                      </span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ borderTop: "1px solid #D8D2DC", background: "#fff", color: "#544D5A", padding: "18px clamp(12px,1.9vw,24px)", fontSize: "16px", lineHeight: "1.5" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", alignItems: "center" }}>
                      <svg viewBox="0 0 100 100" width="38" height="38" style={{ flex: "none", display: "block" }} aria-hidden="true">
                        <g stroke="#000" strokeWidth="5" strokeLinecap="round">
                          <circle cx="50" cy="50" r="45" fill="#E4E0E7" />
                          <path d="M34 68q16-14 32 0" fill="none" />
                        </g>
                        <circle cx="35" cy="42" r="5.5" />
                        <circle cx="65" cy="42" r="5.5" />
                      </svg>
                      <span style={{ flex: "1 1 130px" }}>
                        Team members are hesitant to take action; there’s a lot of planning and not enough doing.
                      </span>
                    </div>
                  </td>
                  <td style={{ borderTop: "1px solid #D8D2DC", borderLeft: "1px solid #D8D2DC", background: "#fff", color: "#131114", padding: "18px clamp(12px,1.9vw,24px)", fontSize: "16px", lineHeight: "1.5" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", alignItems: "center" }}>
                      <svg viewBox="0 0 100 100" width="38" height="38" style={{ flex: "none", display: "block" }} aria-hidden="true">
                        <g stroke="#000" strokeWidth="5" strokeLinecap="round">
                          <circle cx="50" cy="50" r="45" fill="#FFE16A" />
                          <path d="M30 58q20 20 40 0" fill="none" />
                        </g>
                        <circle cx="35" cy="42" r="5.5" />
                        <circle cx="65" cy="42" r="5.5" />
                      </svg>
                      <span style={{ flex: "1 1 130px" }}>
                        Small experiments ship every week, building momentum instead of stalling in planning.
                      </span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ borderTop: "1px solid #D8D2DC", background: "#fff", color: "#544D5A", padding: "18px clamp(12px,1.9vw,24px)", fontSize: "16px", lineHeight: "1.5" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", alignItems: "center" }}>
                      <svg viewBox="0 0 100 100" width="38" height="38" style={{ flex: "none", display: "block" }} aria-hidden="true">
                        <g stroke="#000" strokeWidth="5" strokeLinecap="round">
                          <circle cx="50" cy="50" r="45" fill="#E4E0E7" />
                          <path d="M34 68q16-14 32 0" fill="none" />
                        </g>
                        <circle cx="35" cy="42" r="5.5" />
                        <circle cx="65" cy="42" r="5.5" />
                      </svg>
                      <span style={{ flex: "1 1 130px" }}>
                        Work is kept hidden or in silos.
                      </span>
                    </div>
                  </td>
                  <td style={{ borderTop: "1px solid #D8D2DC", borderLeft: "1px solid #D8D2DC", background: "#fff", color: "#131114", padding: "18px clamp(12px,1.9vw,24px)", fontSize: "16px", lineHeight: "1.5" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", alignItems: "center" }}>
                      <svg viewBox="0 0 100 100" width="38" height="38" style={{ flex: "none", display: "block" }} aria-hidden="true">
                        <g stroke="#000" strokeWidth="5" strokeLinecap="round">
                          <circle cx="50" cy="50" r="45" fill="#FFE16A" />
                          <path d="M30 58q20 20 40 0" fill="none" />
                        </g>
                        <circle cx="35" cy="42" r="5.5" />
                        <circle cx="65" cy="42" r="5.5" />
                      </svg>
                      <span style={{ flex: "1 1 130px" }}>
                        Work is visible across the team, so nothing gets duplicated, blocked, or dropped.
                      </span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ borderTop: "1px solid #D8D2DC", background: "#fff", color: "#544D5A", padding: "18px clamp(12px,1.9vw,24px)", fontSize: "16px", lineHeight: "1.5" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", alignItems: "center" }}>
                      <svg viewBox="0 0 100 100" width="38" height="38" style={{ flex: "none", display: "block" }} aria-hidden="true">
                        <g stroke="#000" strokeWidth="5" strokeLinecap="round">
                          <circle cx="50" cy="50" r="45" fill="#E4E0E7" />
                          <path d="M34 68q16-14 32 0" fill="none" />
                        </g>
                        <circle cx="35" cy="42" r="5.5" />
                        <circle cx="65" cy="42" r="5.5" />
                      </svg>
                      <span style={{ flex: "1 1 130px" }}>
                        Role and scope friction goes unspoken until it blows up.
                      </span>
                    </div>
                  </td>
                  <td style={{ borderTop: "1px solid #D8D2DC", borderLeft: "1px solid #D8D2DC", background: "#fff", color: "#131114", padding: "18px clamp(12px,1.9vw,24px)", fontSize: "16px", lineHeight: "1.5" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", alignItems: "center" }}>
                      <svg viewBox="0 0 100 100" width="38" height="38" style={{ flex: "none", display: "block" }} aria-hidden="true">
                        <g stroke="#000" strokeWidth="5" strokeLinecap="round">
                          <circle cx="50" cy="50" r="45" fill="#FFE16A" />
                          <path d="M30 58q20 20 40 0" fill="none" />
                        </g>
                        <circle cx="35" cy="42" r="5.5" />
                        <circle cx="65" cy="42" r="5.5" />
                      </svg>
                      <span style={{ flex: "1 1 130px" }}>
                        Friction gets surfaced and resolved early, before it costs a deadline or a hire.
                      </span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ borderTop: "1px solid #D8D2DC", background: "#fff", color: "#544D5A", padding: "18px clamp(12px,1.9vw,24px)", fontSize: "16px", lineHeight: "1.5" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", alignItems: "center" }}>
                      <svg viewBox="0 0 100 100" width="38" height="38" style={{ flex: "none", display: "block" }} aria-hidden="true">
                        <g stroke="#000" strokeWidth="5" strokeLinecap="round">
                          <circle cx="50" cy="50" r="45" fill="#E4E0E7" />
                          <path d="M34 68q16-14 32 0" fill="none" />
                        </g>
                        <circle cx="35" cy="42" r="5.5" />
                        <circle cx="65" cy="42" r="5.5" />
                      </svg>
                      <span style={{ flex: "1 1 130px" }}>
                        Team members are fatigued by the AI landscape.
                      </span>
                    </div>
                  </td>
                  <td style={{ borderTop: "1px solid #D8D2DC", borderLeft: "1px solid #D8D2DC", background: "#fff", color: "#131114", padding: "18px clamp(12px,1.9vw,24px)", fontSize: "16px", lineHeight: "1.5" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", alignItems: "center" }}>
                      <svg viewBox="0 0 100 100" width="38" height="38" style={{ flex: "none", display: "block" }} aria-hidden="true">
                        <g stroke="#000" strokeWidth="5" strokeLinecap="round">
                          <circle cx="50" cy="50" r="45" fill="#FFE16A" />
                          <path d="M30 58q20 20 40 0" fill="none" />
                        </g>
                        <circle cx="35" cy="42" r="5.5" />
                        <circle cx="65" cy="42" r="5.5" />
                      </svg>
                      <span style={{ flex: "1 1 130px" }}>
                        Team members bring real energy to the work, and it shows up in the output.
                      </span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ borderTop: "1px solid #D8D2DC", background: "#fff", color: "#544D5A", padding: "18px clamp(12px,1.9vw,24px)", fontSize: "16px", lineHeight: "1.5" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", alignItems: "center" }}>
                      <svg viewBox="0 0 100 100" width="38" height="38" style={{ flex: "none", display: "block" }} aria-hidden="true">
                        <g stroke="#000" strokeWidth="5" strokeLinecap="round">
                          <circle cx="50" cy="50" r="45" fill="#E4E0E7" />
                          <path d="M34 68q16-14 32 0" fill="none" />
                        </g>
                        <circle cx="35" cy="42" r="5.5" />
                        <circle cx="65" cy="42" r="5.5" />
                      </svg>
                      <span style={{ flex: "1 1 130px" }}>
                        The leader is exhausted from carrying the whole load.
                      </span>
                    </div>
                  </td>
                  <td style={{ borderTop: "1px solid #D8D2DC", borderLeft: "1px solid #D8D2DC", background: "#fff", color: "#131114", padding: "18px clamp(12px,1.9vw,24px)", fontSize: "16px", lineHeight: "1.5" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", alignItems: "center" }}>
                      <svg viewBox="0 0 100 100" width="38" height="38" style={{ flex: "none", display: "block" }} aria-hidden="true">
                        <g stroke="#000" strokeWidth="5" strokeLinecap="round">
                          <circle cx="50" cy="50" r="45" fill="#FFE16A" />
                          <path d="M30 58q20 20 40 0" fill="none" />
                        </g>
                        <circle cx="35" cy="42" r="5.5" />
                        <circle cx="65" cy="42" r="5.5" />
                      </svg>
                      <span style={{ flex: "1 1 130px" }}>
                        The leader spends less time firefighting and more time on what actually moves the business.
                      </span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section style={{ background: "#000", padding: "clamp(60px,7.5vw,96px) clamp(20px,2.5vw,32px)", position: "relative" }}>
          <div style={{ maxWidth: "1120px", margin: "0 auto", width: "100%", position: "relative" }}>
            <div style={{ maxWidth: "720px", margin: "0 0 64px" }}>
              <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#FEE16A" }}>
                How it works
              </p>
              <p style={{ margin: "0", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "26px", lineHeight: "1.45", color: "#FBF7F2" }}>
                Software alone doesn’t change how a team works, and a workshop alone doesn’t survive the week after it ends. This is built to do both: we help you establish the rhythm, and the app keeps it going.
              </p>
            </div>
            <ol style={{ margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,270px),1fr))", gap: "1px", background: "rgba(251,247,242,.14)", border: "1px solid rgba(251,247,242,.14)", borderRadius: "12px", overflow: "hidden" }}>
              <li style={{ listStyle: "none", background: "#0C0A0D", padding: "32px" }}>
                <svg style={{ display: "block", margin: "0 0 14px" }} viewBox="0 -16 120 102" width="96" aria-hidden="true">
                  <defs>
                    <clipPath id="hz1">
                      <rect x="0" y="-40" width="120" height="118" />
                    </clipPath>
                  </defs>
                  <g clipPath="url(#hz1)">
                    <line x1="85.0" y1="74.5" x2="89.4" y2="74.5" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="81.7" y1="87.0" x2="85.5" y2="89.2" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="72.5" y1="96.2" x2="74.7" y2="100.0" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="60.0" y1="99.5" x2="60.0" y2="103.9" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="47.5" y1="96.2" x2="45.3" y2="100.0" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="38.3" y1="87.0" x2="34.5" y2="89.2" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="35.0" y1="74.5" x2="30.6" y2="74.5" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="38.3" y1="62.0" x2="34.5" y2="59.8" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="47.5" y1="52.8" x2="45.3" y2="49.0" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="60.0" y1="49.5" x2="60.0" y2="45.1" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="72.5" y1="52.8" x2="74.7" y2="49.0" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="81.7" y1="62.0" x2="85.5" y2="59.8" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="60" cy="74.5" r="20" fill="#FFE16A" stroke="#FEE16A" strokeWidth="3" />
                  </g>
                  <line x1="8" y1="78" x2="112" y2="78" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                </svg>
                <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "13px", letterSpacing: ".12em", color: "#FEE16A" }}>
                  01
                </p>
                <h3 style={{ margin: "0 0 12px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "22px", lineHeight: "1.4", color: "#FBF7F2" }}>
                  Get in touch
                </h3>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.62", color: "rgba(251,247,242,.75)" }}>
                  Send an inquiry or book a short call to talk through your team, where you’re stuck, and whether this is the right fit. Once it’s a match, your team gets access to the app.
                </p>
              </li>
              <li style={{ listStyle: "none", background: "#0C0A0D", padding: "32px" }}>
                <svg style={{ display: "block", margin: "0 0 14px" }} viewBox="0 -16 120 102" width="96" aria-hidden="true">
                  <defs>
                    <clipPath id="hz3">
                      <rect x="0" y="-40" width="120" height="118" />
                    </clipPath>
                  </defs>
                  <g clipPath="url(#hz3)">
                    <line x1="85.0" y1="59.5" x2="96.2" y2="59.5" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="81.7" y1="72.0" x2="91.4" y2="77.6" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="72.5" y1="81.2" x2="78.1" y2="90.9" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="60.0" y1="84.5" x2="60.0" y2="95.7" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="47.5" y1="81.2" x2="41.9" y2="90.9" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="38.3" y1="72.0" x2="28.6" y2="77.6" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="35.0" y1="59.5" x2="23.8" y2="59.5" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="38.3" y1="47.0" x2="28.6" y2="41.4" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="47.5" y1="37.8" x2="41.9" y2="28.1" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="60.0" y1="34.5" x2="60.0" y2="23.3" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="72.5" y1="37.8" x2="78.1" y2="28.1" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="81.7" y1="47.0" x2="91.4" y2="41.4" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="60" cy="59.5" r="20" fill="#FFE16A" stroke="#FEE16A" strokeWidth="3" />
                  </g>
                  <line x1="8" y1="78" x2="112" y2="78" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                </svg>
                <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "13px", letterSpacing: ".12em", color: "#FEE16A" }}>
                  02
                </p>
                <h3 style={{ margin: "0 0 12px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "22px", lineHeight: "1.4", color: "#FBF7F2" }}>
                  Hivemindset Vision Program
                </h3>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.62", color: "rgba(251,247,242,.75)" }}>
                  A kickoff session prepares your team. Everyone reflects individually using the Empire of Light framework, then the team comes together for a facilitated workshop to see where there’s alignment, where there’s disconnect, and to co-create a tangible, inspiring vision. A follow-up commitment session turns that vision into action.
                </p>
              </li>
              <li style={{ listStyle: "none", background: "#0C0A0D", padding: "32px" }}>
                <svg style={{ display: "block", margin: "0 0 14px" }} viewBox="0 -16 120 102" width="96" aria-hidden="true">
                  <defs>
                    <clipPath id="hz6">
                      <rect x="0" y="-40" width="120" height="118" />
                    </clipPath>
                  </defs>
                  <g clipPath="url(#hz6)">
                    <line x1="85.0" y1="37.0" x2="106.4" y2="37.0" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="81.7" y1="49.5" x2="100.2" y2="60.2" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="72.5" y1="58.7" x2="83.2" y2="77.2" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="60.0" y1="62.0" x2="60.0" y2="83.4" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="47.5" y1="58.7" x2="36.8" y2="77.2" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="38.3" y1="49.5" x2="19.8" y2="60.2" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="35.0" y1="37.0" x2="13.6" y2="37.0" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="38.3" y1="24.5" x2="19.8" y2="13.8" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="47.5" y1="15.3" x2="36.8" y2="-3.2" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="60.0" y1="12.0" x2="60.0" y2="-9.4" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="72.5" y1="15.3" x2="83.2" y2="-3.2" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <line x1="81.7" y1="24.5" x2="100.2" y2="13.8" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="60" cy="37.0" r="20" fill="#FFE16A" stroke="#FEE16A" strokeWidth="3" />
                  </g>
                  <line x1="8" y1="78" x2="112" y2="78" stroke="#FEE16A" strokeWidth="3" strokeLinecap="round" />
                </svg>
                <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "13px", letterSpacing: ".12em", color: "#FEE16A" }}>
                  03
                </p>
                <h3 style={{ margin: "0 0 12px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "22px", lineHeight: "1.4", color: "#FBF7F2" }}>
                  We work the cycle, then evolve
                </h3>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.62", color: "rgba(251,247,242,.75)" }}>
                  Teams that want to keep going continue into a 4–6 week facilitated engagement: experiments toward the vision, friction logged and processed, biweekly working sessions with us, and weekly async reflection prompts. One full evolve cycle, then the team keeps using the app on its own.
                </p>
              </li>
            </ol>
            <p style={{ margin: "28px 0 36px", textAlign: "center", fontSize: "15px", lineHeight: "1.62", color: "rgba(251,247,242,.7)" }}>
              Some teams stop after the Hivemindset Vision Program; others continue into the full engagement. Either way, the app carries the work before, during, and after.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}>
              <a className="b" href="#inquire" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "15px", lineHeight: "1.5", textDecoration: "none", textAlign: "center", padding: "17px 32px 14px", borderRadius: "8px", background: "#CC973F", color: "#1A120B", boxShadow: "0 0 40px rgba(254,225,106,.28)", border: "1px solid #CC973F" }}>
                Send an inquiry
              </a>
            </div>
          </div>
        </section>
        <section style={{ background: "#FDFAF4", padding: "clamp(60px,7.5vw,96px) clamp(20px,2.5vw,32px)", position: "relative" }}>
          <div style={{ maxWidth: "1120px", margin: "0 auto", width: "100%", position: "relative" }}>
            <div style={{ maxWidth: "760px", margin: "0 0 56px" }}>
              <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
                Inside the app
              </p>
              <h2 style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(31px,3.44vw,44px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#131114", textWrap: "pretty" }}>
                Practices that keep the team moving
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.62", color: "#544D5A" }}>
                Each one starts with individual reflection, then becomes something the team can act on together in the same week.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
              <article style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: "36px", alignItems: "center" }}>
                <div style={{ order: "1" }}>
                  <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
                    01 · Co-create a vision
                  </p>
                  <h3 style={{ margin: "0 0 14px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "26px", lineHeight: "1.2" }}>
                    Everyone answers first. Then you see where you actually agree.
                  </h3>
                  <p style={{ margin: "0 0 16px", fontSize: "16.5px", lineHeight: "1.62", color: "#544D5A" }}>
                    Each person completes the vision questionnaire on their own, so the loudest voice in the room isn’t automatically the vision. The app synthesizes the responses and flags where the team is already aligned, and where it quietly isn’t.
                  </p>
                  <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.62", color: "#544D5A" }}>
                    Together, we co-create a vision that’s more ambitious than we could have envisioned alone. We turn the disconnect into an expanded view of the problem and co-create an aligned path forward.
                  </p>
                </div>
                <div className="card" style={{ transform: "rotate(-1.5deg)", order: "2", border: "1px solid #D8D2DC", borderRadius: "16px", overflow: "hidden", background: "#fff" }}>
                  <img src={teamVisionScreen} alt="The team vision screen" style={{ display: "block", width: "100%", height: "360px", objectFit: "cover", objectPosition: "top" }} />
                </div>
              </article>
              <article style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: "36px", alignItems: "center" }}>
                <div style={{ order: "2" }}>
                  <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
                    02 · Friction Mitigator
                  </p>
                  <h3 style={{ margin: "0 0 14px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "26px", lineHeight: "1.2" }}>
                    Process the friction first, then have the conversation
                  </h3>
                  <p style={{ margin: "0 0 16px", fontSize: "16.5px", lineHeight: "1.62", color: "#544D5A" }}>
                    When something is grinding, you work through it alone in the app first: what happened, what you’re actually feeling, what you need. None of it is shared while you’re still figuring out what you think.
                  </p>
                  <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.62", color: "#544D5A" }}>
                    Once everyone involved has done that, the app generates a discussion guide built from all sides. The friction becomes material for an actual conversation, instead of something everyone quietly works around.
                  </p>
                </div>
                <div className="card" style={{ transform: "rotate(1.5deg)", order: "1", border: "1px solid #D8D2DC", borderRadius: "16px", overflow: "hidden", background: "#fff" }}>
                  <img src={teamFriction} alt="Friction processing with grounding breathwork" style={{ display: "block", width: "100%", height: "360px", objectFit: "cover", objectPosition: "top" }} />
                </div>
              </article>
              <article style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: "36px", alignItems: "center" }}>
                <div style={{ order: "1" }}>
                  <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
                    03 · Team Vibe Check
                  </p>
                  <h3 style={{ margin: "0 0 14px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "26px", lineHeight: "1.2" }}>
                    A weekly read on what’s giving energy and what’s draining it
                  </h3>
                  <p style={{ margin: "0 0 16px", fontSize: "16.5px", lineHeight: "1.62", color: "#544D5A" }}>
                    A few questions, a few minutes, once a week: what felt energizing, and what felt heavy, confusing, or repetitive.
                  </p>
                  <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.62", color: "#544D5A" }}>
                    The evolve rollup turns those weekly answers into a pattern the team can act on for the next cycle. The team sees it directly. It isn’t collected for the leader to review privately.
                  </p>
                </div>
                <div className="card" style={{ transform: "rotate(-1deg)", order: "2", border: "1px solid #D8D2DC", borderRadius: "16px", overflow: "hidden", background: "#fff" }}>
                  <img src={teamVibeCheck} alt="Weekly vibe check" style={{ display: "block", width: "100%", height: "360px", objectFit: "cover", objectPosition: "top" }} />
                </div>
              </article>
            </div>
            <div style={{ background: "#fff", border: "1px solid #D8D2DC", borderRadius: "16px", padding: "clamp(24px,3vw,40px)", marginTop: "64px" }}>
              <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
                Privacy tiers
              </p>
              <h3 style={{ margin: "0 0 12px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "24px", lineHeight: "1.25" }}>
                People tell the truth when they have the psychological safety to do so
              </h3>
              <p style={{ margin: "0 0 24px", maxWidth: "720px", fontSize: "16.5px", lineHeight: "1.62", color: "#544D5A" }}>
                Every data point above has an assigned privacy tier, made visible to you in the app so you know exactly who will see it before you write a word.
              </p>
              <ul style={{ margin: "0", padding: "0", display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <li style={{ listStyle: "none", display: "flex", gap: "10px", alignItems: "center", background: "#131114", color: "#FBF7F2", borderRadius: "99px", padding: "12px 22px", fontSize: "15px", fontWeight: "500" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#2E7D5B", flex: "none" }} />
                  Tier 0 · Ephemeral, never stored
                </li>
                <li style={{ listStyle: "none", display: "flex", gap: "10px", alignItems: "center", background: "#26222A", color: "#FBF7F2", borderRadius: "99px", padding: "12px 22px", fontSize: "15px", fontWeight: "500" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#D99A22", flex: "none" }} />
                  Tier 1 · Private, sealed
                </li>
                <li style={{ listStyle: "none", display: "flex", gap: "10px", alignItems: "center", background: "#EDE4FA", color: "#131114", borderRadius: "99px", padding: "12px 22px", fontSize: "15px", fontWeight: "500" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#8B5CF6", flex: "none" }} />
                  Tier 2 · AI-assisted
                </li>
                <li style={{ listStyle: "none", display: "flex", gap: "10px", alignItems: "center", background: "#FDE3CB", color: "#131114", borderRadius: "99px", padding: "12px 22px", fontSize: "15px", fontWeight: "500" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#D99A22", flex: "none" }} />
                  Tier 3 · Team aggregate
                </li>
                <li style={{ listStyle: "none", display: "flex", gap: "10px", alignItems: "center", background: "#FCD9F0", color: "#131114", borderRadius: "99px", padding: "12px 22px", fontSize: "15px", fontWeight: "500" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#E86FD0", flex: "none" }} />
                  Tier 4 · Team shared
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section id="program" style={{ background: "#fff", padding: "clamp(60px,7.5vw,96px) clamp(20px,2.5vw,32px)", position: "relative" }}>
          <div style={{ maxWidth: "1120px", margin: "0 auto", width: "100%", position: "relative" }}>
            <div style={{ background: "linear-gradient(90deg,#FFF6AD 0%,#FFD0D3 50%,#FFA9F8 100%)", borderRadius: "20px", padding: "clamp(32px,4.4vw,56px) clamp(20px,3.8vw,48px)", display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "flex-start" }}>
              <div style={{ flex: "1.3 1 400px" }}>
                <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#7A4C00" }}>
                  Where to start
                </p>
                <h2 style={{ margin: "0 0 24px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(27px,2.97vw,38px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#131114", textWrap: "pretty" }}>
                  Start with the Hivemindset Vision Program
                </h2>
                <p style={{ margin: "0 0 20px", fontSize: "21px", fontWeight: "600", lineHeight: "1.4" }}>
                  Most teams struggle because they never got on the same page in the first place.
                </p>
                <p style={{ margin: "0 0 20px", fontSize: "17px", lineHeight: "1.62", color: "#131114" }}>
                  Whether you’re starting a new project or looking to reenergize an existing team, our vision-setting process helps your team get aligned on what you’re building and why it matters.
                </p>
                <p style={{ margin: "0 0 20px", fontSize: "17px", lineHeight: "1.62", color: "#131114" }}>
                  Reflect individually with our innovative framework, come together for a facilitated vision session, and move forward with a shared vision and commitment to action. The whole process takes about four weeks.
                </p>
                <p style={{ margin: "32px 0 16px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#131114" }}>
                  Includes
                </p>
                <ul style={{ margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <li style={{ listStyle: "none", display: "flex", gap: "14px", lineHeight: "1.55" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#131114", flex: "none", marginTop: "9px" }} />
                    A kickoff session to prepare your team
                  </li>
                  <li style={{ listStyle: "none", display: "flex", gap: "14px", lineHeight: "1.55" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#131114", flex: "none", marginTop: "9px" }} />
                    Individual reflection using the Empire of Light framework
                  </li>
                  <li style={{ listStyle: "none", display: "flex", gap: "14px", lineHeight: "1.55" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#131114", flex: "none", marginTop: "9px" }} />
                    A facilitated vision-setting workshop
                  </li>
                  <li style={{ listStyle: "none", display: "flex", gap: "14px", lineHeight: "1.55" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#131114", flex: "none", marginTop: "9px" }} />
                    A follow-up vision commitment session to turn your shared vision into action
                  </li>
                  <li style={{ listStyle: "none", display: "flex", gap: "14px", lineHeight: "1.55" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#131114", flex: "none", marginTop: "9px" }} />
                    Access to the Empire of Light app, so reflection can continue between sessions
                  </li>
                </ul>
                <p style={{ margin: "24px 0 0", fontSize: "17px", fontWeight: "600", lineHeight: "1.6" }}>
                  Walk away with a shared vision, clearer priorities, and a team ready to move forward together.
                </p>
              </div>
              <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "24px" }}>
                <svg className="bob" viewBox="0 0 330 300" width="100%" style={{ maxWidth: "230px", display: "block", margin: "0 auto" }} aria-hidden="true">
                  <path d="M115 8l50 29v58l-50 29l-50-29v-58z" fill="#FFF6AD" stroke="#000" strokeWidth="6" strokeLinejoin="round" />
                  <circle cx="99" cy="60" r="5" />
                  <circle cx="131" cy="60" r="5" />
                  <path d="M98 78q17 16 34 0" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" />
                  <path d="M215 8l50 29v58l-50 29l-50-29v-58z" fill="#FFA9F8" stroke="#000" strokeWidth="6" strokeLinejoin="round" />
                  <circle cx="199" cy="60" r="5" />
                  <circle cx="231" cy="60" r="5" />
                  <path d="M198 78q17 16 34 0" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" />
                  <path d="M65 95l50 29v58l-50 29l-50-29v-58z" fill="#FFFFFF" stroke="#000" strokeWidth="6" strokeLinejoin="round" />
                  <circle cx="49" cy="147" r="5" />
                  <circle cx="81" cy="147" r="5" />
                  <path d="M48 165q17 16 34 0" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" />
                  <path d="M165 95l50 29v58l-50 29l-50-29v-58z" fill="#FFE16A" stroke="#000" strokeWidth="6" strokeLinejoin="round" />
                  <circle cx="149" cy="147" r="5" />
                  <circle cx="181" cy="147" r="5" />
                  <path d="M148 165q17 16 34 0" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" />
                  <path d="M265 95l50 29v58l-50 29l-50-29v-58z" fill="#FFF6AD" stroke="#000" strokeWidth="6" strokeLinejoin="round" />
                  <circle cx="249" cy="147" r="5" />
                  <circle cx="281" cy="147" r="5" />
                  <path d="M248 165q17 16 34 0" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" />
                  <path d="M115 182l50 29v58l-50 29l-50-29v-58z" fill="#FFA9F8" stroke="#000" strokeWidth="6" strokeLinejoin="round" />
                  <circle cx="99" cy="234" r="5" />
                  <circle cx="131" cy="234" r="5" />
                  <path d="M98 252q17 16 34 0" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" />
                  <path d="M215 182l50 29v58l-50 29l-50-29v-58z" fill="#FFFFFF" stroke="#000" strokeWidth="6" strokeLinejoin="round" />
                  <circle cx="199" cy="234" r="5" />
                  <circle cx="231" cy="234" r="5" />
                  <path d="M198 252q17 16 34 0" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" />
                </svg>
                <div style={{ background: "#fff", borderRadius: "20px", padding: "40px 32px", display: "flex", flexDirection: "column" }}>
                  <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
                    Investment
                  </p>
                  <p style={{ margin: "0", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "40px", lineHeight: "1.2" }}>
                    $5,000 per team
                  </p>
                  <p style={{ margin: "24px 0 0", fontSize: "14.5px", lineHeight: "1.62", color: "#544D5A" }}>
                    If you’re part of an early-stage startup, a community-oriented team, or another group working with a different budget, reach out anyway. We can explore whether there’s an approach that makes sense for your team.
                  </p>
                  <p style={{ margin: "20px 0 24px", padding: "20px 0 0", borderTop: "1px solid #D8D2DC", fontSize: "14.5px", lineHeight: "1.62", color: "#544D5A" }}>
                    Some teams just need the vision program. Others continue into the rest of the Empire of Light cycle. The app is included either way.
                  </p>
                  <a className="b" href="#inquire" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "15px", lineHeight: "1.5", textDecoration: "none", textAlign: "center", padding: "17px 32px 14px", borderRadius: "8px", background: "#CC973F", color: "#1A120B", boxShadow: "0 0 40px rgba(254,225,106,.28)", border: "1px solid #CC973F" }}>
                    Send an inquiry
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="faq" style={{ background: "#FDFAF4", padding: "clamp(60px,7.5vw,96px) clamp(20px,2.5vw,32px)", position: "relative" }}>
          <div style={{ maxWidth: "840px", margin: "0 auto", width: "100%", position: "relative" }}>
            <p style={{ margin: "0 0 20px", fontFamily: "'Josefin Sans',sans-serif", fontSize: "13px", fontWeight: "600", lineHeight: "1.5", letterSpacing: ".16em", textTransform: "uppercase", color: "#A96D0F" }}>
              Questions
            </p>
            <div style={{ borderTop: "1px solid #D8D2DC", padding: "28px 0" }}>
              <h3 style={{ margin: "0 0 10px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "22px", lineHeight: "1.5" }}>
                How do we get started?
              </h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.62", color: "#544D5A" }}>
                Send an inquiry or book a short conversation with us. We’ll talk through your team and what you’re navigating, and if it’s a fit, walk you through the investment and get your team invited into the app.
              </p>
            </div>
            <div style={{ borderTop: "1px solid #D8D2DC", padding: "28px 0" }}>
              <h3 style={{ margin: "0 0 10px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "22px", lineHeight: "1.5" }}>
                Is this software or consulting?
              </h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.62", color: "#544D5A" }}>
                Both. We facilitate the engagement directly (the Hivemindset Vision Program, the biweekly sessions, one full evolve cycle), and the app carries the work between sessions and stays with your team afterward.
              </p>
            </div>
            <div style={{ borderTop: "1px solid #D8D2DC", padding: "28px 0" }}>
              <h3 style={{ margin: "0 0 10px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "22px", lineHeight: "1.5" }}>
                Can we just use the app?
              </h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.62", color: "#544D5A" }}>
                We recommend facilitating the first cycle together. Teams get a lot more out of it, and it sets your team up to run the app well on its own afterward.
              </p>
            </div>
            <div style={{ borderTop: "1px solid #D8D2DC", padding: "28px 0" }}>
              <h3 style={{ margin: "0 0 10px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "22px", lineHeight: "1.5" }}>
                How much time does it take?
              </h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.62", color: "#544D5A" }}>
                The vision process takes about four weeks: a kickoff session, individual reflection, the vision workshop, and a final session to synthesize the vision and get everyone’s agreement. The app is there between sessions for ongoing reflection. Teams that continue into the full engagement add biweekly working sessions and a weekly async prompt that takes minutes. The rest happens inside work you’re already doing.
              </p>
            </div>
            <div style={{ borderTop: "1px solid #D8D2DC", padding: "28px 0" }}>
              <h3 style={{ margin: "0 0 10px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "22px", lineHeight: "1.5" }}>
                What size team works best?
              </h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.62", color: "#544D5A" }}>
                Groups of roughly 5 to 15 who share real work and real decisions. Larger organizations usually start with one leadership group.
              </p>
            </div>
          </div>
        </section>
        <section id="start" style={{ position: "relative", background: "#000", overflow: "hidden", padding: "clamp(72px,8.7vw,112px) 24px 0" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: "0", opacity: ".5", background: "radial-gradient(120% 100% at 50% 100%,#FFF6AD 0%,rgba(254,225,106,.55) 28%,rgba(0,0,0,0) 72%)" }} />
          <div style={{ position: "relative", maxWidth: "760px", margin: "0 auto", textAlign: "center" }}>
            <div style={{ display: "flex", justifyContent: "center", margin: "0 0 32px" }}>
              <svg width="56" height="56" viewBox="0 0 40 40" fill="none" stroke="#FEE16A" strokeWidth="1.1" strokeLinecap="round" style={{ display: "block", overflow: "visible" }} aria-hidden="true">
                <path d="M12.500 18.500a7.500 7.500 0 0 1 15 0v2.500h-15z" />
                <path className="arm" style={{ animationDelay: "-0.00s" }} stroke="#FEE16A" d="M13.4 21c-2.6 2.9-4.8 4-8.4 4.2" />
                <path className="arm" style={{ animationDelay: "-0.37s" }} stroke="#FEE16A" d="M14.8 21.6c-1.8 3.8-3.4 5.8-6.6 7.9" />
                <path className="arm" style={{ animationDelay: "-0.74s" }} stroke="#FEE16A" d="M16.8 22c-.9 4-1 6.7-2.7 10" />
                <path className="arm" style={{ animationDelay: "-1.11s" }} stroke="#FEE16A" d="M19 22.2c.1 4.2.6 7-.2 11" />
                <path className="arm" style={{ animationDelay: "-0.18s" }} stroke="#FEE16A" d="M21 22.2c-.1 4.2.4 7 1.5 10.8" />
                <path className="arm" style={{ animationDelay: "-0.55s" }} stroke="#FEE16A" d="M23.2 22c.9 4 2 6.3 4.1 9.3" />
                <path className="arm" style={{ animationDelay: "-0.92s" }} stroke="#FEE16A" d="M25.2 21.6c1.8 3.8 3.6 5.2 6.6 7.1" />
                <path className="arm" style={{ animationDelay: "-1.29s" }} stroke="#FEE16A" d="M26.6 21c2.6 2.9 4.8 4 8.4 4.2" />
                <circle cx="17.200" cy="16.400" r=".9" fill="#FEE16A" stroke="none" />
                <circle cx="22.800" cy="16.400" r=".9" fill="#FEE16A" stroke="none" />
              </svg>
            </div>
            <h2 style={{ margin: "0 0 24px", fontFamily: "'Josefin Sans',sans-serif", fontWeight: "300", fontSize: "clamp(37px,4.06vw,52px)", lineHeight: "1.06", letterSpacing: ".02em", color: "#FBF7F2", textWrap: "pretty" }}>
              Start with the vision your team hasn’t said out loud yet
            </h2>
            <p style={{ margin: "0 auto 36px", maxWidth: "560px", fontSize: "19px", lineHeight: "1.62", color: "rgba(251,247,242,.85)" }}>
              Send an inquiry or book a conversation, and we’ll take it from there.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}>
              <a className="b" href="#inquire" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "15px", lineHeight: "1.5", textDecoration: "none", textAlign: "center", padding: "17px 32px 14px", borderRadius: "8px", background: "#CC973F", color: "#1A120B", boxShadow: "0 0 40px rgba(254,225,106,.28)", border: "1px solid #CC973F" }}>
                Send an inquiry
              </a>
              <a className="b" href="https://calendar.app.google/2jPMzZfFstQKM49p7" target="_blank" style={{ fontFamily: "'Josefin Sans',sans-serif", fontWeight: "600", fontSize: "15px", lineHeight: "1.5", textDecoration: "none", textAlign: "center", padding: "17px 32px 14px", borderRadius: "8px", color: "#FBF7F2", border: "1px solid rgba(251,247,242,.32)" }} onClick={() => trackBooking('teams_2')} rel="noreferrer">
                Book a conversation
              </a>
            </div>
            <p style={{ margin: "24px 0 0", fontSize: "14px", lineHeight: "1.9", color: "rgba(251,247,242,.8)" }}>
              Looking for something for yourself?
              {' '}
              <Link to="/now-what-cohort" style={{ color: "#FEE16A" }}>
                Explore the Now What? Cohort →
              </Link>
              {' '}
              ·
              {' '}
              <Link to="/living-proof" style={{ color: "#FEE16A" }}>
                See the living proof →
              </Link>
            </p>
          </div>
          <div style={{ position: "relative", margin: "40px -24px 0" }}>
            <svg viewBox="0 0 1280 420" width="100%" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style={{ display: "block", height: "clamp(150px,17vw,230px)" }}>
              <defs>
                <radialGradient id="gde56" gradientUnits="userSpaceOnUse" cx="640" cy="400" r="640">
                  <stop offset="0" stopColor="#FFF6C8" />
                  <stop offset=".35" stopColor="#F3BE62" />
                  <stop offset="1" stopColor="#B86A14" stopOpacity=".25" />
                </radialGradient>
                <radialGradient id="gle56" gradientUnits="userSpaceOnUse" cx="640" cy="400" r="385">
                  <stop offset="0" stopColor="#FFE9A0" stopOpacity=".95" />
                  <stop offset=".3" stopColor="#E9A640" stopOpacity=".4" />
                  <stop offset="1" stopColor="#E9A640" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="1280" height="400" fill="url(#gle56)" />
              <g className="grow">
                <path d="M640.0 393.0L20.0 400.0L640.0 407.0ZM640.8 393.0L375.3 370.2L639.2 407.0ZM641.6 393.2L254.8 312.1L638.4 406.8ZM642.3 393.4L437.1 329.0L637.7 406.6ZM643.0 393.7L179.1 178.1L637.0 406.3ZM643.7 394.1L454.4 283.4L636.3 405.9ZM644.4 394.5L386.0 197.4L635.6 405.5ZM644.9 395.1L514.6 274.6L635.1 404.9ZM645.5 395.6L375.3 68.1L634.5 404.4ZM645.9 396.3L542.2 244.4L634.1 403.7ZM646.3 397.0L520.1 151.0L633.7 403.0ZM646.6 397.7L589.3 255.0L633.4 402.3ZM646.8 398.4L556.3 33.2L633.2 401.6ZM647.0 399.2L621.3 233.8L633.0 400.8ZM647.0 400.0L640.0 11.5L633.0 400.0ZM647.0 400.8L658.7 233.8L633.0 399.2ZM646.8 401.6L723.7 33.2L633.2 398.4ZM646.6 402.3L690.7 255.0L633.4 397.7ZM646.3 403.0L759.9 151.0L633.7 397.0ZM645.9 403.7L737.8 244.4L634.1 396.3ZM645.5 404.4L904.7 68.1L634.5 395.6ZM644.9 404.9L765.4 274.6L635.1 395.1ZM644.4 405.5L894.0 197.4L635.6 394.5ZM643.7 405.9L825.6 283.4L636.3 394.1ZM643.0 406.3L1100.9 178.1L637.0 393.7ZM642.3 406.6L842.9 329.0L637.7 393.4ZM641.6 406.8L1025.2 312.1L638.4 393.2ZM640.8 407.0L904.7 370.2L639.2 393.0ZM640.0 407.0L1260.0 400.0L640.0 393.0Z" fill="url(#gde56)" />
              </g>
              <rect x="0" y="398" width="1280" height="4" fill="#FFE9A0" />
            </svg>
          </div>
        </section>
      </div>
      <InquiryForm
        offer="workshop"
        page="Team Program page"
        heading="Interested? Send me a note"
        intro="Tell me a little about your team and I’ll reach out with details on the Hivemindset Vision Program."
        messageLabel="Tell me about your team and what you’re hoping for (optional)"
        illustration={
              <div className="dc-teams">
                    <svg className="cute sync" viewBox="0 40 640 345" width="230" style={{ display: "block" }} aria-hidden="true">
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
        }
      />
      <MarketingFooter />
    </div>
  )
}
