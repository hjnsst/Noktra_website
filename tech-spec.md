# Symmetrix - Technical Specification

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^19 | UI framework |
| react-dom | ^19 | DOM renderer |
| vite | ^6 | Build tool |
| @vitejs/plugin-react | ^4 | Vite React integration |
| tailwindcss | ^4 | Utility-first CSS |
| @tailwindcss/vite | ^4 | Tailwind Vite plugin |
| gsap | ^3.12 | Animation engine (ScrollTrigger, SplitText plugins) |
| lenis | ^1.2 | Smooth scroll |
| splitting | ^1.0 | Character-level text splitting for hero typography |
| typescript | ^5.7 | Type safety |
| @types/react | ^19 | React type definitions |
| @types/react-dom | ^19 | ReactDOM type definitions |

**Fonts**: Noto Sans JP (400, 700) via Google Fonts CDN link in `index.html` — no npm package needed.

---

## Component Inventory

### Layout (shared across page)

| Component | Source | Notes |
|-----------|--------|-------|
| Header | Custom | Fixed nav with scroll-state transition (transparent → solid), dropdown menus on hover, mobile hamburger overlay |
| Footer | Custom | 5-column link grid on dark background, multi-section layout |
| BackToTop | Custom | Fixed position, appears after 300px scroll |

### Sections (page-specific, used once)

| Component | Notes |
|-----------|-------|
| HeroSection | Full-viewport video bg, 3D "COMPANY" text, glass-morphism cards, diagonal clip-path separator |
| InformationSection | Number count-up, parallax bg, text + CTA |
| NewsSection | Category filter tabs, horizontal-scroll news list |
| BusinessContentSection | Large typographic divider with colored initial |
| SolutionsSection | 4 alternating two-column rows with scroll-driven bg wipes |
| ProductSection | 4-slide carousel with dot pagination |
| CTACardsSection | Two 50/50 image cards with overlays |

### Reusable Components

| Component | Used By | Notes |
|-----------|---------|-------|
| ScrollReveal | All sections | Wrapper component applying GSAP ScrollTrigger entrance animations |
| ImageReveal | SolutionsSection, ProductSection | Clip-path wipe + parallax combo |
| GhostButton | Multiple sections | Pill outline button with arrow icon |
| SectionLabel | Info, News, Product | Eyebrow (orange, uppercase) + Japanese title pair |
| SolutionRow | SolutionsSection (×4) | Single row with alternating layout direction |
| ProductSlide | ProductSection (×4) | Single carousel slide with number overlay |
| CTACard | CTACardsSection (×2) | Image background + overlay + centered text |
| GlassCard | HeroSection (×2) | Glass-morphism card with eyebrow/title/body |
| DiagonalSeparator | HeroSection | 7-line clip-path diagonal transition |

### Hooks

| Hook | Purpose |
|------|---------|
| useScrollReveal | Registers GSAP ScrollTrigger entrance animation on a ref |
| useLenis | Initializes and exposes Lenis instance for smooth scroll |
| useHeaderScroll | Tracks scroll position for header bg/border transition and active section |

---

## Animation Implementation

