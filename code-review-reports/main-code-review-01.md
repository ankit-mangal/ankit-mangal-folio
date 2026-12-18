# Portfolio Review: Senior Frontend Positioning, UX, SEO, and LLM Crawlability

**Branch:** `main` · **Reviewed:** 2026-12-17 · **Scope:** the whole repo

**Goal:** make the site read as the portfolio of a senior frontend engineer with about 6 years of experience. It should serve three audiences:
1. **Recruiters and hiring managers**, who need to judge seniority quickly.
2. **Clients**, who need to know what you offer, see proof, and contact you easily.
3. **Collaborators**, who want to see your work, writing, and open-source activity.

It also has to be fully crawlable by search engines and LLM crawlers.

---

## 0. TL;DR: the 5 problems that matter most

| # | Problem | Impact |
|---|---|---|
| 1 | **The server sends almost no content.** `PortfolioClientSection` is a client component that returns `<LoadingScreen/>` until it mounts and the fake loader finishes. Crawlers and LLM fetchers that don't run JavaScript (GPTBot, ClaudeBot, PerplexityBot, most link unfurlers) see only "Ankit Mangal 0%". | SEO and LLM visibility are close to zero |
| 2 | **The positioning reads junior/mid.** Examples: "3+ years" in the metadata, "Software Engineer L1", a tagline that reads as junior ("I shape imaginations…"), a Weather app and an expense tracker as the featured projects, experience data that stops in 2024, and no services, case studies, or testimonials. | Clients and senior hiring managers move on |
| 3 | **No route for clients.** You can't see what to hire you for, how engagements work, or whether you're available. The contact form is just email + message. A map of Gwalior takes up space. | Fewer inbound leads |
| 4 | **Placeholder and dummy pages are public.** `/projects` has made-up projects with fake GitHub URLs, and `/machine-coding` says "Work in progress 🚧". | Hurts credibility, and these thin pages get indexed |
| 5 | **The loader, the animations, and the bento layout get in the way.** The fake loader adds about 2–3s before any content. Cards animate to `opacity: 0` again when you scroll back up. Long paragraphs are squeezed into small cards. There is no navigation. | Weak first impression, poor LCP, hard to scan |

---

## 1. What is good (keep this)

- **Content is separate from the UI.** `app/data/ankit-mangal-data.ts` and `types/index.ts` hold the data, so content can be edited without touching components. Keep this approach and type it more strictly (§6).
- **The stack is modern:** Next 15 App Router, React 19, TypeScript, Tailwind v4, and `next/font` (no layout shift from font loading).
- **The palette is consistent** (`#293241 / #3d5a80 / #98c1d9 / #e0fbfc`). It gives the site an identity, though it needs contrast fixes (§4.3).
- **The MDX content pipeline** (`content/` → `lib/machineCoding.ts` → `[slug]`) is the right base for case studies and writing. It just needs finishing.
- **Contact form basics:** labels are linked to inputs, there is client-side validation, the button is disabled while submitting, and success and error states are shown.
- **Mobile was recently fixed** (per commit history). Responsiveness has had attention.
- **The experience content has real numbers** (30% load time improvement, 40% fewer bugs, Stripe integration, a team-led migration). That is senior-level material, but it's presented as paragraphs, so the numbers get lost.

---

## 2. Positioning and content (most important, and needs no code)

Design can't fix weak content. Fix these first.

### 2.1 Hero
Current: *"Ankit Mangal / Frontend Developer / I shape imaginations into functional UIs on Web!"*

Proposed structure:
- **Eyebrow:** `Senior Frontend Engineer · React / Next.js / TypeScript`
- **H1 (value proposition, not just a name):** e.g. *"I build fast, scalable web apps that teams can actually maintain."*
- **Supporting line:** *"6 years shipping production frontends for e-commerce brands (H&M, Victoria's Secret, Alo Yoga via EPAM), AI products, and health-tech. I lead migrations, performance work, and design systems."*
- **Availability badge:** `● Available for freelance / contract from Jan 2027`, a small live status chip.
- **Two CTAs:** a primary **"Book a 20-min call"** (Cal.com or Calendly) and a secondary **"See my work"**.
- **Trust strip** below the fold: logos or names of companies and brands you've worked on. Check NDA and trademark rules before showing third-party logos; plain text names are safer.

