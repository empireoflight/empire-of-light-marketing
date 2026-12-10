/* Illustrations for the Now What? New Earth Incubator page. Converted from the Claude Design export; animations are in index.css (.nw-*). */
import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>

export function Dawn(props: P) {
  return (
    <svg className="nw-dawn" viewBox="0 0 1280 420" width="100%" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style={{ display: 'block', height: 'clamp(240px,30vw,420px)', marginTop: '20px' }} {...props}><defs><radialGradient id="gd" gradientUnits="userSpaceOnUse" cx="640" cy="400" r="640"><stop offset="0" stopColor="#FFF6C8" /><stop offset=".35" stopColor="#F3BE62" /><stop offset="1" stopColor="#B86A14" stopOpacity=".25" /></radialGradient><radialGradient id="gl" gradientUnits="userSpaceOnUse" cx="640" cy="400" r="385"><stop offset="0" stopColor="#FFE9A0" stopOpacity=".95" /><stop offset=".3" stopColor="#E9A640" stopOpacity=".4" /><stop offset="1" stopColor="#E9A640" stopOpacity="0" /></radialGradient></defs><rect width="1280" height="400" fill="url(#gl)" /><g className="nw-grow"><path d="M640.0 393.0L20.0 400.0L640.0 407.0ZM640.8 393.0L375.3 370.2L639.2 407.0ZM641.6 393.2L254.8 312.1L638.4 406.8ZM642.3 393.4L437.1 329.0L637.7 406.6ZM643.0 393.7L179.1 178.1L637.0 406.3ZM643.7 394.1L454.4 283.4L636.3 405.9ZM644.4 394.5L386.0 197.4L635.6 405.5ZM644.9 395.1L514.6 274.6L635.1 404.9ZM645.5 395.6L375.3 68.1L634.5 404.4ZM645.9 396.3L542.2 244.4L634.1 403.7ZM646.3 397.0L520.1 151.0L633.7 403.0ZM646.6 397.7L589.3 255.0L633.4 402.3ZM646.8 398.4L556.3 33.2L633.2 401.6ZM647.0 399.2L621.3 233.8L633.0 400.8ZM647.0 400.0L640.0 11.5L633.0 400.0ZM647.0 400.8L658.7 233.8L633.0 399.2ZM646.8 401.6L723.7 33.2L633.2 398.4ZM646.6 402.3L690.7 255.0L633.4 397.7ZM646.3 403.0L759.9 151.0L633.7 397.0ZM645.9 403.7L737.8 244.4L634.1 396.3ZM645.5 404.4L904.7 68.1L634.5 395.6ZM644.9 404.9L765.4 274.6L635.1 395.1ZM644.4 405.5L894.0 197.4L635.6 394.5ZM643.7 405.9L825.6 283.4L636.3 394.1ZM643.0 406.3L1100.9 178.1L637.0 393.7ZM642.3 406.6L842.9 329.0L637.7 393.4ZM641.6 406.8L1025.2 312.1L638.4 393.2ZM640.8 407.0L904.7 370.2L639.2 393.0ZM640.0 407.0L1260.0 400.0L640.0 393.0Z" fill="url(#gd)" /></g><rect x="0" y="398" width="1280" height="4" fill="#FFE9A0" /></svg>
  )
}

export function IconHome(props: P) {
  return (
    <svg className="nw-bob" style={{ animationDelay: '-0.0s' }} viewBox="0 0 100 72" width="112" height="81" fill="#000" stroke="#000" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" {...props}><path d="M14 62V36L50 12l36 24v26z" fill="#FFF6AD" /><path d="M6 40 50 10l44 30" fill="none" /><path d="M50 60c-14-9-17-15-12-20 4-4 9-2 12 3 3-5 8-7 12-3 5 5 2 11-12 20z" fill="#FFA9F8" /></svg>
  )
}

export function IconTogether(props: P) {
  return (
    <svg className="nw-bob" style={{ animationDelay: '-0.9s' }} viewBox="0 0 100 72" width="112" height="81" fill="#000" stroke="#000" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" {...props}><circle cx="36" cy="36" r="24" fill="#FFF6AD" /><circle cx="64" cy="36" r="24" fill="#FFA9F8" /><path d="M50 16.500a24 24 0 0 1 0 39a24 24 0 0 1 0-39z" fill="#FFFFFF" /><circle cx="28" cy="33" r="2" /><circle cx="72" cy="33" r="2" /><path d="M25 42q5 5 10 1M65 43q5 4 10-1" fill="none" /></svg>
  )
}

