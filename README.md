 <div align="center">

<a href="https://here-is-leo.ir">
  <img src="https://capsule-render.vercel.app/api?type=rect&height=220&color=0:080B16,45:111827,100:164E63&text=HERE-IS-LEO&fontColor=F8FAFC&fontSize=58&fontAlignY=43&desc=PERSONAL%20WEB%20PLATFORM%20%E2%80%94%20DESIGN%20%E2%80%A2%20CODE%20%E2%80%A2%20IDENTITY&descSize=13&descAlignY=68&animation=fadeIn" width="100%" alt="HERE-IS-LEO — Personal Web Platform" />
</a>

<br/>

**A personal web platform built as an evolving software project.**

A bilingual digital space for projects, engineering notes, repositories, writing, and professional identity.

<br/>

<a href="https://here-is-leo.ir"><strong>ENTER THE WEBSITE ↗</strong></a>
&nbsp;&nbsp;·&nbsp;&nbsp;
<a href="https://github.com/here-is-leo">GITHUB PROFILE</a>
&nbsp;&nbsp;·&nbsp;&nbsp;
<a href="https://github.com/here-is-leo/here-is-leo.github.io">SOURCE CODE</a>

<br/><br/>

<img src="https://img.shields.io/badge/STATUS-ACTIVE-22C55E?style=flat-square&labelColor=0B1220" />
<img src="https://img.shields.io/badge/ARCHITECTURE-MULTI--PAGE-38BDF8?style=flat-square&labelColor=0B1220" />
<img src="https://img.shields.io/badge/FRONTEND-VANILLA%20JS-FACC15?style=flat-square&labelColor=0B1220" />
<img src="https://img.shields.io/badge/LANGUAGES-FA%20%2F%20EN-A78BFA?style=flat-square&labelColor=0B1220" />

</div>

---

## 01 / Project Overview

`here-is-leo.github.io` is the source repository of my personal website:

