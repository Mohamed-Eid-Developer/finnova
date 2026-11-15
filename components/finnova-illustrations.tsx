import type { SVGProps } from 'react'

type IllustrationProps = SVGProps<SVGSVGElement> & { rtl?: boolean }

export function HeroIllustration({ rtl = false, ...props }: IllustrationProps) {
  return (
    <svg viewBox="0 0 720 620" role="img" aria-label={rtl ? 'متعلّم يسير نحو فرص جديدة' : 'A learner following a winding path toward new opportunities'} {...props}>
      <defs>
        <linearGradient id="hero-meadow" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#F7F3DF"/><stop offset="1" stopColor="#DCEEE2"/></linearGradient>
        <linearGradient id="hero-path" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#FFFDF7"/><stop offset="1" stopColor="#F5EACD"/></linearGradient>
        <filter id="hero-shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#45685A" floodOpacity=".13"/></filter>
      </defs>
      <rect x="12" y="10" width="696" height="600" rx="40" fill="url(#hero-meadow)"/>
      <path d="M12 442Q103 348 194 408T372 403Q500 344 708 412V570Q708 610 668 610H52Q12 610 12 570Z" fill="#C6E0CB"/>
      <path d="M12 500Q112 408 246 468T482 443Q608 408 708 470V570Q708 610 668 610H52Q12 610 12 570Z" fill="#A9D1B8"/>
      <path d="M383 610C416 548 507 532 555 481C600 431 558 385 482 379C389 371 291 421 261 364C230 305 313 258 407 244" fill="none" stroke="#FFFDF7" strokeWidth="78" strokeLinecap="round"/>
      <path d="M383 610C416 548 507 532 555 481C600 431 558 385 482 379C389 371 291 421 261 364C230 305 313 258 407 244" fill="none" stroke="#E7D9B7" strokeWidth="2" strokeDasharray="5 12" strokeLinecap="round"/>
      <circle cx="530" cy="163" r="72" fill="#F6D77A"/>
      <circle cx="530" cy="163" r="92" fill="none" stroke="#F6D77A" strokeOpacity=".3" strokeWidth="2"/>
      <path d="M458 159A72 72 0 0 1 548 93" fill="none" stroke="#FFF8DD" strokeWidth="3" strokeLinecap="round"/>
      <path d="M100 226C170 124 325 106 438 152M73 252C144 151 297 137 398 173" fill="none" stroke="#8BBDA5" strokeOpacity=".46" strokeWidth="2"/>
      <path d="M114 215C181 181 219 156 259 124" fill="none" stroke="#8BBDA5" strokeOpacity=".46" strokeWidth="2" strokeDasharray="4 8"/>
      <g filter="url(#hero-shadow)" transform="rotate(-8 350 408)">
        <path d="M323 408C323 391 337 377 354 377C371 377 385 391 385 408V480H323Z" fill="#F4A340"/>
        <circle cx="354" cy="362" r="21" fill="#B96F4D"/>
        <path d="M333 478L321 535Q318 550 331 553Q344 556 349 543L363 491" fill="#303B39"/>
        <path d="M365 478L384 528Q389 542 402 537Q415 532 407 518L389 476" fill="#303B39"/>
        <path d="M324 416L306 448" stroke="#F4A340" strokeWidth="13" strokeLinecap="round"/>
        <path d="M383 414L402 439" stroke="#F4A340" strokeWidth="13" strokeLinecap="round"/>
        <path d="M336 344Q354 328 371 345" fill="none" stroke="#303B39" strokeWidth="5" strokeLinecap="round"/>
      </g>
      <g transform="translate(114 125)" filter="url(#hero-shadow)">
        <rect width="104" height="78" rx="18" fill="#fff"/>
        <rect x="17" y="15" width="32" height="32" rx="10" fill="#EAF4EF"/>
        <path d="M27 38V26L33 21L39 26V38M25 31H41M30 38V33H36V38" fill="none" stroke="#4BAE9B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18 59H58M18 66H43" stroke="#DCE7DF" strokeWidth="4" strokeLinecap="round"/>
        <circle cx="78" cy="25" r="5" fill="#F6D77A"/><circle cx="78" cy="42" r="5" fill="#F4A340"/>
      </g>
      <g transform="translate(508 277)" filter="url(#hero-shadow)">
        <rect width="130" height="82" rx="19" fill="#fff"/>
        <circle cx="31" cy="31" r="16" fill="#FFF1DB"/>
        <path d="M24 36L30 30L34 33L40 25" fill="none" stroke="#E59A3D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M23 53H108M23 63H84" stroke="#E3EBE5" strokeWidth="5" strokeLinecap="round"/>
        <circle cx="104" cy="21" r="4" fill="#4BAE9B"/><circle cx="117" cy="21" r="4" fill="#F6D77A"/>
      </g>
      <g transform="translate(446 74)">
        <circle cx="25" cy="25" r="24" fill="#fff" stroke="#E5EDE5" strokeWidth="2"/>
        <path d="M25 11L28.5 21.5L39 25L28.5 28.5L25 39L21.5 28.5L11 25L21.5 21.5Z" fill="#4BAE9B"/>
        <circle cx="53" cy="9" r="5" fill="#F4A340"/><circle cx="-2" cy="50" r="3" fill="#F6D77A"/>
      </g>
      <g transform="translate(582 395)">
        <path d="M5 48C-2 34 7 20 18 22C20 7 38 5 43 20C57 13 68 26 62 39C77 48 66 63 52 62H18C8 62 1 56 5 48Z" fill="#EAF4EF"/>
        <path d="M33 59V35M33 45L23 37M33 50L43 40" stroke="#6C9F7A" strokeWidth="3" strokeLinecap="round"/>
        <path d="M23 37Q22 31 17 32Q17 38 23 37ZM43 40Q46 34 51 36Q50 42 43 40Z" fill="#7BAE82"/>
      </g>
      <g fill="#fff" opacity=".9"><circle cx="274" cy="133" r="4"/><circle cx="302" cy="111" r="3"/><circle cx="585" cy="217" r="4"/><circle cx="482" cy="404" r="3"/><circle cx="190" cy="306" r="4"/></g>
      <path d="M61 469Q77 443 93 469M86 471Q98 448 111 467M611 503Q625 476 641 501M635 505Q649 482 664 501" fill="none" stroke="#6D9E7C" strokeWidth="4" strokeLinecap="round"/>
      <path d="M75 470V448M100 470V451M626 505V481M650 505V486" stroke="#6D9E7C" strokeWidth="3" strokeLinecap="round"/>
    </svg>
  )
}