| Animation | Library | Approach | Complexity |
|-----------|---------|----------|------------|
| Hero 3D "COMPANY" text | Splitting + GSAP | Splitting.js for character DOM splitting, CSS `perspective`/`rotateX`/`rotateY` for 3D effect, GSAP stagger on load | High |
| Hero entrance sequence | GSAP timeline | Single timeline: video fade → character stagger → subtitle → cards sequential | High |
| Hero scroll pin + scale/fade | GSAP ScrollTrigger | Pin hero for 200vh, scrub scale(1→0.92) + opacity(1→0) | High |
| Diagonal clip-path separator | CSS | 7 absolutely-positioned divs with `clip-path: polygon()` — pure CSS, no JS | Low |
| Glass-morphism cards | CSS | `backdrop-filter: blur(12px)` + semi-transparent bg/border — pure CSS | Low |
| Video slow zoom | GSAP | scale 1→1.05 over 20s, yoyo infinite | Low |
| Information number count-up | GSAP | ScrollTrigger onEnter: gsap.to with snap to integers, 00→01 | Medium |
| CSS parallax background | CSS | `background-attachment: fixed` on section bg image — pure CSS | Low |
| News horizontal scroll | CSS | `overflow-x: auto` + `scroll-snap-type: x mandatory` — pure CSS | Low |
| News tab filter | React state | Active tab state filters visible items, CSS transition for opacity | Low |
| BUSINESS CONTENT title reveal | GSAP SplitText | SplitText chars, stagger from left with translateX, "B" in orange via class | Medium |
| Solution row scroll reveals | GSAP ScrollTrigger | Per-element opacity/translateY with stagger, triggered at top 80% | Medium |
| Solution scroll-driven bg wipe | GSAP ScrollTrigger | Full-width div: scaleX 0→1, scrubbed, transform-origin left | High |
| Solution decorative bg text | GSAP ScrollTrigger | opacity 0→0.04, translateX(-50px)→0, long duration | Low |
| Image clip-path wipe + parallax | GSAP ScrollTrigger | Two tweens: clip-path polygon animation (0.8s) + translateY scrubbed over scroll range | Medium |
| Product carousel | React state | Active slide index, CSS opacity crossfade transition between slides | Medium |
| CTA card hover zoom | CSS | `transition: transform 0.5s` on hover, image scale 1.05 | Low |
| Header scroll transition | GSAP ScrollTrigger | Toggle class at 100vh threshold for bg/border styles | Medium |
| Nav active section highlight | GSAP ScrollTrigger | One ScrollTrigger per section, onToggle updates active nav state | Medium |
| Back-to-top | GSAP | ScrollTrigger at 300px toggles visibility, click triggers gsap.to(window) scroll | Low |
| Footer entrance | GSAP ScrollTrigger | Standard opacity/translateY stagger on columns | Low |
| Global scroll reveals | GSAP ScrollTrigger | Reusable pattern: opacity 0→1, translateY(40px)→0, toggleActions "play none none none" | Medium |

---

## State & Logic

### News Category Filtering

NewsSection manages an `activeCategory` state. The 5 news items are filtered client-side based on the active tab. Only items matching the selected category are rendered. The "新着情報" (All/New) tab shows all items. This is purely presentational — no API calls.

### Product Carousel

ProductSection manages an `activeSlide` index (0–3). Dot pagination updates this index. Slide transitions use CSS `opacity` crossfade controlled by conditional classes. No external carousel library — the interaction scope (4 static slides, dots only) makes a custom implementation lighter than pulling in Swiper or similar.

### Header Scroll State Machine

Three visual states driven by scroll position:

| State | Trigger | Styles |
|-------|---------|--------|
| Transparent | Scroll < 100vh | bg transparent, border transparent |
| Solid | Scroll >= 100vh | bg rgba(255,255,255,0.95), backdrop-blur, border visible |
| Active section | ScrollTrigger per section | Corresponding nav link gets teal color |

The header also tracks which section is currently centered in viewport for active link highlighting — this requires one ScrollTrigger per content section, all with their `onToggle` callbacks updating a shared `activeSection` state.

### Lenis ↔ GSAP ScrollTrigger Bridge

Lenis handles smooth scrolling but GSAP ScrollTrigger reads native scroll position. A custom useLenis hook must wire Lenis's `scroll` event to `ScrollTrigger.update()` on every frame. Without this bridge, all scroll-driven animations (reveals, parallax, bg wipes, hero pin) will desynchronize from the actual scroll position.

### Hero Pin Behavior

The hero section is pinned for 200vh of additional scroll distance. During this pin, the hero content scales down and fades out. After unpinning, normal page flow resumes. This requires careful ScrollTrigger configuration:

- `trigger`: hero section element
- `pin`: true
- `scrub`: true (1:1 scroll-to-progress mapping)
- `end`: "+=200%" (200vh additional scroll)
- Animation: scale 1→0.92, opacity 1→0

The diagonal separator must remain visible during the pin (it's part of the hero's visual bottom edge) and should not be affected by the scale/opacity animation — it needs to be a sibling element outside the scaled container or use a separate ScrollTrigger.

---

## Other Key Decisions

**No shadcn/ui**: This is a purely presentational marketing site with no forms, dialogs, data tables, or standard UI patterns. All components are custom-styled. Adding shadcn would introduce unused infrastructure.

**No React Router**: Single-page site with no routing. All nav links are either anchor links to page sections or external URLs.

**Raw CSS for clip-path**: The diagonal separator uses `clip-path: polygon()` definitions — these are static CSS values with no dynamic calculation. No JS needed.

**Video handling**: Hero video is a self-hosted MP4 with `autoplay`, `muted`, `playsinline`, `loop`. Use a `<video>` element with `object-fit: cover`. Provide a poster/fallback frame for the initial load state before the video entrance animation begins.

**Image strategy**: All section images are decorative content images (not icons). They should be generated and placed in `/public/images/`. Use standard `<img>` tags with `loading="lazy"` for below-fold images. Hero video and first solution image can load eagerly.