### 2.2 Experience data is out of date and inconsistent
- EPAM shows **Feb 2022 – Dec 2024**, which overlaps Quoppo **Nov 2024 – Present**. Fix one of them.
- The data stops at 2024, but it is now Dec 2026. Add what you've done in the last 2 years: titles, scope, and impact.
- "Software Engineer L1" works against you. Show your **current** title prominently and mention older titles briefly.
- **The experience maths:** the start date `2021-09-01` combined with `Math.ceil` turns 5.3 years into "6". If you call yourself senior with 6 years, make sure the dates on the page support it, because recruiters check. Either use your real start date (Capgemini, July 2021) with `Math.floor` and display "5+", or wait until it's actually 6. Better still, calculate it once on the server so the server-rendered and client-rendered numbers can't disagree.
- Rewrite each role as **3–5 impact bullets** (action → scope → measurable result), not one paragraph. Put tech tags under each role.

### 2.3 Projects → Case studies
Wisepenny and Weather App are junior portfolio pieces. Move them to an "Experiments / Side projects" list, or remove them.

Lead with **3–4 case studies** from real work (NDA-safe: anonymise if needed, e.g. "AI research copilot for a Singapore VC"):
- **Menyala AI Copilot:** React → Next.js migration, team lead, +30% load time, −40% bugs.
- **HeartFocus portal:** sole frontend developer, Stripe licensing, 50% faster onboarding.
- **EPAM e-commerce performance:** Core Web Vitals work for large fashion brands, RTL/Arabic font support.
- **One open-source project or a deep machine-coding piece**, to show what you can do in code people can actually read.

Case study template (`/work/[slug]`):
1. A one-line outcome summary with 3 metric callouts
2. Context: client type, team size, your role, duration
3. Problem and constraints
4. Approach and architecture (diagram)
5. Key decisions and trade-offs ← **this is what signals seniority**
6. Results (numbers, before/after screenshots, Lighthouse scores)
7. Stack and a link to the live site, or "NDA: available on request"
8. A CTA: "Have a similar problem? Let's talk."

### 2.4 Add a Services section (for clients)
For example:
- **Next.js / React app development:** new builds or features
- **Migrations:** CRA/React SPA → Next.js App Router, JS → TS
- **Performance audits:** Core Web Vitals, bundle size, rendering strategy, with a written report
- **Design systems and component libraries:** Tailwind/Radix, Storybook, accessibility
- **Frontend team augmentation and leadership:** code reviews, mentoring, process

For each, give one line on the outcome and a short line on the engagement model ("fixed-scope audit", "monthly retainer", "hourly"). You don't have to publish prices, but a "Projects typically start at …" line filters out poor-fit leads.

### 2.5 Add social proof
- **Testimonials:** 2–4 short quotes from LinkedIn recommendations, with name, role, company, and photo.
- **Numbers strip:** "6 yrs · 10+ production apps · 3 teams led · Lighthouse 95+".
- GitHub activity or open-source contributions, if they're strong.

### 2.6 Contact (built for converting clients)
- **Remove the Google Maps iframe.** It's a privacy concern, adds weight (third-party JS and cookies), and doesn't help a remote client. Replace it with **"Based in India · IST (UTC+5:30) · Works with US/EU/APAC teams"**.
- **Expand the form:** name, email, *what you need* (select: New build / Migration / Performance audit / Contract role / Other), budget range (optional), timeline, and message. Add a **honeypot field** and Formspree's spam protection.
- **Remove the hardcoded profanity and slur regex** from the client bundle. It ships offensive words to every visitor, causes false positives (e.g. "Scunthorpe"), and is trivial to bypass. Let Formspree or a server action handle spam.
- **Offer several ways to reach you:** a **copy-email** button (with a toast), a Cal.com booking link, LinkedIn, and optionally WhatsApp for clients in India.
- **Promise a response time:** "I reply within 24h on weekdays."
- **Host the resume yourself** at `/resume` (an HTML page that can be indexed) plus a `/ankit-mangal-resume.pdf` download, not a Google Drive link.

### 2.7 Writing / Machine coding
Rename this to **"Writing"** or **"Notes"**. Either publish 3+ complete pieces, or **remove the route from the nav and sitemap and mark it `noindex`** until it's ready. A public "WIP 🚧" page does more harm than having no page.

---

## 3. Information architecture

```
/                 Home: hero, trust strip, selected work (3), services, experience summary, testimonials, writing (3), contact CTA
/work             All case studies (filter by type: Client / Product / Open source)
/work/[slug]      Case study (MDX)
/services         Services, process, FAQ, CTA
/about            Longer story, photo, values, how I work, tools I use
/writing          Articles + machine-coding breakdowns
/writing/[slug]   Article (MDX), with an interactive live demo embedded inline
/resume           HTML resume + PDF download
/contact          Full form + booking link
/llms.txt         Plain-text summary for LLMs
```