**[here-is-leo.ir](https://here-is-leo.ir)**

It is designed as more than a static profile page. The platform brings together several independent experiences under one visual identity:

- A personal profile and engineering background.
- A curated portfolio of software and hardware projects.
- A GitHub repository explorer.
- A technical blog with structured post data.
- An online résumé.
- A bilingual interface with independent layout direction.
- An evolving collection of standalone web applications.

The project is intentionally built around native web technologies. The goal is to keep the frontend understandable, lightweight, and directly controllable without introducing a framework or build pipeline that the project does not need.

## 02 / The Experience

<div align="center">

| PERSONAL IDENTITY | PROJECT SHOWCASE |
|:---:|:---:|
| Profile, background and skills | Projects, descriptions and live demos |
| **ABOUT** | **PROJECTS** |

| KNOWLEDGE BASE | DEVELOPER WORKSPACE |
|:---:|:---:|
| Technical articles and notes | Repositories and résumé |
| **BLOG** | **REPOS / RESUME** |

</div>

### Main routes

| Route | Responsibility |
|---|---|
| [`/`](https://here-is-leo.ir/) | Main landing page |
| [`about.html`](https://here-is-leo.ir/about.html) | Profile, education, skills and background |
| [`projects.html`](https://here-is-leo.ir/projects.html) | Selected projects and live demonstrations |
| [`repos.html`](https://here-is-leo.ir/repos.html) | GitHub repository collection |
| [`blog.html`](https://here-is-leo.ir/blog.html) | Technical articles |
| [`resume.html`](https://here-is-leo.ir/resume.html) | Online résumé |
| `404.html` | Custom not-found experience |

## 03 / Interface Architecture

The interface has two distinct design systems.

<div align="center">

### CLASSIC

<img src="https://img.shields.io/badge/DESIGN-CLASSIC-FFFFFF?style=for-the-badge&labelColor=202020" />

A conventional visual language with a clean layout, familiar interaction patterns and restrained styling.

### BAUHAUS

<img src="https://img.shields.io/badge/DESIGN-BAUHAUS-FACC15?style=for-the-badge&labelColor=171717" />

A more expressive visual system inspired by geometric composition, strong contrast, structured grids and primary-color accents.

</div>

Users can switch between the two systems. The selected design is persisted locally, and the stylesheet resolver selects the appropriate stylesheet before the page is rendered.

The visual architecture is based on:

- Separate stylesheets for each design system.
- Shared page structure and behavior.
- A persistent design preference.
- Responsive layouts.
- Theme controls.
- Motion and reveal effects.
- A reduced-motion accessibility fallback.

### Motion layer (GSAP)

All motion is driven by **GSAP 3** (`motion.js` + `motion.css`), vendored in `assets/vendor/gsap/` so no CDN is required:

| Plugin | Used for |
|---|---|
| ScrollTrigger | scroll-driven reveals, counters, skill bars, header hide/show, progress bar |
| ScrollSmoother | inertia scrolling + `data-speed` parallax (desktop only, never on `resume.html`) |
| SplitText | word-masked headings (words only — Persian letter joining is preserved) |
| DrawSVGPlugin | icons draw themselves as cards enter |
| ScrollToPlugin | smooth in-page anchors |

The layer adapts to both design systems (classic = soft rise/fade, bauhaus = hard slide/snap), mirrors for RTL/LTR, and steps aside entirely for `prefers-reduced-motion`, touch devices and printing. If GSAP fails to load, `script.js` falls back to its original CSS/IntersectionObserver reveals. See `MOTION.md` for details.

## 04 / Language & Direction

This is a bilingual interface, not simply an English page with translated labels.

| Locale | Direction | Script |
|---|---|---|
| فارسی (`fa`) | RTL | Persian |
| English (`en`) | LTR | Latin |

Language-specific content is maintained in the frontend content source. Page components render according to the active locale.

The architecture accounts for:

- Direction-aware navigation.
- Persian and English typography.
- Language-dependent labels and descriptions.
- Consistent page structure across both locales.

## 05 / Project Showcase

The portfolio is designed to represent real, independently developed projects.

| Project | Domain | Live experience |
|---|---|---|
| **Negar** | Canvas drawing / web application | [Open ↗](https://here-is-leo.ir/Negar/) |
| **Alborz** | Metadata forensics / privacy | [Open ↗](https://here-is-leo.ir/Alborz/) |
| **RaiYar Roshan** | Voting and polling automation | [Open ↗](https://here-is-leo.ir/Ahmadi-Roshan) |
| **N3XUS** | Experimental security hardware | [Open ↗](https://here-is-leo.github.io/N3XUS/) |
| **Marshall** | Hardware / embedded experiments | [Open ↗](https://here-is-leo.github.io/Marshall/Marshall.html) |

Project entries include metadata such as descriptions, technologies, dates, repository links and live destinations.

The project renderer uses the active language and builds the project cards dynamically. Additional live destinations are mapped through `live-addon.js`.

## 06 / Technical Structure

```text
here-is-leo.github.io/
│
├── index.html
├── about.html
├── projects.html
├── repos.html
├── blog.html
├── resume.html
├── admin.html
├── 404.html
│
├── content.js
├── blog-data.js
├── script.js
├── design-switcher.js
├── live-addon.js
├── cms-override.js
├── motion.js
│
├── style.css
├── style-classic.css
├── motion.css
├── print.css
│
├── Ilia-Farahani-Resume.pdf
├── Ilia-Farahani-Resume-EN.pdf
│
├── assets/
│   ├── vendor/gsap/
│   └── fonts/            (self-hosted Vazirmatn + Outfit, OFL)
├── tools/                (prerender.mjs, make-resume-pdf.mjs — need Playwright)
├── Negar/
│
├── CNAME
├── llms.txt
├── robots.txt
├── sitemap.xml
└── site.webmanifest
```

### Core responsibilities

| File | Responsibility |
|---|---|
| `index.html` | Main landing page and document metadata |
| `content.js` | Main bilingual website content |
| `script.js` | Shared frontend behavior |
| `design-switcher.js` | Design preference and stylesheet switching |
| `style.css` | Bauhaus design system |
| `style-classic.css` | Classic design system |
| `motion.js` | GSAP motion layer: preloader, curtain transitions, hero intro, scroll reveals, cursor |
| `motion.css` | Styles that belong to the motion layer (curtain, progress bar, split words, confetti) |
| `assets/vendor/gsap/` | GSAP 3 core + plugins, served locally |
| `assets/fonts/` | Self-hosted variable fonts (no Google Fonts request) |
| `print.css` | Paper layout for every page; tuned for the résumé |
| `tools/prerender.mjs` | Writes the default Persian content into the static HTML (SEO / no-JS) — run after editing `content.js` or `blog-data.js` |
| `tools/make-resume-pdf.mjs` | Regenerates the two downloadable résumé PDFs from `resume.html` |
| `projects.html` | Dynamic project presentation |
| `repos.html` | Repository presentation |
| `blog-data.js` | Blog post data |
| `live-addon.js` | Additional project entries and live destinations |
| `admin.html` | API-backed invitation management dashboard |
| `404.html` | Custom error page |

## 07 / System Flow

```mermaid
flowchart TD
    A["Visitor"] --> B["HTML Pages"]
    B --> C["Shared JavaScript"]
    C --> D["Language Selection"]
    C --> E["Theme & Design Selection"]
    C --> F["Content Rendering"]
    F --> G["Projects"]
    F --> H["Repositories"]
    F --> I["Blog"]
    D --> J["Persian / RTL"]
    D --> K["English / LTR"]
    E --> L["Classic"]
    E --> M["Bauhaus"]
    G --> N["Live Project Destinations"]
```

The site is composed of page-level HTML documents, shared frontend logic, data sources and independent stylesheets.

## 08 / Engineering Decisions

### Why Vanilla JavaScript?

The frontend deliberately avoids unnecessary framework dependencies.

This is a conscious architectural decision, not an attempt to avoid modern tooling.

For this project, native HTML, CSS and JavaScript provide:

- Direct control over rendering and behavior.
- No mandatory build step.
- A smaller dependency surface.
- Straightforward local development.
- Easier debugging of the actual browser runtime.
- A simpler deployment workflow.

### Data-driven content

The website separates much of its content from its presentation.

`content.js` provides the main bilingual content, while `blog-data.js` stores blog entries. Page scripts use those sources to populate the relevant interface elements.

This keeps content updates separate from structural markup.

### Design persistence

The design switcher stores the selected design in browser storage and resolves the stylesheet before rendering. This avoids unnecessarily showing one design before switching to another.

## 09 / Search & Discoverability

The repository includes several files dedicated to how the website is understood by search engines and other software:

| File / Feature | Purpose |
|---|---|
| `sitemap.xml` | Declares discoverable website URLs |
| `robots.txt` | Crawler access rules |
| `llms.txt` | Structured site information for language-model crawlers |
| Canonical URLs | Preferred page addresses |
| Open Graph | Social sharing metadata |
| JSON-LD | Structured entity and website information |
| `site.webmanifest` | Web application metadata |

The main pages also define page-specific metadata rather than relying exclusively on a single global description.

## 10 / Local Development

### Requirements

- Git
- A modern web browser
- Python or Node.js for a local static server

### Clone

```bash
git clone https://github.com/here-is-leo/here-is-leo.github.io.git

cd here-is-leo.github.io
```

### Run with Python

```bash
python -m http.server 8000
```

### Or use Node.js

```bash
npx serve .
```

Open:

```text
http://localhost:8000
```

No dependency installation or frontend build command is required for the static website.

## 11 / External Services

Some parts of the website communicate with services outside this repository.

For example, the invitation management dashboard in `admin.html` communicates with the API hosted at:

```text
https://date.here-is-leo.ir
```

The static website and its API-backed features should therefore be considered separate deployment components.

## 12 / Design Principles

```text
CLARITY OVER COMPLEXITY
CONTROL OVER CONVENIENCE
NATIVE WEB OVER UNNECESSARY ABSTRACTION
FUNCTION OVER DECORATION
```

The project evolves through real implementation rather than a fixed template.

Its design and engineering decisions are guided by a few principles:

- Keep the interface coherent across pages.
- Make language and direction first-class concerns.
- Avoid dependencies without a clear purpose.
- Keep project information maintainable.
- Treat performance, accessibility and usability as engineering concerns.
- Let visual design support the content instead of competing with it.

---

<div align="center">

## HERE-IS-LEO

**A digital workspace. An evolving engineering project.**

<br/>

<a href="https://here-is-leo.ir">
  <img src="https://img.shields.io/badge/EXPLORE%20THE%20WEBSITE-00D4FF?style=for-the-badge&logo=googlechrome&logoColor=07111F&labelColor=07111F" />
</a>

<br/><br/>

<a href="https://github.com/here-is-leo">GitHub</a>
&nbsp;·&nbsp;
<a href="https://here-is-leo.ir">Website</a>
&nbsp;·&nbsp;
<a href="mailto:ilyafarahanii@gmail.com">Contact</a>

<br/><br/>

<sub>Designed and engineered by Ilia Farahani (Leo).</sub>

<sub>© 2026 HERE-IS-LEO. All rights reserved.</sub>

</div>
