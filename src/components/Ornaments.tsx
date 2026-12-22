export function Ornament({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`ornament ${dark ? "ornament-dark" : ""}`} aria-hidden="true">
      <span />
      <svg viewBox="0 0 86 22" fill="none"><path d="M2 11H29C35 11 34 3 40 3C45 3 45 11 43 11C41 11 41 19 46 19C52 19 51 11 57 11H84" stroke="currentColor" strokeWidth="1" /><path d="M39 11L43 7L47 11L43 15L39 11Z" fill="currentColor" /></svg>
      <span />
    </div>
  );
}

export function Stars({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 180 120" fill="none" aria-hidden="true">
      <path d="M16 92L51 57L89 71L124 24L161 42" stroke="currentColor" strokeOpacity=".45" strokeWidth=".8" strokeDasharray="3 5" />
      {[[16,92],[51,57],[89,71],[124,24],[161,42]].map(([x,y], index) => <path key={index} d={`M${x} ${Number(y)-5}L${Number(x)+1.5} ${Number(y)-1.5}L${Number(x)+5} ${y}L${Number(x)+1.5} ${Number(y)+1.5}L${x} ${Number(y)+5}L${Number(x)-1.5} ${Number(y)+1.5}L${Number(x)-5} ${y}L${Number(x)-1.5} ${Number(y)-1.5}Z`} fill="currentColor" />)}
    </svg>
  );
}

export function ServiceIcon({ id }: { id: string }) {
  const common = { stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  return (
    <svg viewBox="0 0 120 120" className="service-icon" aria-hidden="true">
      {id === "localization" && <><path d="M60 33C47 24 29 24 16 29V91C31 85 47 87 60 96C73 87 89 85 104 91V29C91 24 73 24 60 33V96Z" {...common}/><path d="M25 43C35 40 44 42 51 46M25 54C35 51 44 53 51 57M69 46C78 41 87 40 96 43M69 57C78 52 87 51 96 54M60 33V96" {...common}/><path d="M75 68C84 65 91 67 96 70M25 68C34 65 43 67 51 72" {...common}/></>}
      {id === "review" && <><path d="M27 95C46 80 60 57 83 20C87 14 97 16 96 24C93 51 72 80 34 99L27 95Z" {...common}/><path d="M35 91L83 28M47 74L38 64M56 62L47 52M66 49L57 40M46 75L59 79M56 62L69 66" {...common}/><circle cx="35" cy="34" r="17" {...common}/><path d="M47 46L57 56" {...common}/></>}
      {id === "lqa" && <><circle cx="60" cy="58" r="37" {...common}/><circle cx="60" cy="58" r="29" {...common}/><path d="M60 36V42M60 74V80M38 58H44M76 58H82M60 58L60 42M60 58L74 66" {...common}/><path d="M48 18H72M60 18V22M45 95H75M52 88L48 98M68 88L72 98" {...common}/><circle cx="60" cy="58" r="3" fill="currentColor"/></>}
      {id === "cultural" && <><path d="M60 13C83 13 96 31 91 62C86 92 74 105 60 105C46 105 34 92 29 62C24 31 37 13 60 13Z" {...common}/><path d="M60 21C76 21 85 36 81 60C77 83 70 94 60 94C50 94 43 83 39 60C35 36 44 21 60 21Z" {...common}/><path d="M46 53C52 47 57 49 60 55C64 47 70 47 75 52M50 69C57 74 64 74 70 68" {...common}/><path d="M19 38L24 32L29 38L24 44L19 38Z" fill="currentColor"/></>}
      {id === "technical" && <><circle cx="43" cy="39" r="18" {...common}/><circle cx="43" cy="39" r="7" {...common}/><path d="M56 52L91 87M79 75L87 67M85 81L94 72M91 87L86 94M91 87L99 84" {...common}/><path d="M28 75H61V101H28V75ZM34 75V66C34 53 55 53 55 66V75" {...common}/><path d="M44 84V92" {...common}/></>}
    </svg>
  );
}

export function ProjectCover({ variant, title }: { variant: "narrative" | "ui" | "lqa"; title: string }) {
  return (
    <svg className={`project-cover project-cover-${variant}`} viewBox="0 0 640 420" role="img" aria-label={title}>
      <rect width="640" height="420" className="cover-bg" />
      <g className="cover-stars" fill="currentColor"><circle cx="75" cy="65" r="2"/><circle cx="558" cy="82" r="2"/><circle cx="490" cy="42" r="1.5"/><path d="M125 107L128 114L135 117L128 120L125 127L122 120L115 117L122 114Z"/><path d="M532 158L535 165L542 168L535 171L532 178L529 171L522 168L529 165Z"/></g>
      {variant === "narrative" && <g fill="none" stroke="currentColor" strokeWidth="2"><path d="M162 350V170C162 84 234 47 320 47C406 47 478 84 478 170V350"/><path d="M183 350V174C183 105 242 72 320 72C398 72 457 105 457 174V350"/><path d="M213 350V190C213 138 258 103 320 103C382 103 427 138 427 190V350"/><path d="M213 350L320 267L427 350M242 350L320 293L398 350"/><path d="M125 350H515M97 371H543"/><path d="M320 102V267M243 145L320 267L397 145" strokeOpacity=".28"/><path d="M303 254C285 245 287 220 302 211C312 205 324 207 332 210C327 196 332 186 338 190C344 195 340 205 339 213C348 201 354 194 359 199C364 207 351 219 345 225C354 239 347 252 337 257"/><path d="M326 259C326 253 331 250 336 250C341 250 346 253 346 259C346 263 344 265 341 267L344 280H328L331 267C328 265 326 263 326 259Z" fill="currentColor"/></g>}
      {variant === "ui" && <g fill="none" stroke="currentColor" strokeWidth="2"><path d="M106 76H534V348H106V76Z"/><path d="M106 113H534M130 139H270M130 159H231"/><rect x="130" y="197" width="148" height="49" rx="2"/><rect x="130" y="266" width="148" height="49" rx="2"/><path d="M153 222H254M153 290H236"/><path d="M335 137H493V315H335V137Z"/><path d="M357 160H471V243H357V160Z"/><path d="M380 270H447M371 291H456"/><path d="M370 223C379 195 399 179 414 179C429 179 449 195 458 223M414 180V239"/><circle cx="414" cy="204" r="9"/><path d="M319 54L327 62L319 70L311 62L319 54Z" fill="currentColor"/></g>}
      {variant === "lqa" && <g fill="none" stroke="currentColor" strokeWidth="2"><circle cx="309" cy="204" r="127"/><circle cx="309" cy="204" r="105"/><path d="M309 99V118M309 290V309M204 204H223M395 204H414M309 204V136M309 204L365 237"/><circle cx="309" cy="204" r="6" fill="currentColor"/><circle cx="459" cy="278" r="62" className="cover-accent-fill"/><circle cx="459" cy="278" r="49"/><path d="M496 321L540 365M438 278H480M459 257V299"/><path d="M151 340H280M151 358H248M151 323H219"/></g>}
      <path d="M28 28H74M28 28V74M612 28H566M612 28V74M28 392H74M28 392V346M612 392H566M612 392V346" stroke="currentColor" strokeOpacity=".45" fill="none"/>
    </svg>
  );
}