Navigation: a sticky header with `Work · Services · About · Writing · Contact`, a **"Book a call"** button on the right, and a mobile sheet menu. Footer: links, socials, email, "© {currentYear}", "Last updated".

---

## 4. UI/UX and design

### 4.1 Layout
- **Bento for everything → a sectioned single-column story.** A bento grid works for *small* summary tiles (stats, stack, "now", availability). It doesn't work for long text: experience paragraphs inside a 2-col card are hard to read. Use full-width sections with a `max-w-6xl` container and keep body text to `max-w-[65ch]`.
- **Keep a small bento block** on the home page as a "snapshot": years, current role, location/timezone, top stack, availability, latest article. That keeps the identity while making room for real content.
- **Layout of a work card:** a large screenshot or mockup, then title, one-line outcome, a metric chip, and tags. The whole card is an `<a>`.

### 4.2 Typography and spacing
- Keep Space Grotesk for **headings** and pair it with **Inter** or **Geist Sans** for body text. Space Grotesk at paragraph size is tiring to read.
- Add a **mono font** (Geist Mono or JetBrains Mono) for eyebrows, tags, and metrics. It suits a developer portfolio.
- Type scale: e.g. 14 / 16 / 18 / 24 / 32 / 48 / 72. Section padding: `py-24 md:py-32`. Use one radius (`rounded-2xl`) and one border colour throughout.

### 4.3 Colour and contrast
- The gradient ends at `#98c1d9` (light blue) while text and the footer stay at `#e0fbfc`. **Light text on a light background fails WCAG AA** near the bottom of the page.
- Recommendation: **a neutral dark base** (`#0b0f14`–`#111827`) with **one accent** (keep `#98c1d9` or a sharper version), plus a **matching light theme** and a toggle (respecting `prefers-color-scheme`). Define the colours as Tailwind v4 `@theme` tokens (`--color-bg`, `--color-fg`, `--color-muted`, `--color-accent`, `--color-border`) rather than hex values written inline in 100+ places.
- `/projects` uses a completely different cyan/black theme. Bring every page onto the same tokens.

### 4.4 Loader and motion
- **Remove `LoadingScreen`.** It's a fake progress bar (random increments every 200ms, plus a 500ms delay at the end) that holds back real content. A fast site has no need for a loader, and a loader suggests it isn't fast.
- **The cards disappear when you scroll back** (`toggleActions: "play none none reverse"` together with `fromTo opacity: 0`). Use a one-time reveal (`once: true`), and make sure content is **visible without JavaScript** (start visible, and only hide it if JS has loaded).
- Respect **`prefers-reduced-motion`** for all animations.
- Prefer CSS scroll-driven animations or `motion` (Framer Motion) for small reveals. Load GSAP lazily, and only where something big justifies it (e.g. a hero signature moment).
- Use **View Transitions** (Next has `experimental.viewTransition` / CSS `@view-transition`) for smooth page changes into case studies.

### 4.5 Interactive touches that show senior frontend skill (pick 3–4, don't overdo it)
- **⌘K command palette:** jump to sections or case studies, copy email, toggle theme, download resume.
- **Live, embedded demos** inside machine-coding articles (you already have the `live` route idea). Render them in place with a code and preview toggle.
- **Metric counters** in case studies that animate once.
- **A "Now" section:** what you're building or learning this month (encourages repeat visits, keeps content fresh).
- **Interactive hover states** on work cards, such as tilt or image parallax with no layout shift.
- **A Lighthouse/CWV badge** in the footer that links to the PageSpeed report. Proof that you know performance.

### 4.6 Accessibility (a senior signal, and some of it affects SEO)
- Project cards use `div onClick={window.open}`, which **can't be reached with a keyboard**. Use `<a href target="_blank" rel="noopener noreferrer">`.
- The contact links for GitHub and LinkedIn are missing `rel` and are inconsistent about `target`.
- Add a skip link, `:focus-visible` rings, landmarks (`header`, `nav`, `main`, `footer`), `aria-labelledby` on each section, and one `h1` per page.
- The profile photo is `hidden lg:block`, so mobile users never see your face. Show it on all screen sizes, smaller on mobile.
- The `ankit dp.jpeg` filename has a space. Rename it to `ankit-mangal.jpg` and use `next/image` with `alt`, `priority`, and `sizes`.
- Check contrast on the gradient, the tags, and the `/80` and `/90` opacity text.

---

## 5. SEO and LLM crawlability

