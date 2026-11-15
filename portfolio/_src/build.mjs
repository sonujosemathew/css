// Static site generator for the portfolio. No dependencies.
//   node _src/build.mjs
// Reads _src/content/content.json + the templates below and writes the
// deployable pages next to ../assets (index.html, work/<id>/index.html).
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SRC = dirname(fileURLToPath(import.meta.url));
const OUT = join(SRC, "..");
const C = JSON.parse(readFileSync(join(SRC, "content/content.json"), "utf8"));

const SITE = {
  name: "Sonu Jose Mathew",
  role: "Lead Product Designer",
  email: "sonujosemathew@gmail.com",
  tel: "+971566070277",
  linkedin: "https://www.linkedin.com/in/sonu-jose-mathew",
  whatsapp: "https://wa.me/971566070277",
  resume: "Sonu-Jose-Mathew-Resume.pdf",
  url: "https://sonujose.com/",
};

/* ---------- icons ---------- */
const I = {
  arrow: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10"/><path d="m9 4 4 4-4 4"/></svg>`,
  out: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5"/><path d="M5.5 4.5h6v6"/></svg>`,
  down: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3v10"/><path d="m4 9 4 4 4-4"/></svg>`,
  back: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8H3"/><path d="m7 4-4 4 4 4"/></svg>`,
  plus: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M8 3.5v9"/><path d="M3.5 8h9"/></svg>`,
  mail: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3.5" width="12" height="9" rx="2"/><path d="m2.5 5 5.5 4 5.5-4"/></svg>`,
  phone: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.6 2.5H3.9c-.8 0-1.4.6-1.4 1.4 0 5.3 4.3 9.6 9.6 9.6.8 0 1.4-.6 1.4-1.4v-1.6l-2.8-1.2-1.1 1.4a6.5 6.5 0 0 1-3.300-3.300l1.400-1.100z"/></svg>`,
  wa: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.300 13.700l.8-2.900a5.800 5.800 0 1 1 2.200 2.100z"/><path d="M6 5.800c0 2.300 1.900 4.200 4.200 4.200"/></svg>`,
  sun: `<svg class="i-sun" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="8" r="2.800"/><path d="M8 1.500v1.500M8 13v1.500M1.500 8H3M13 8h1.500M3.400 3.400l1.100 1.100M11.500 11.500l1.100 1.100M3.400 12.600l1.100-1.100M11.500 4.500l1.100-1.100"/></svg>`,
  moon: `<svg class="i-moon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.500 9.800A5.800 5.800 0 0 1 6.200 2.500a5.800 5.800 0 1 0 7.300 7.300z"/></svg>`,
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/* ---------- shared chrome ---------- */
function head({ title, desc, R, path, theme = "", image = "og.jpg" }) {
  const A = R + "assets/";
  return `<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="author" content="${SITE.name}">
<link rel="canonical" href="${SITE.url}${path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE.url}${path}">
<meta property="og:image" content="${SITE.url}assets/img/${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#060608">
<link rel="icon" href="${A}favicon.svg" type="image/svg+xml">
<link rel="preload" href="${A}fonts/bricolage.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${A}fonts/geist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${A}styles.css">
<script>
(function(){var t=null;try{t=localStorage.getItem("sjm-theme")}catch(e){}
if(t!=="light"&&t!=="dark")t="dark";var d=document.documentElement;d.setAttribute("data-theme",t);d.classList.add("js")})();
</script>
</head>
<body class="${theme}">
<a class="skip" href="#main">Skip to content</a>`;
}

function nav({ R, current = "" }) {
  const A = R + "assets/";
  const home = R || "./";
  const link = (href, label, key) =>
    `<a href="${href}"${current === key ? ' aria-current="page"' : ""} data-nav="${key}"><span>${label}</span></a>`;
  return `
<header class="nav" id="nav">
  <div class="nav__in">
    <a class="nav__brand" href="${home}" aria-label="${SITE.name}, home"><b>Sonu Jose Mathew</b><i aria-hidden="true">Lead Product Designer</i></a>
    <nav class="nav__links" id="navLinks" aria-label="Primary">
      ${link(home + "#work", "Work", "work")}
      ${link(home + "#about", "About", "about")}
      ${link(home + "#contact", "Contact", "contact")}
      <a href="${A}${SITE.resume}" download><span>Résumé</span></a>
      <a href="${SITE.linkedin}" target="_blank" rel="noopener"><span>LinkedIn</span>${I.out}</a>
    </nav>
    <div class="nav__end">
      <button class="theme" type="button" aria-label="Switch theme">${I.sun}${I.moon}</button>
      <a class="btn btn--sm btn--accent nav__cta" href="${home}#contact">Let’s talk</a>
      <button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="navLinks" aria-label="Menu"><i></i><i></i></button>
    </div>
  </div>
</header>
<div class="progress" aria-hidden="true"><i></i></div>`;
}

function contact({ R }) {
  const A = R + "assets/";
  const home = R || "./";
  return `
<footer class="foot" id="contact">
  <div class="wrap">
    <div class="cta" data-r>
      <p class="status"><i></i>Open to work</p>
      <h2 class="cta__h"><span>Have a role, a project or an ambitious idea?</span> <em>Let’s talk.</em></h2>
      <p class="cta__p">Every good product starts with a conversation. <b>Let’s begin there.</b></p>
      <div class="cta__row">
        <a class="btn btn--accent btn--lg" href="mailto:${SITE.email}?subject=Let%E2%80%99s%20talk">Email me <i>${I.mail}</i></a>
        <a class="btn btn--ghost btn--lg" href="tel:${SITE.tel}">Call me <i>${I.phone}</i></a>
        <a class="btn btn--ghost btn--lg" href="${SITE.whatsapp}" target="_blank" rel="noopener">WhatsApp <i>${I.wa}</i></a>
      </div>
    </div>
    <div class="foot__grid">
      <div>
        <h3 class="lbl">Index</h3>
        <a href="${home}#work">Work</a>
        <a href="${home}#more">More work</a>
        <a href="${home}#about">About me</a>
        <a href="${A}${SITE.resume}" download>Résumé</a>
      </div>
      <div>
        <h3 class="lbl">Connect</h3>
        <a href="${SITE.linkedin}" target="_blank" rel="noopener">LinkedIn ${I.out}</a>
        <a href="mailto:${SITE.email}">Email ${I.out}</a>
        <a href="tel:${SITE.tel}">Phone ${I.out}</a>
        <a href="${SITE.whatsapp}" target="_blank" rel="noopener">WhatsApp ${I.out}</a>
      </div>
      <div>
        <h3 class="lbl">Based in</h3>
        <p>Dubai, UAE</p>
        <p class="foot__dim" data-clock>GMT+4</p>
      </div>
      <div>
        <h3 class="lbl">Colophon</h3>
        <p class="foot__dim">Human taste, AI assist. Vibe coded with Claude + ChatGPT.</p>
      </div>
    </div>
    <div class="foot__mark" aria-hidden="true">
      <img class="on-dark" src="${A}img/mark-wide-paper.svg" alt="" width="5547" height="448" loading="lazy">
      <img class="on-light" src="${A}img/mark-wide-ink.svg" alt="" width="5547" height="448" loading="lazy">
    </div>
    <div class="foot__base">
      <span>© <span data-year>2026</span> Sonu Jose Mathew. All rights reserved.</span>
      <a href="#top">Back to top ↑</a>
    </div>
  </div>
</footer>
<dialog class="lb" id="lb" aria-label="Image viewer">
  <div class="lb__head"><p id="lbCap"></p><button class="lb__x" type="button" aria-label="Close">×</button></div>
  <div class="lb__body"><img id="lbImg" alt=""></div>
</dialog>
<script src="${A}main.js" defer></script>
</body>
</html>
`;
}

/* ---------- home ---------- */
const WALL = [
  ["show-09", "sal-k-welcome", "show-06", "sr-home", "show-13", "show-01"],
  ["hero-home", "show-04", "sal-k-category", "show-10", "sr-detail", "show-15"],
  ["show-03", "sal-k-scan", "show-12", "show-16", "sal-k-summary", "show-02"],
];
const KIOSK = (n) => n.startsWith("sal-k");

const PROJECTS = [
  {
    id: "exscape", n: "01", tag: "Gaming", title: "Exscape", role: "Lead Product Designer", years: "2021 to now",
    blurb: "A mobile gaming platform where playtime pays off: 120+ games and points players redeem for real prizes. I led design end to end and reworked the way new players get in.",
    stats: [["58.8<small>%</small> <u>→</u> 26.1<small>%</small>", "Entry bounce, averaged across seven markets"], ["10M+", "Downloads on Google Play"]],
    href: "work/exscape/", cta: "Read case study", read: "8 min",
    quick: [
      ["The brief", "Exscape is a large-scale gaming platform with more than 10 million downloads. I led product design end to end, from brand identity through to product execution."],
      ["What I did", "Worked closely with the founders and marketing team to turn business goals into user-centred design strategy, and brought AI tools into the process to speed up visual exploration and prototyping cycles."],
      ["Outcome", "Used data to reduce onboarding friction and improve retention, working alongside product, engineering and QA to keep concept and delivery aligned."],
    ],
    visual: (A) => `<div class="fan">
        <div class="device"><img src="${A}img/show-09.webp" alt="" width="640" height="1385" loading="lazy" decoding="async"></div>
        <div class="device"><img src="${A}img/hero-home.webp" alt="Exscape home screen with a featured game, points balance and rewards banner" width="640" height="1388" loading="lazy" decoding="async"></div>
        <div class="device"><img src="${A}img/show-06.webp" alt="" width="640" height="1385" loading="lazy" decoding="async"></div>
      </div>`,
  },
  {
    id: "salem", n: "02", tag: "Govtech & Healthcare", title: "Salem & Smart&nbsp;Salem", role: "Senior UI/UX Designer", years: "2015 to 2021",
    blurb: "The Dubai Health Authority’s medical fitness journey, moved off paper into one connected system. I designed it end to end in English and Arabic; Smart Salem brought the VIP journey down to 30 minutes.",
    stats: [["30<small> min</small>", "Smart Salem VIP medical fitness journey"], ["94<small>%</small>", "Audit score, Dubai Smart Government guidelines"]],
    href: "work/salem/", cta: "Read case study", read: "7 min",
    quick: [
      ["The brief", "Salem and Smart Salem are the Dubai Health Authority's visa medical fitness systems, used by Dubai residents for both new and renewal applications, and part of the UAE's paperless transformation."],
      ["What I did", "Led the end to end design process, from user research and prototyping through to front-end implementation in HTML, CSS and Bootstrap, delivering a fully bilingual English and Arabic platform."],
      ["Outcome", "Scored 94% on accessibility audit against Dubai Smart Government guidelines, and cut processing time for medical fitness tests across the service."],
    ],
    visual: (A) => `<div class="fan fan--kiosk">
        <div class="device"><img src="${A}img/sal-k-language.webp" alt="" width="720" height="1280" loading="lazy" decoding="async"></div>
        <div class="device"><img src="${A}img/sal-k-welcome.webp" alt="Smart Salem kiosk welcome screen, branded for the Dubai Health Authority" width="720" height="1280" loading="lazy" decoding="async"></div>
        <div class="device"><img src="${A}img/sal-k-summary.webp" alt="" width="720" height="1280" loading="lazy" decoding="async"></div>
      </div>`,
  },
  {
    id: "aconomy", n: "03", tag: "Crypto & Web3", title: "Aconomy", role: "Product Designer", years: "Web3 wallet",
    blurb: "A complete crypto wallet for a closed community of two million investors, built for its initial token sale. Funding, staking, exchange, card and records, with every irreversible step confirmed before it happens.",
    stats: [["2M", "Investors in the closed community it was built for"]],
    href: null, cta: "Case study coming soon",
    quick: [
      ["The brief", "A complete crypto wallet for a closed community of two million investors, designed for the launch of its initial token sale."],
      ["What I did", "Designed the wallet end to end: sign-in, dashboard, per-asset wallets, staking and earning plans, crypto and fiat deposits, exchange, card and transactions."],
      ["Focus", "Legible value in one dollar figure, an action beside every asset, and explicit previews and confirmations before every irreversible step."],
    ],
    visual: (A) => `<div class="browser">
        <div class="browser__bar"><i></i><i></i><i></i></div>
        <img src="${A}img/aco-dashboard.webp" alt="Aconomy dashboard showing total account value, staking rewards, top allocations and a watchlist" width="1400" height="996" loading="lazy" decoding="async">
      </div>`,
  },
];

const MORE_ORDER = ["smartrate", "thetist", "music", "meta", "gov", "ent", "branding"];
const SKILLS = ["Product strategy", "Design systems", "User research", "Wireframing & prototyping", "Usability & A/B testing", "Accessible & inclusive design", "Web & mobile", "Branding & typography", "AI in design", "Stakeholder management"];
const TOOLS = [["figma", "Figma"], ["illustrator", "Illustrator"], ["photoshop", "Photoshop"], ["claude", "Claude"], ["chatgpt", "ChatGPT"], ["gemini", "Gemini"], ["midjourney", "Midjourney"], ["lovable", "Lovable"], ["analytics", "Analytics"], ["jira", "Jira"], ["clickup", "ClickUp"], ["slack", "Slack"], ["html", "HTML"], ["css", "CSS"], ["bootsrap", "Bootstrap"], ["git", "Git"]];
const ORGS = [["dha", "Dubai Health Authority", 312], ["dubai-police", "Dubai Police", 346], ["ministry-of-labour", "Ministry of Labour", 408], ["dib", "Dubai Islamic Bank", 492], ["bein", "beIN Sports", 210], ["difc", "DIFC", 417], ["gsk", "GSK", 357], ["8", "Kyocera", 554]];

function project(p, A) {
  const titleTag = p.href
    ? `<a href="${p.href}">${p.title}</a>`
    : p.title;
  return `
    <article class="proj proj--${p.id}" id="p-${p.id}" data-glow>
      <div class="proj__main">
        <div class="proj__copy">
          <p class="proj__tag"><b>${p.n}</b><i></i>${p.tag}</p>
          <h3 class="proj__h">${titleTag}</h3>
          <p class="proj__role">${p.role} <span>/</span> ${p.years}</p>
          <p class="proj__p">${p.blurb}</p>
          <dl class="proj__stats">
            ${p.stats.map(([v, l]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join("")}
          </dl>
          <div class="proj__cta">
            ${p.href
              ? `<a class="btn btn--light" href="${p.href}">${p.cta} <i>${I.arrow}</i></a><span class="proj__read">${p.read} read</span>`
              : `<span class="btn btn--soon">${p.cta}</span>`}
            <button class="quickbtn" type="button" aria-expanded="false" aria-controls="q-${p.id}">${I.plus}<span>Quick read</span><em>30s</em></button>
          </div>
        </div>
        ${p.href ? `<a class="proj__visual" href="${p.href}" tabindex="-1" aria-hidden="true">${p.visual(A)}</a>` : `<div class="proj__visual">${p.visual(A)}</div>`}
      </div>
      <div class="quick" id="q-${p.id}"><div class="quick__clip"><div class="quick__in">
        ${p.quick.map(([k, v]) => `<div><h4 class="lbl">${k}</h4><p>${v}</p></div>`).join("")}
      </div></div></div>
    </article>`;
}

function home() {
  const R = "", A = "assets/";
  const wallCol = (names, i) => {
    const imgs = names.map((n) => `<img class="${KIOSK(n) ? "k" : ""}" src="${A}img/t-${n}.webp" alt="" width="360" height="${KIOSK(n) ? 640 : 779}" decoding="async">`).join("");
    return `<div class="wall__col wall__col--${i}"><div class="wall__run">${imgs}${imgs}</div></div>`;
  };
  const rows = MORE_ORDER.map((id, i) => {
    const r = C.moreIndex.rows[i];
    return `<li><a class="row" href="work/${id}/"><span class="row__n">${String(i + 1).padStart(2, "0")}</span><span class="row__name">${esc(r.name)}</span><span class="row__meta">${esc(r.meta.replace(/ - /g, "–"))}</span><span class="row__arw">${I.arrow}</span></a></li>`;
  }).join("\n        ");
  const orgs = ORGS.map(([f, n, w]) => `<img src="${A}img/org-${f}.png" alt="${n}" width="${w}" height="120" loading="lazy" decoding="async">`).join("");
  const orgsHidden = ORGS.map(([f, , w]) => `<img src="${A}img/org-${f}.png" alt="" aria-hidden="true" width="${w}" height="120" loading="lazy" decoding="async">`).join("");

  return head({
    title: "Sonu Jose Mathew · Lead Product Designer",
    desc: "Lead product designer in Dubai with 15+ years across gaming, govtech, healthcare and crypto. Case studies: Exscape (10M+ downloads) and the Dubai Health Authority’s Salem and Smart Salem.",
    R, path: "", theme: "page-home",
  }) + nav({ R, current: "home" }) + `
<main id="main">
  <span id="top"></span>
  <section class="hero">
    <div class="hero__wall" aria-hidden="true">
      <div class="wall">${WALL.map(wallCol).join("")}</div>
    </div>
    <div class="wrap hero__in">
      <p class="hero__kick"><span class="status"><i></i>Open to work</span><span>Lead Product Designer</span><span>Dubai, UAE</span></p>
      <h1 class="hero__h"><span class="ln"><span>Designing products</span></span> <span class="ln"><span>used by <em>millions.</em></span></span></h1>
      <p class="hero__p">I’m Sonu, a lead product designer with <b>15+ years</b> across gaming, govtech, healthcare and crypto. Most recently at <b>Exscape</b>: 10M+ downloads and #1 in Google Play’s free Entertainment chart across five countries.</p>
      <div class="hero__cta">
        <a class="btn btn--accent btn--lg" href="#work">See the work <i>${I.down}</i></a>
        <a class="btn btn--ghost btn--lg" href="${A}${SITE.resume}" download>Download résumé <i>${I.down}</i></a>
      </div>
    </div>
    <div class="wrap">
      <dl class="proof">
        <div><dd>15<small>+</small></dd><dt>Years in product design and design leadership</dt></div>
        <div><dd>10M<small>+</small></dd><dt>Downloads of Exscape on Google Play</dt></div>
        <div><dd><small>#</small>1</dd><dt>In five countries, Google Play free Entertainment</dt></div>
        <div><dd>94<small>%</small></dd><dt>Audit score, Dubai Smart Government guidelines</dt></div>
      </dl>
    </div>
  </section>

  <section class="wrap sec" id="work">
    <header class="sec__head" data-r>
      <p class="lbl">Selected work <span>03</span></p>
      <h2 class="sec__h">Featured <em>projects</em></h2>
    </header>
    <div class="stack">
      ${PROJECTS.map((p) => project(p, A)).join("\n")}
    </div>
  </section>

  <section class="wrap sec" id="more">
    <header class="sec__head sec__head--split" data-r>
      <div>
        <p class="lbl">Archive <span>07</span></p>
        <h2 class="sec__h">More work, and the <em>marks</em> behind it.</h2>
      </div>
      <p class="sec__p">Fifteen years does not fit into three cards. These are the other projects worth showing, across product, web and public-sector work, plus the identity design that runs alongside all of it.</p>
    </header>
    <ol class="rows" data-r>
        ${rows}
    </ol>
  </section>

  <section class="wrap sec about" id="about">
    <div class="about__side" data-r>
      <p class="lbl">About</p>
      <div class="about__photo"><img src="${A}img/portrait.jpg" alt="Portrait of Sonu Jose Mathew" width="560" height="560" loading="lazy" decoding="async"></div>
      <dl class="about__facts">
        <div><dt>Now</dt><dd>Lead Product Designer, Exscape</dd></div>
        <div><dt>Before</dt><dd>Senior UI/UX Designer, Dubai Health Authority</dd></div>
        <div><dt>Based in</dt><dd>Dubai, UAE</dd></div>
      </dl>
    </div>
    <div class="about__main">
      <h2 class="about__h" data-r>Hi, I’m Sonu. I’ve been designing digital products for over <em>fifteen years.</em></h2>
      <p class="about__p" data-r>Lead product designer working across healthcare, gaming, music, metaverse and crypto. I’ve led design for a gaming platform with 10M+ downloads and driven digital transformation for government and enterprise, including the Dubai Health Authority. I care about scalable design systems, data-driven strategy, and accessible, inclusive, WCAG 2.2 compliant work.</p>
      <div class="about__cols" data-r>
        <div>
          <h3 class="lbl">What I do</h3>
          <ul class="skills">${SKILLS.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        </div>
        <div>
          <h3 class="lbl">Toolkit</h3>
          <ul class="tools">${TOOLS.map(([f, n]) => `<li><img src="${A}img/tool-${f}.png" alt="" width="44" height="44" loading="lazy" decoding="async"><span>${n}</span></li>`).join("")}</ul>
        </div>
      </div>
    </div>
  </section>

  <section class="orgs" aria-label="Organizations I have worked with">
    <div class="wrap" data-r>
      <p class="lbl">Organizations I’ve worked with</p>
      <p class="orgs__p">Privileged to contribute to projects and proposals across various stages of digital transformation for some of the leading organizations.</p>
    </div>
    <div class="marq"><div class="marq__t">${orgs}${orgsHidden}</div></div>
  </section>
</main>
` + contact({ R });
}

/* ---------- case study ---------- */
const CASES = {
  exscape: { theme: "t-exscape", next: ["salem", "Salem & Smart Salem", "From paper to one system."], desc: "How rethinking onboarding cut Exscape’s entry bounce from 58.8% to 26.1% across seven markets. A product design case study by Sonu Jose Mathew.", kiosk: false },
  salem: { theme: "t-salem", next: ["exscape", "Exscape", "Reducing entry bounce by 55.6%."], desc: "Redesigning the Dubai Health Authority’s paper-based medical fitness service into a 30 minute VIP journey. A service design case study by Sonu Jose Mathew.", kiosk: true },
};

function fixBody(html, A) {
  const im = JSON.parse(readFileSync(join(SRC, "content/images.json"), "utf8"));
  return html
    .replaceAll("{{A}}", A)
    .replace(/data-ev="([^"]+)"/g, (m, k) => `data-zoom="${A}img/${im[k] || k + ".webp"}"`)
    .replace(/<img (?![^>]*decoding)/g, '<img decoding="async" ');
}