export function IconSprout(props: P) {
  return (
    <svg className="nw-bob" style={{ animationDelay: '-1.8s' }} viewBox="0 0 100 72" width="112" height="81" fill="#000" stroke="#000" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" {...props}><path d="M50 66c-17 0-24-11-24-23 0-5 1-9 3-13l8 7 7-8 7 8 7-8 7 8 8-7c2 4 3 8 3 13 0 12-9 23-26 23z" fill="#FFF6AD" /><path d="M50 32V10M50 18c0-9 8-13 17-12 0 9-7 13-17 12zM50 25c0-8-7-12-16-11 0 8 7 12 16 11z" fill="#FFA9F8" /></svg>
  )
}

export function Drip(props: P) {
  return (
    <svg viewBox="0 0 1280 150" width="100%" height="150" preserveAspectRatio="none" style={{ display: 'block' }} aria-hidden="true" {...props}><defs><linearGradient id="pg"><stop offset="0" stopColor="#FFF6AD" /><stop offset=".5" stopColor="#FFD0D3" /><stop offset="1" stopColor="#FFA9F8" /></linearGradient></defs><path d="M0 0H1280V34C1262 34 1258 92 1238 92S1216 40 1192 40 1170 60 1150 60 1130 36 1100 36 1076 128 1054 128 1032 44 1004 44 980 70 958 70 936 38 900 38 872 52 850 52 826 36 790 36 764 108 742 108 720 46 690 46 660 40 630 40 606 84 584 84 562 38 520 38 494 56 470 56 448 36 410 36 386 142 362 142 340 48 310 48 284 66 262 66 240 38 200 38 176 98 154 98 132 42 100 42 74 58 52 58 30 34 0 34Z" fill="url(#pg)" /></svg>
  )
}

export function HeartLoop(props: P) {
  return (
    <svg viewBox="0 0 600 500" width="100%" role="img" aria-label="A heart model for collective transformation: Reimagine, then Do, then Unlearn, then Evolve, in a continuous loop" {...props}><g className="nw-beat"><path d="M300 150C270 80 190 50 130 95C70 140 80 230 130 290L300 450L470 290C520 230 530 140 470 95C410 50 330 80 300 150Z" fill="#FFF6AD" stroke="#000" strokeWidth="5" strokeLinejoin="round" /></g><g><animateMotion dur="9s" repeatCount="indefinite" path="M300 150C330 80 410 50 470 95C530 140 520 230 470 290L300 450L130 290C80 230 70 140 130 95C190 50 270 80 300 150Z" /><circle r="17" fill="#FFA9F8" stroke="#000" strokeWidth="4" /><circle cx="-5" cy="-3" r="2.600" /><circle cx="5" cy="-3" r="2.600" /><path d="M-6 4q6 6 12 0" fill="none" stroke="#000" strokeWidth="2.600" strokeLinecap="round" /></g><g><rect x="205.0" y="125" width="190" height="50" rx="14" fill="#000" /><text x="300" y="159" textAnchor="middle" fontFamily="Josefin Sans, sans-serif" fontWeight="700" fontSize="25" letterSpacing=".5" fill="#fff">REIMAGINE</text></g><g><rect x="458.0" y="215" width="84" height="50" rx="14" fill="#000" /><text x="500" y="249" textAnchor="middle" fontFamily="Josefin Sans, sans-serif" fontWeight="700" fontSize="25" letterSpacing=".5" fill="#fff">DO</text></g><g><rect x="218.0" y="415" width="164" height="50" rx="14" fill="#000" /><text x="300" y="449" textAnchor="middle" fontFamily="Josefin Sans, sans-serif" fontWeight="700" fontSize="25" letterSpacing=".5" fill="#fff">UNLEARN</text></g><g><rect x="35.0" y="215" width="140" height="50" rx="14" fill="#000" /><text x="105" y="249" textAnchor="middle" fontFamily="Josefin Sans, sans-serif" fontWeight="700" fontSize="25" letterSpacing=".5" fill="#fff">EVOLVE</text></g></svg>
  )
}