### 5.1 Fix rendering (blocking)
- The home page, every case study, and every article must be **Server Components that render the full text into the HTML**. Only the interactive parts should be client components: the contact form, theme toggle, command palette, and reveal-on-scroll wrapper.
- To check: run `curl -s https://<domain>/ | grep "Work Experience"`. The text has to be in the raw HTML.
- Use **static generation** for everything: `generateStaticParams` for the MDX slugs, and no runtime `fs` reads per request. `next build` should list every route as `○` (static) or `●` (SSG).

### 5.2 Metadata (`app/layout.tsx` + per-page `generateMetadata`)
- Set `metadataBase: new URL("https://<your-domain>")`.
- Use a title template: `{ default: "Ankit Mangal — Senior Frontend Engineer (React, Next.js)", template: "%s · Ankit Mangal" }`.
- Write a description of about 155 characters that names the role, years, stack, and "available for freelance/contract".
- Add `alternates.canonical` on every page.
- Add `openGraph` (type, url, siteName, images), `twitter` (`summary_large_image`), and `authors` / `creator`.
- Generate an **OG image** per page with `opengraph-image.tsx` (`ImageResponse`). Social shares and LLM chat previews use it.
- Provide favicons in proper sizes (`app/icon.png`, `app/apple-icon.png`) instead of reusing one PNG.

### 5.3 Crawl files
- `app/robots.ts`: allow everything, and **explicitly allow** `GPTBot`, `ClaudeBot`, `Claude-Web`, `PerplexityBot`, `Google-Extended`, `CCBot`, `Applebot-Extended`. Point it at the sitemap.
- `app/sitemap.ts`: list every static route plus the MDX slugs, with `lastModified` taken from the frontmatter.
- `public/llms.txt` (or a route handler `app/llms.txt/route.ts`): a Markdown summary covering who you are, services, case studies with one-line outcomes and URLs, contact details, and availability. Optionally add `/llms-full.txt` with the full text of every case study.
- `/resume` as HTML gives LLMs a clean, structured career summary to quote.
- RSS at `/writing/rss.xml` for articles.

### 5.4 Structured data (JSON-LD in a `<script type="application/ld+json">`)
- **Home:** `Person` (name, jobTitle, url, image, email, `sameAs: [GitHub, LinkedIn]`, `knowsAbout: [React, Next.js, TypeScript, Web Performance…]`, `worksFor`, `alumniOf`, `hasCredential` for AWS), plus `WebSite` and `ProfessionalService` (areaServed: Worldwide, serviceType list).
- **Case studies:** `CreativeWork` or `Article` with `author` → the Person `@id`.
- **Articles:** `TechArticle` or `BlogPosting`.
- **All subpages:** `BreadcrumbList`.
- Use one stable `@id` (`https://<domain>/#person`) so every page refers back to the same entity. This is how both Google's Knowledge Graph and LLMs connect "Ankit Mangal" to your content.

### 5.5 Content signals
- Use real text headings that people and LLMs would search for: "Next.js migration case study", "React performance optimisation", "Frontend engineer for hire India".
- Keep important facts out of images and out of data that only exists client-side.
- Put a "Last updated" date on the resume and case studies.
- Use a **custom domain** (e.g. `ankitmangal.dev`), set up Google Search Console and Bing Webmaster (Bing feeds ChatGPT search), and submit the sitemap.
- Mention the domain on GitHub, LinkedIn, and dev.to/Hashnode, with canonical links back to your site.

### 5.6 Hosting config
- `netlify.toml` rewrites `/*` → `/index.html` with status 200. That's a rule for single-page apps: it can hide real 404s (soft 404s hurt SEO) and conflicts with Next's own routing. **Remove it** and let `@netlify/plugin-nextjs` (applied automatically) handle routing. Alternatively, switch to `output: "export"` and serve the `out/` folder; with full SSG nothing here needs a server.
- `NODE_VERSION = "18"` → `"22"` (LTS).
- Add security headers (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS) via `next.config.ts` `headers()` or `netlify.toml`.
- Add a custom `app/not-found.tsx` with nav links.

---

## 6. Code quality and architecture