export function KidsJourneyIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 520 300" role="img" aria-label="A child exploring a garden of learning and discovery" {...props}>
      <defs><linearGradient id="kids-sky" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#F8F4D9"/><stop offset="1" stopColor="#DDEEDB"/></linearGradient><filter id="kids-shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#527257" floodOpacity=".15"/></filter></defs>
      <rect width="520" height="300" rx="28" fill="url(#kids-sky)"/>
      <circle cx="407" cy="67" r="38" fill="#F6D77A"/><circle cx="407" cy="67" r="51" fill="none" stroke="#F6D77A" strokeOpacity=".35" strokeWidth="2"/>
      <path d="M0 207Q91 148 181 205T363 192Q453 163 520 208V300H0Z" fill="#B9D8AD"/>
      <path d="M0 246Q103 194 216 238T418 232Q478 220 520 246V300H0Z" fill="#8FBC91"/>
      <path d="M170 300C192 261 276 251 284 217C292 184 236 174 213 145" fill="none" stroke="#FFFDF6" strokeWidth="35" strokeLinecap="round"/>
      <path d="M170 300C192 261 276 251 284 217C292 184 236 174 213 145" fill="none" stroke="#E7D7B2" strokeWidth="1.5" strokeDasharray="4 7"/>
      <g transform="translate(75 104)"><path d="M35 92V54" stroke="#8C6545" strokeWidth="12" strokeLinecap="round"/><circle cx="34" cy="41" r="32" fill="#8DBA8A"/><circle cx="12" cy="55" r="20" fill="#A9CC91"/><circle cx="55" cy="59" r="22" fill="#79A97D"/><circle cx="34" cy="17" r="17" fill="#B9D58E"/><path d="M26 92L16 104M43 92L52 105" stroke="#65926F" strokeWidth="4" strokeLinecap="round"/></g>
      <g transform="translate(221 88)" filter="url(#kids-shadow)"><circle cx="28" cy="16" r="14" fill="#B97251"/><path d="M16 34Q28 27 40 36L47 81H8Z" fill="#F4A340"/><path d="M13 79L8 117M39 79L52 112" stroke="#303B39" strokeWidth="11" strokeLinecap="round"/><path d="M12 42L-2 67M40 42L57 55" stroke="#F4A340" strokeWidth="8" strokeLinecap="round"/><path d="M13 5Q26 -7 42 7" fill="none" stroke="#303B39" strokeWidth="5" strokeLinecap="round"/></g>
      <g transform="translate(337 139)" filter="url(#kids-shadow)"><rect width="112" height="83" rx="15" fill="#fff"/><rect x="13" y="12" width="86" height="48" rx="8" fill="#EFF6E8"/><path d="M22 50L42 32L56 42L73 23L91 37" fill="none" stroke="#79AB79" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/><circle cx="31" cy="25" r="6" fill="#F6D77A"/><path d="M24 71H87" stroke="#D9E7D6" strokeWidth="5" strokeLinecap="round"/></g>
      <g transform="translate(376 28)"><circle cx="18" cy="18" r="17" fill="#fff"/><path d="M18 7L21 15L29 18L21 21L18 29L15 21L7 18L15 15Z" fill="#E9A044"/><circle cx="51" cy="38" r="4" fill="#4BAE9B"/><circle cx="-10" cy="50" r="3" fill="#F4A340"/></g>
      <g transform="translate(27 188)" fill="none" stroke="#5E9B75" strokeWidth="3" strokeLinecap="round"><path d="M14 58V20M14 39L2 29M14 47L27 34M43 58V33M43 45L34 38M43 51L53 41"/><path d="M2 29Q1 22 -6 23Q-5 31 2 29ZM27 34Q34 28 39 33Q34 39 27 34ZM34 38Q29 31 24 34Q27 41 34 38ZM53 41Q59 35 64 40Q59 47 53 41Z" fill="#81B384" stroke="none"/></g>
      <g fill="#fff" opacity=".95"><path d="M155 49L158 58L167 61L158 64L155 73L152 64L143 61L152 58Z"/><circle cx="289" cy="52" r="4"/><circle cx="328" cy="90" r="3"/><circle cx="473" cy="113" r="4"/></g>
      <path d="M299 251H463" stroke="#6F9F78" strokeOpacity=".5" strokeWidth="2" strokeDasharray="4 8"/>
    </svg>
  )
}