export function Sundae(props: P) {
  return (
    <svg className="nw-jig" viewBox="0 0 360 210" width="300" height="175" style={{ position: 'absolute', left: '36px', bottom: 'calc(100% - 6px)', overflow: 'visible' }} aria-hidden="true" {...props}><g stroke="#000" strokeWidth="5" strokeLinejoin="round"><g transform="rotate(13 270 210)"><rect x="254" y="10" width="34" height="210" fill="#fff" /><rect x="254" y="20" width="34" height="22" fill="#FF6EBE" stroke="none" /><rect x="254" y="64" width="34" height="22" fill="#FF6EBE" stroke="none" /><rect x="254" y="108" width="34" height="22" fill="#FF6EBE" stroke="none" /><rect x="254" y="152" width="34" height="22" fill="#FF6EBE" stroke="none" /><rect x="254" y="196" width="34" height="22" fill="#FF6EBE" stroke="none" /><rect x="254" y="10" width="34" height="210" fill="none" /></g><path d="M20 214c-6-44 34-64 58-46 6-44 78-52 92-8 34-16 66 14 54 54z" fill="#FFFCF4" /><path d="M124 96c4-34 22-52 50-56" fill="none" strokeLinecap="round" /><circle cx="122" cy="116" r="30" fill="#EB1E50" /><circle cx="112" cy="106" r="7" fill="#fff" stroke="none" /></g></svg>
  )
}

export function Starburst(props: P) {
  return (
    <svg className="nw-spin" viewBox="0 0 200 200" width="210" height="210" aria-hidden="true" style={{ position: 'absolute', inset: '0' }} {...props}><polygon points="196.0,100.0 178.8,113.9 190.2,132.8 169.3,140.0 173.5,161.7 151.4,161.3 148.0,183.1 127.4,175.2 116.7,194.5 100.0,180.0 83.3,194.5 72.6,175.2 52.0,183.1 48.6,161.3 26.5,161.7 30.7,140.0 9.8,132.8 21.2,113.9 4.0,100.0 21.2,86.1 9.8,67.2 30.7,60.0 26.5,38.3 48.6,38.7 52.0,16.9 72.6,24.8 83.3,5.5 100.0,20.0 116.7,5.5 127.4,24.8 148.0,16.9 151.4,38.7 173.5,38.3 169.3,60.0 190.2,67.2 178.8,86.1" fill="#FFA9F8" /></svg>
  )
}

export function Sun1(props: P) {
  return (
    <svg viewBox="0 -16 120 102" width="100%" aria-hidden="true" {...props}><defs><clipPath id="hz1"><rect x="0" y="-40" width="120" height="118" /></clipPath></defs><g clipPath="url(#hz1)"><line x1="85.0" y1="74.5" x2="89.4" y2="74.5" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="81.7" y1="87.0" x2="85.5" y2="89.2" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="72.5" y1="96.2" x2="74.7" y2="100.0" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="60.0" y1="99.5" x2="60.0" y2="103.9" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="47.5" y1="96.2" x2="45.3" y2="100.0" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="38.3" y1="87.0" x2="34.5" y2="89.2" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="35.0" y1="74.5" x2="30.6" y2="74.5" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="38.3" y1="62.0" x2="34.5" y2="59.8" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="47.5" y1="52.8" x2="45.3" y2="49.0" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="60.0" y1="49.5" x2="60.0" y2="45.1" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="72.5" y1="52.8" x2="74.7" y2="49.0" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="81.7" y1="62.0" x2="85.5" y2="59.8" stroke="#000" strokeWidth="3" strokeLinecap="round" /><circle cx="60" cy="74.5" r="20" fill="#FFE16A" stroke="#000" strokeWidth="3" /></g><line x1="8" y1="78" x2="112" y2="78" stroke="#000" strokeWidth="3" strokeLinecap="round" /></svg>
  )
}