| Area | Current | Recommended |
|---|---|---|
| Component size | `PortfolioClientSection.tsx`, 600 lines, one `switch` | `components/sections/*` (Hero, Work, Services, Experience, Testimonials, Contact) as Server Components, plus small client parts |
| Types | `content?: any` | Typed sections (`Profile`, `Experience[]`, `CaseStudy`, `Service`) instead of a generic card union, or a discriminated union if bento cards stay |
| Content | One TS file for everything, plus MDX for questions | `content/site.ts` (profile, services, experience) + `content/work/*.mdx` + `content/writing/*.mdx`. Consider **Velite** or **Content Collections** for typed, validated frontmatter |
| Experience years | String `.replace("{experienceYears}")` in a client effect | Calculate on the server, pass as a number, use `Math.floor` |
| Images | `<img>`, external Unsplash on the WIP page | `next/image` with local assets |
| Forms | Hardcoded Formspree URL, bad-words regex | Server Action + Zod validation + honeypot + Resend (or keep Formspree via an env var). `useActionState` for the pending/error UI |
| Dead code and deps | `formik`, `bright`, `@mdx-js/react`, `@types/gsap` (gsap has its own types), unused `MachineCodingCard`, a double `ScrollTrigger` import, commented-out blocks | Remove them. Pick one syntax highlighter; **Shiki** via `rehype-pretty-code` highlights at build time with zero client JS |
| MDX | `next-mdx-remote` `serialize` + a client `MDXRenderer` | `next-mdx-remote/rsc` or `@next/mdx`, rendered on the server |
| Live demos | Registry key `cinema-booking` ≠ slug `cinema-hall-seat-booking` (so the demo can't be reached); `Record<string, any>` | Put `demo: "cinema-booking"` in the frontmatter and use a typed registry |
| Tooling | A `lint` script but no ESLint config; no Prettier; no tests; README is the create-next-app boilerplate | ESLint (next/core-web-vitals + TS) and Prettier, `tsc --noEmit` in CI, Playwright smoke + axe accessibility test, Lighthouse CI budget (Perf ≥ 95, A11y 100, SEO 100), a real README |
| Versions | Next 15.3.5 | Upgrade to the latest patched Next 15.x or 16. Late-2025 security advisories affected React Server Components in Next 15.x, so check `npm audit` and the Next.js security advisories |
| Footer | Hardcoded "© 2025" | `new Date().getFullYear()` at build time |
| Analytics | None | Plausible, Umami, or Vercel/Netlify Analytics (privacy-friendly, no cookie banner needed) plus events for CTA clicks and form submits |

---

## 7. Roadmap (in order)

**Phase 1: Foundation (SEO-critical)**
1. Remove the loader, convert sections to Server Components, and check the content is in the raw HTML.
2. Add metadata, OG images, `robots.ts`, `sitemap.ts`, JSON-LD `Person`, and `llms.txt`.
3. Fix `netlify.toml` (remove the SPA rewrite, Node 22), upgrade Next, add security headers.
4. `noindex` or remove `/projects` and the WIP `/machine-coding` page.
5. Clean up dead deps and code, add ESLint and Prettier.

**Phase 2: Content and positioning**
1. Update the experience (2024→2026), rewrite it as impact bullets, and fix the date overlap.
2. Write 3 case studies (MDX) and the Services section.
3. Collect 3 testimonials and build the trust strip.
4. Add the HTML resume, a self-hosted PDF, and a "Now" section.

**Phase 3: Design system and UX**
1. Colour and type tokens, dark/light themes, a fixed contrast pass.
2. New IA: sticky nav, sectioned home page, `/work`, `/services`, `/about`, `/contact`.
3. Contact form v2 (Server Action, service type, budget, honeypot) plus the Cal.com link.
4. Motion: once-only reveals, reduced-motion support, view transitions.

**Phase 4: Polish and proof**
1. ⌘K palette, copy-email, embedded live demos in articles.
2. Lighthouse CI, Playwright + axe, analytics events.
3. Custom domain, Search Console, Bing Webmaster, cross-post articles with canonical links.

---

## 8. Definition of done (acceptance checklist)

- [ ] `curl` of every public URL returns the full readable content (no JS needed)
- [ ] Lighthouse: Performance ≥ 95, Accessibility 100, Best Practices 100, SEO 100 (mobile)
- [ ] LCP < 1.5s, CLS < 0.05, INP < 200ms on a 4G profile
- [ ] Rich Results Test validates the `Person` and `BreadcrumbList` JSON-LD
- [ ] `/robots.txt`, `/sitemap.xml`, `/llms.txt` all return 200
- [ ] Every page has a unique title, description, canonical, and OG image
- [ ] No placeholder, dummy, or "WIP" content can be indexed
- [ ] The whole site works with only a keyboard, and axe reports 0 violations
- [ ] A client can find "what you offer → proof → how to contact" within 10 seconds of landing
- [ ] Asking ChatGPT, Claude, or Perplexity "Who is Ankit Mangal, frontend engineer?" returns accurate details (re-check monthly after launch)
