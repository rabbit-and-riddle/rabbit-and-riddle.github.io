import { Stars } from "./Ornaments";

export function WonderlandIllustration({ label }: { label: string }) {
  return (
    <div className="wonderland-scene">
      <Stars className="hero-constellation" />
      <svg viewBox="0 0 560 660" role="img" aria-label={label} className="wonderland-svg">
        <defs>
          <radialGradient id="doorLight" cx="50%" cy="42%" r="64%"><stop offset="0" stopColor="var(--wonderland-light)" stopOpacity=".28"/><stop offset="1" stopColor="var(--wonderland-light)" stopOpacity="0"/></radialGradient>
          <linearGradient id="doorInside" x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--wonderland-deep)"/><stop offset="1" stopColor="var(--wonderland-ink)"/></linearGradient>
        </defs>
        <ellipse cx="292" cy="308" rx="242" ry="285" fill="url(#doorLight)"/>
        <g className="scene-orbit" fill="none" stroke="currentColor" strokeOpacity=".3"><ellipse cx="280" cy="320" rx="246" ry="282" strokeDasharray="2 9"/><ellipse cx="280" cy="320" rx="218" ry="260"/></g>
        <g className="scene-door" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M141 570V255C141 124 208 69 280 69C352 69 419 124 419 255V570"/>
          <path d="M158 570V258C158 143 216 89 280 89C344 89 402 143 402 258V570"/>
          <path d="M177 570V264C177 163 226 111 280 111C334 111 383 163 383 264V570" fill="url(#doorInside)"/>
          <path d="M130 570H430M116 588H444M100 607H460"/>
          <path d="M141 255H177M383 255H419M146 209H182M378 209H414M167 158H197M363 158H393" strokeOpacity=".55"/>
          <path d="M267 68L280 48L293 68L280 88L267 68Z" fill="currentColor" fillOpacity=".12"/>
        </g>
        <g className="scene-maze" fill="none" stroke="currentColor" strokeOpacity=".24" strokeWidth="1.4"><path d="M199 535V291C199 192 237 140 280 140C323 140 361 192 361 291V535H319V332C319 299 307 280 280 280C253 280 241 299 241 332V535H199Z"/><path d="M214 513H340M214 488H320M241 461H340M241 435H319M241 409H340M241 383H319M241 357H340"/></g>
        <g className="scene-rabbit" fill="var(--wonderland-rabbit)">
          <path d="M264 488C246 480 240 459 247 442C251 432 259 425 270 422C263 405 259 376 267 361C270 355 275 357 277 364C281 378 278 404 280 416C286 400 289 372 299 364C304 360 308 365 306 373C303 390 294 410 291 424C305 432 313 447 309 462C306 477 291 487 276 490Z"/>
          <circle cx="293" cy="440" r="2.7" fill="var(--wonderland-ink)"/>
          <path d="M253 480C240 485 232 495 233 502C247 502 258 496 264 488Z"/>
          <circle cx="313" cy="475" r="10"/>
        </g>
        <g className="scene-key" fill="none" stroke="var(--wonderland-gold)" strokeWidth="2"><path d="M405 85V173"/><circle cx="405" cy="192" r="18"/><circle cx="405" cy="192" r="8"/><path d="M405 210V274M405 256H418M405 268H414"/><path d="M397 83L405 73L413 83L405 93L397 83Z"/></g>
        <g className="scene-clock" fill="none" stroke="currentColor" strokeOpacity=".62"><circle cx="100" cy="185" r="48"/><circle cx="100" cy="185" r="40"/><path d="M100 149V157M100 213V221M64 185H72M128 185H136M100 185V160M100 185L119 197"/><circle cx="100" cy="185" r="3" fill="currentColor"/></g>
        <g fill="currentColor"><path d="M469 358L472 367L481 370L472 373L469 382L466 373L457 370L466 367Z"/><path d="M92 394L94 400L100 402L94 404L92 410L90 404L84 402L90 400Z"/><circle cx="461" cy="128" r="2"/><circle cx="85" cy="296" r="2"/></g>
        <g className="scene-flora" fill="none" stroke="currentColor" strokeOpacity=".5"><path d="M72 607C74 565 63 544 47 525M72 607C88 568 98 549 119 535M73 580C49 570 35 570 23 574M77 570C97 557 112 557 127 561M468 607C465 566 475 544 492 525M468 607C452 568 442 549 421 535"/><path d="M43 524C56 523 63 531 63 542C51 542 44 536 43 524ZM117 532C105 530 96 537 94 548C106 550 115 544 117 532ZM494 523C481 522 474 530 474 541C486 541 493 535 494 523Z"/></g>
      </svg>
      <span className="scene-caption">EST. IN IMAGINATION · NO. 01</span>
    </div>
  );
}