export function Sun2(props: P) {
  return (
    <svg viewBox="0 -16 120 102" width="100%" aria-hidden="true" {...props}><defs><clipPath id="hz2"><rect x="0" y="-40" width="120" height="118" /></clipPath></defs><g clipPath="url(#hz2)"><line x1="85.0" y1="67.0" x2="92.8" y2="67.0" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="81.7" y1="79.5" x2="88.4" y2="83.4" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="72.5" y1="88.7" x2="76.4" y2="95.4" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="60.0" y1="92.0" x2="60.0" y2="99.8" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="47.5" y1="88.7" x2="43.6" y2="95.4" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="38.3" y1="79.5" x2="31.6" y2="83.4" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="35.0" y1="67.0" x2="27.2" y2="67.0" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="38.3" y1="54.5" x2="31.6" y2="50.6" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="47.5" y1="45.3" x2="43.6" y2="38.6" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="60.0" y1="42.0" x2="60.0" y2="34.2" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="72.5" y1="45.3" x2="76.4" y2="38.6" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="81.7" y1="54.5" x2="88.4" y2="50.6" stroke="#000" strokeWidth="3" strokeLinecap="round" /><circle cx="60" cy="67.0" r="20" fill="#FFE16A" stroke="#000" strokeWidth="3" /></g><line x1="8" y1="78" x2="112" y2="78" stroke="#000" strokeWidth="3" strokeLinecap="round" /></svg>
  )
}

export function Sun3(props: P) {
  return (
    <svg viewBox="0 -16 120 102" width="100%" aria-hidden="true" {...props}><defs><clipPath id="hz3"><rect x="0" y="-40" width="120" height="118" /></clipPath></defs><g clipPath="url(#hz3)"><line x1="85.0" y1="59.5" x2="96.2" y2="59.5" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="81.7" y1="72.0" x2="91.4" y2="77.6" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="72.5" y1="81.2" x2="78.1" y2="90.9" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="60.0" y1="84.5" x2="60.0" y2="95.7" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="47.5" y1="81.2" x2="41.9" y2="90.9" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="38.3" y1="72.0" x2="28.6" y2="77.6" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="35.0" y1="59.5" x2="23.8" y2="59.5" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="38.3" y1="47.0" x2="28.6" y2="41.4" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="47.5" y1="37.8" x2="41.9" y2="28.1" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="60.0" y1="34.5" x2="60.0" y2="23.3" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="72.5" y1="37.8" x2="78.1" y2="28.1" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="81.7" y1="47.0" x2="91.4" y2="41.4" stroke="#000" strokeWidth="3" strokeLinecap="round" /><circle cx="60" cy="59.5" r="20" fill="#FFE16A" stroke="#000" strokeWidth="3" /></g><line x1="8" y1="78" x2="112" y2="78" stroke="#000" strokeWidth="3" strokeLinecap="round" /></svg>
  )
}

export function Sun4(props: P) {
  return (
    <svg viewBox="0 -16 120 102" width="100%" aria-hidden="true" {...props}><defs><clipPath id="hz4"><rect x="0" y="-40" width="120" height="118" /></clipPath></defs><g clipPath="url(#hz4)"><line x1="85.0" y1="52.0" x2="99.6" y2="52.0" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="81.7" y1="64.5" x2="94.3" y2="71.8" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="72.5" y1="73.7" x2="79.8" y2="86.3" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="60.0" y1="77.0" x2="60.0" y2="91.6" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="47.5" y1="73.7" x2="40.2" y2="86.3" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="38.3" y1="64.5" x2="25.7" y2="71.8" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="35.0" y1="52.0" x2="20.4" y2="52.0" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="38.3" y1="39.5" x2="25.7" y2="32.2" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="47.5" y1="30.3" x2="40.2" y2="17.7" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="60.0" y1="27.0" x2="60.0" y2="12.4" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="72.5" y1="30.3" x2="79.8" y2="17.7" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="81.7" y1="39.5" x2="94.3" y2="32.2" stroke="#000" strokeWidth="3" strokeLinecap="round" /><circle cx="60" cy="52.0" r="20" fill="#FFE16A" stroke="#000" strokeWidth="3" /></g><line x1="8" y1="78" x2="112" y2="78" stroke="#000" strokeWidth="3" strokeLinecap="round" /></svg>
  )
}