function casePage(id) {
  const c = C.cases[id], cfg = CASES[id];
  const R = "../../", A = R + "assets/";
  const body = fixBody(c.body, A);
  const [nid, ntitle, nsub] = cfg.next;
  return head({
    title: `${c.title.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()} · Case study · ${SITE.name}`,
    desc: cfg.desc, R, path: `work/${id}/`, theme: `page-case ${cfg.theme}`, image: `og-${id}.jpg`,
  }) + nav({ R, current: "work" }) + `
<main id="main">
  <span id="top"></span>
  <section class="chero${cfg.kiosk ? " chero--kiosk" : ""}">
    <div class="wrap chero__in">
      <a class="backlink" href="${R}#work">${I.back} All work</a>
      <p class="chero__eyebrow">${c.eyebrow}</p>
      <h1 class="chero__h">${c.title}</h1>
      <p class="chero__lede">${c.lede.replace(/<br[^>]*>/g, " ")}</p>
      <div class="chero__cta">
        <a class="btn btn--light btn--lg" href="#story">Detailed case study <i>${I.down}</i></a>
        <span class="chero__read">${c.read}</span>
      </div>
    </div>
    <div class="chero__stage" aria-hidden="false">
      ${c.screens.map(([src, alt], i) => `<div class="device"><img src="${src.replace("{{A}}", A)}" alt="${esc(alt)}" width="640" height="${cfg.kiosk ? 1138 : 1385}"${i === 2 ? ' fetchpriority="high"' : ""} decoding="async"></div>`).join("\n      ")}
    </div>
  </section>

  <article class="wrap case">
    <div class="cv__metrics" data-r>${fixBody(c.metrics, A)}</div>
    <dl class="cv__facts" data-r>${c.facts}</dl>
    <section class="cv__story" id="story" data-r>${c.story}</section>
    <div class="cv__body">${body}</div>
  </article>

  <nav class="wrap nextcase" aria-label="More case studies">
    <a class="nextcase__card t-${nid}" href="../${nid}/" data-glow>
      <span class="lbl">Next case study</span>
      <b>${ntitle}</b>
      <span class="nextcase__sub">${nsub}</span>
      <i>${I.arrow}</i>
    </a>
    <a class="backlink" href="${R}#work">${I.back} Back to all work</a>
  </nav>
</main>
` + contact({ R });
}