export function StudentsJourneyIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 520 300" role="img" aria-label="A student planning a path toward future opportunities" {...props}>
      <defs><linearGradient id="students-sky" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#E2F1EA"/><stop offset="1" stopColor="#D7ECE8"/></linearGradient><filter id="students-shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#41645B" floodOpacity=".14"/></filter></defs>
      <rect width="520" height="300" rx="28" fill="url(#students-sky)"/>
      <circle cx="422" cy="67" r="37" fill="#F4A340"/><circle cx="422" cy="67" r="52" fill="none" stroke="#F4A340" strokeOpacity=".24" strokeWidth="2"/>
      <path d="M0 200L80 144L142 190L224 119L304 190L385 139L520 209V300H0Z" fill="#B7D9CD"/>
      <path d="M0 237Q99 199 200 238T397 229Q472 211 520 238V300H0Z" fill="#7FB9A4"/>
      <path d="M218 300C241 263 314 249 330 220C347 189 306 171 294 139C283 108 326 97 352 89" fill="none" stroke="#FFFDF7" strokeWidth="34" strokeLinecap="round"/>
      <path d="M218 300C241 263 314 249 330 220C347 189 306 171 294 139C283 108 326 97 352 89" fill="none" stroke="#D9C69E" strokeWidth="1.5" strokeDasharray="4 7"/>
      <g transform="translate(235 109)" filter="url(#students-shadow)"><circle cx="31" cy="15" r="15" fill="#B97251"/><path d="M18 34Q31 27 44 36L51 82H10Z" fill="#4BAE9B"/><path d="M15 80L10 118M43 80L58 113" stroke="#303B39" strokeWidth="11" strokeLinecap="round"/><path d="M15 43L0 65M45 42L61 57" stroke="#4BAE9B" strokeWidth="8" strokeLinecap="round"/><path d="M17 5Q30 -7 46 7" fill="none" stroke="#303B39" strokeWidth="5" strokeLinecap="round"/></g>
      <g transform="translate(53 134)" filter="url(#students-shadow)"><rect width="118" height="94" rx="16" fill="#fff"/><path d="M17 24Q38 15 59 27V75Q38 64 17 73ZM59 27Q80 15 101 24V73Q80 64 59 75Z" fill="#F5F6EB" stroke="#A7CFC0" strokeWidth="2" strokeLinejoin="round"/><path d="M28 37H48M28 46H48M70 37H90M70 46H90" stroke="#9BC8B8" strokeWidth="3" strokeLinecap="round"/><path d="M59 27V75" stroke="#4BAE9B" strokeWidth="2"/></g>
      <g transform="translate(360 123)" filter="url(#students-shadow)"><rect width="124" height="86" rx="16" fill="#fff"/><rect x="14" y="13" width="96" height="57" rx="9" fill="#F3F8F4"/><path d="M25 57L43 43L56 49L76 28L98 42" fill="none" stroke="#4BAE9B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><circle cx="98" cy="27" r="6" fill="#F6D77A"/><path d="M24 76H78" stroke="#DDEAE3" strokeWidth="4" strokeLinecap="round"/></g>
      <g transform="translate(342 30)" fill="none" stroke="#4BAE9B" strokeWidth="2"><circle cx="22" cy="22" r="17"/><circle cx="22" cy="22" r="10"/><circle cx="22" cy="22" r="3" fill="#F4A340" stroke="none"/><path d="M22 0V8M44 22H36M22 44V36M0 22H8" strokeLinecap="round"/><path d="M55 14L58 22L66 25L58 28L55 36L52 28L44 25L52 22Z" fill="#F6D77A" stroke="none"/></g>
      <g transform="translate(24 77)" fill="none" stroke="#5E9E89" strokeWidth="3" strokeLinecap="round"><path d="M24 48V7M24 23L12 12M24 34L37 20"/><path d="M12 12Q5 7 1 12Q5 20 12 12ZM37 20Q44 15 49 20Q44 27 37 20Z" fill="#86BEA4" stroke="none"/><circle cx="5" cy="56" r="3" fill="#F4A340" stroke="none"/></g>
      <g fill="#fff"><circle cx="198" cy="45" r="4"/><circle cx="273" cy="60" r="3"/><circle cx="489" cy="98" r="4"/></g>
      <path d="M358 250H479" stroke="#498F7A" strokeOpacity=".48" strokeWidth="2" strokeDasharray="4 8"/>
    </svg>
  )
}