export function Sun5(props: P) {
  return (
    <svg viewBox="0 -16 120 102" width="100%" aria-hidden="true" {...props}><defs><clipPath id="hz5"><rect x="0" y="-40" width="120" height="118" /></clipPath></defs><g clipPath="url(#hz5)"><line x1="85.0" y1="44.5" x2="103.0" y2="44.5" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="81.7" y1="57.0" x2="97.2" y2="66.0" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="72.5" y1="66.2" x2="81.5" y2="81.7" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="60.0" y1="69.5" x2="60.0" y2="87.5" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="47.5" y1="66.2" x2="38.5" y2="81.7" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="38.3" y1="57.0" x2="22.8" y2="66.0" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="35.0" y1="44.5" x2="17.0" y2="44.5" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="38.3" y1="32.0" x2="22.8" y2="23.0" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="47.5" y1="22.8" x2="38.5" y2="7.3" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="60.0" y1="19.5" x2="60.0" y2="1.5" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="72.5" y1="22.8" x2="81.5" y2="7.3" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="81.7" y1="32.0" x2="97.2" y2="23.0" stroke="#000" strokeWidth="3" strokeLinecap="round" /><circle cx="60" cy="44.5" r="20" fill="#FFE16A" stroke="#000" strokeWidth="3" /></g><line x1="8" y1="78" x2="112" y2="78" stroke="#000" strokeWidth="3" strokeLinecap="round" /></svg>
  )
}

export function Sun6(props: P) {
  return (
    <svg viewBox="0 -16 120 102" width="100%" aria-hidden="true" {...props}><defs><clipPath id="hz6"><rect x="0" y="-40" width="120" height="118" /></clipPath></defs><g clipPath="url(#hz6)"><line x1="85.0" y1="37.0" x2="106.4" y2="37.0" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="81.7" y1="49.5" x2="100.2" y2="60.2" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="72.5" y1="58.7" x2="83.2" y2="77.2" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="60.0" y1="62.0" x2="60.0" y2="83.4" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="47.5" y1="58.7" x2="36.8" y2="77.2" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="38.3" y1="49.5" x2="19.8" y2="60.2" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="35.0" y1="37.0" x2="13.6" y2="37.0" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="38.3" y1="24.5" x2="19.8" y2="13.8" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="47.5" y1="15.3" x2="36.8" y2="-3.2" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="60.0" y1="12.0" x2="60.0" y2="-9.4" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="72.5" y1="15.3" x2="83.2" y2="-3.2" stroke="#000" strokeWidth="3" strokeLinecap="round" /><line x1="81.7" y1="24.5" x2="100.2" y2="13.8" stroke="#000" strokeWidth="3" strokeLinecap="round" /><circle cx="60" cy="37.0" r="20" fill="#FFE16A" stroke="#000" strokeWidth="3" /></g><line x1="8" y1="78" x2="112" y2="78" stroke="#000" strokeWidth="3" strokeLinecap="round" /></svg>
  )
}

export function SunBullet(props: P) {
  return (
    <svg viewBox="0 0 32 32" width="28" height="28" style={{ flex: 'none' }} aria-hidden="true" {...props}><g stroke="#000" strokeWidth="2.500" strokeLinecap="round"><line x1="26.5" y1="16.0" x2="30.0" y2="16.0" /><line x1="23.4" y1="23.4" x2="25.9" y2="25.9" /><line x1="16.0" y1="26.5" x2="16.0" y2="30.0" /><line x1="8.6" y1="23.4" x2="6.1" y2="25.9" /><line x1="5.5" y1="16.0" x2="2.0" y2="16.0" /><line x1="8.6" y1="8.6" x2="6.1" y2="6.1" /><line x1="16.0" y1="5.5" x2="16.0" y2="2.0" /><line x1="23.4" y1="8.6" x2="25.9" y2="6.1" /><circle cx="16" cy="16" r="6.500" fill="#FFE16A" /></g></svg>
  )
}

export const WEEK_SUNS = [Sun1, Sun2, Sun3, Sun4, Sun5, Sun6]

export function GooFilter() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true"><defs><filter id="nw-goo" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b" /><feColorMatrix in="b" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 22 -10" result="g" /><feComposite in="SourceGraphic" in2="g" operator="atop" /></filter></defs></svg>
  )
}