/* ---------- archive detail ---------- */
function morePage(id) {
  const m = C.more[id];
  const R = "../../", A = R + "assets/";
  const i = MORE_ORDER.indexOf(id);
  const prev = MORE_ORDER[(i + MORE_ORDER.length - 1) % MORE_ORDER.length];
  const next = MORE_ORDER[(i + 1) % MORE_ORDER.length];
  const name = (k) => C.moreIndex.rows[MORE_ORDER.indexOf(k)].name;
  // Sections that only held empty screenshot placeholders are left out.
  const secs = m.secs.filter((s) => s.ps.length || s.phones.length || s.marks.length);
  const secHtml = secs.map((s, k) => {
    const phones = s.phones.length
      ? `<div class="phones phones--${s.phones.length}">${s.phones.map((p) => p.replaceAll("{{A}}", A).replace(' class="phone rv"', ' class="phone"').replace("<img ", '<span class="device"><img ').replace("<figcaption>", "</span><figcaption>")).join("")}</div>` : "";
    const marks = s.marks.length
      ? `<div class="marks">${s.marks.map((x) => `<figure class="mark"><div class="mark__f"><img src="${x.src.replace("{{A}}", A)}" alt="${esc(x.alt)}" width="1912" height="880" loading="lazy" decoding="async"></div><figcaption><b>${esc(x.name)}</b><span>${esc(x.note)}</span></figcaption></figure>`).join("")}</div>` : "";
    return `
    <section class="md__sec${marks ? " md__sec--full" : ""}" data-r>
      <div class="md__head">
        <span class="md__num"><b>${String(k + 1).padStart(2, "0")}</b> / ${String(secs.length).padStart(2, "0")}</span>
        <h2>${esc(s.h)}</h2>
        ${s.q ? `<p class="md__q">${esc(s.q)}</p>` : ""}
      </div>
      <div class="md__body">
        ${s.ps.map((p) => `<p>${p}</p>`).join("\n        ")}
        ${phones}${marks}
      </div>
    </section>`;
  }).join("");
  return head({
    title: `${m.title} · ${SITE.name}`,
    desc: m.lede.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() || `${m.title}. Selected work by ${SITE.name}.`,
    R, path: `work/${id}/`, theme: "page-more",
  }) + nav({ R, current: "work" }) + `
<main id="main">
  <span id="top"></span>
  <article class="wrap md">
    <header class="md__top">
      <a class="backlink" href="${R}#more">${I.back} All work</a>
      <p class="lbl">${esc(m.meta || "Identity design")}</p>
      <h1 class="md__h">${esc(m.title)}</h1>
      ${m.lede ? `<p class="md__lede">${m.lede}</p>` : ""}
    </header>
    <dl class="cv__facts cv__facts--${m.facts.length}" data-r>${m.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    ${secHtml}
    <nav class="md__nav" aria-label="Other work">
      <a href="../${prev}/">${I.back}<span><small>Previous</small>${esc(name(prev))}</span></a>
      <a href="../${next}/"><span><small>Next</small>${esc(name(next))}</span>${I.arrow}</a>
    </nav>
  </article>
</main>
` + contact({ R });
}

/* ---------- write ---------- */
function write(rel, html) {
  const f = join(OUT, rel);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, html);
  console.log("wrote", rel, (html.length / 1024).toFixed(1) + " KB");
}

write("index.html", home());
for (const id of Object.keys(CASES)) write(`work/${id}/index.html`, casePage(id));
for (const id of MORE_ORDER) write(`work/${id}/index.html`, morePage(id));
copyFileSync(join(SRC, "styles.css"), join(OUT, "assets/styles.css"));
copyFileSync(join(SRC, "main.js"), join(OUT, "assets/main.js"));
writeFileSync(join(OUT, "assets/favicon.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#ffe14d"/><text x="32" y="44" font-family="Helvetica,Arial,sans-serif" font-size="34" font-weight="700" text-anchor="middle" fill="#111114">S</text></svg>`);
writeFileSync(join(OUT, ".nojekyll"), "");
