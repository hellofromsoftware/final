# Backlog Audit

A working list of visual, usability, accessibility, and missing-feature issues for the ONEBYZEROBIZ landing page.

## Visual Bugs

1. **Top app bar stays transparent when scrolling and obscures the app-bar links.**
   - ![transparent navbar over hero](backlog_audit_attachments/bug-01a-nav-transparent-over-hero.png)
   - ![anchor heading clipped under transparent navbar](backlog_audit_attachments/bug-01b-nav-transparent-section-clipped.png)
   - Current live state over a white section (the whole navbar disappears):
     ![transparent navbar over white section](backlog_audit_attachments/bug-01-nav-transparent-white.png)
   - Root cause: `script.js` is commented out in `index.html:25`, so `.scrolled` is never applied.
   - Root cause: even when enabled, `script.js:1-8` adds `.scrolled` to `#navbarNav` (the collapse `<div>`) instead of the `<nav class="custom-navbar">` targeted by `style.css:1002-1014`.
   - Root cause: `.nav-link { color: white !important; }` (`style.css:75-81`) outranks `.custom-navbar.scrolled .nav-link { color: #222; }` (`style.css:1012-1014`), so fixing the JS alone will still leave the links white.
   - Fix: remove the `!important` (or scope it) **and** apply `.scrolled` to the `<nav>` element, e.g. `document.querySelector('.custom-navbar')`.

2. **Brand and mobile toggle stay white on the white "scrolled" bar.**
   - `.custom-navbar.scrolled` only recolors `.nav-link`; `.navbar-brand` has no active color rule (`style.css:35-39` is commented out) and `navbar-dark` (`index.html:32`) renders the brand and toggler icon white.
   - Normal state:
     ![normal navbar at top](backlog_audit_attachments/bug-06b-nav-normal-top.png)
   - Simulated scrolled state (`.scrolled` added manually because the JS is disabled) — bar turns white, brand/toggler/links vanish:
     ![simulated scrolled navbar](backlog_audit_attachments/bug-07-nav-scrolled-simulated.png)
   - The toggler icon is a white SVG background; recolor it via CSS `filter`/a custom SVG, or drop `navbar-dark`. Note that `navbar-dark` also controls other nav tokens, and the links still stay white because of bug #1.

3. **Mobile nav menu has no background panel.**
   - `.custom-navbar` is transparent (`style.css:997`) and `.navbar-collapse` has no background, so menu items float over page content. `padding: 20px 50px` (`style.css:996`) is also not reduced on mobile.
   - Over the hero:
     ![mobile menu over hero](backlog_audit_attachments/bug-06-mobile-menu-no-bg.png)
   - Over a white section (links effectively disappear):
     ![mobile menu over white section](backlog_audit_attachments/bug-08-mobile-menu-over-white.png)
   - Fix: add a solid background to `.navbar-collapse` scoped to `@media (max-width: 991.98px)` to match `navbar-expand-lg` (a 768px breakpoint misses tablets), reduce the 50px horizontal padding, and keep the panel solid when expanded regardless of `.scrolled`.

4. **CTA contact block overflows and is clipped on mobile.**
   - `.cta-content h2 { font-size: 60px; }` (`style.css:518-522`) has no responsive override (only `h1` is reduced at `style.css:816-838`), and `body { overflow-x: hidden; }` (`style.css:19`) hides the overflow instead of wrapping it.
   - ![CTA email overflow on mobile](backlog_audit_attachments/bug-05-cta-email-overflow-mobile.png)
   - A smaller `font-size` alone will not fit `hellofromsoftware@gmail.com`. Add `overflow-wrap: anywhere` / `word-break: break-word`, and do not simply remove the global `overflow-x: hidden` (it may be masking other overflow).

5. **Hero "Our Services" link collides with the brand.**
   - `index.html:163-166` reuses `.nav-link` (`color: white !important`, no CTA styling), so it scrolls up under the transparent navbar and prints on top of `ONEBYZEROBIZ`.
   - ![hero link overlapping brand](backlog_audit_attachments/bug-03-hero-link-overlap.png)
   - Reusing `.nav-link` is the wrong primitive; give the link a dedicated class. The real issue is a fixed, transparent navbar over centered hero content (`style.css:121-126`), so `z-index` is not the fix.

6. **Accent color is inconsistent.**
   - The wordmark uses `#05c5c5` (`index.html:1970`) while the footer bottom bar uses `#05d893` (`index.html:2061`, `:2070`). The `--green` token is `#05c5c5` (`style.css:2`) but `.feature-icon` uses `rgba(0, 230, 118, …)` (`style.css:1174`).
   - ![footer accent mismatch](backlog_audit_attachments/bug-04-footer-accent.png)
   - Inline hex values override `:root`, so changing the token is not enough — update the inline `#05d893` usages too. Note `--green` and `--dark` are both `#05c5c5`.

7. **Fixed pixel card heights cause unequal gaps or overflow.**
   - `.feature-card { height: 500px }` (`style.css:378`), `.feature-card1 { height: 300px }` (`style.css:860`), `.feature-card2 { height: 350px }` (`style.css:894`), `.feature-card10 { height: 350px }` (`style.css:1156`). Long copy (e.g. the AI Automation card) can overflow at narrow widths.
   - The heights are accurate, but `feature-card1`/`feature-card2` are **unused** in the live HTML, and the cards have no `overflow: hidden`, so content *spills* rather than clips. `min-height: auto` alone will not equalize rows: use `height: 100%` on cards inside stretched Bootstrap columns (`h-100`), scope the fix to `feature-card` and `feature-card10`, and note that the 500px height creates large gaps for short cards.

8. **Dead or incorrect image references.**
   - `.cta-section3` points at `close-up-smiley-people-work 1.png` (`style.css:1129`), which is not in the repo.
   - `.parallax-section` hotlinks an Unsplash image (`style.css:287`), so it breaks offline.
   - `id="solutions"` (`index.html:450`) is never linked from navigation (orphan anchor).
   - Point the background at an existing asset (or restore the commented `smiley-couple-shopping-online-laptop 1.png`) and self-host the parallax image. Both the missing asset and the Unsplash hotlink are referenced only by commented-out/dead code today, so there is no live breakage yet. Link or remove the orphan `#solutions`.

## Usability Bugs

1. **App bar → Services opens "Who We Are", not "Our Services".**
   - Root cause: `id="services"` is duplicated four times — `index.html:203` (Who We Are), `:259` (Our Services), `:920` (Industries We Serve), `:1071` (Why Choose Us). Browsers always jump to the first match.
   - `id="connect"` is also duplicated three times in live markup (`index.html:767`, `:1207`, `:1529`); two more (`:603`, `:809`) are inside comments and not in the DOM.
   - Duplicate IDs are invalid HTML and break in-page navigation and accessibility tooling.
   - Fix: keep `id="services"` on the **"Our Services"** section (`:259`) and rename `:203`/`:920`/`:1071` (e.g. `who-we-are`, `industries`, `why-choose-us`). Keep the first `id="connect"` (`:767`) and rename the other two. Update the nav (`:58`), hero (`:164`), and footer (`:2023`) links, which all point at `#services`. Renaming IDs can break external deep links.

2. **Anchor navigation is inconsistent; headings land under the fixed navbar.**
   - The navbar is `position: fixed` (`style.css:991-1000`, plus Bootstrap `fixed-top` at `index.html:36`), but there is no `scroll-padding-top` / `scroll-margin-top` anywhere.
   - The missing offset is real, but the symptom is overstated: `.section { padding: 120px 0 }` (`style.css:346-350`) and the CTA padding/flex centering (`style.css:465-494`) mean most headed sections already clear the ~80px bar — the offset merely *varies* per section.
   - Fix: add `scroll-padding-top: ~90px` on `html` (2×20px nav padding + brand). Use one mechanism (not both) and remember `script.js` is commented out, so `.scrolled` never applies.

3. **Homepage "Our Services" link opens "Who We Are".**
   - Same duplicate-`id` root cause as #1; the hero link points at `#services` (`index.html:164`).
   - This is fixed by the item #1 ID rename; after that, `#services` resolves to the "Our Services" section.

4. **No active-section indication.**
   - Scrollspy is commented out (`index.html:29`, `data-bs-spy`) and not replaced, so users get no feedback about the current section.
   - Uncommenting alone will not work. It also needs: an `id="mainNavbar"` target (the nav at `:36` has none), `data-bs-root-margin` instead of the removed BS4 `data-bs-offset` (Bootstrap 5.2+), duplicate IDs fixed, and an `.nav-link.active` style.

5. **Two competing "about" sections.**
   - "Who We Are" (`index.html:213`) and "About Us" (`index.html:1827`) overlap in purpose, and the nav "About Us" jumps to the lower one.
   - Editorial decision: merge or differentiate. Coordinate with item #1: the "Who We Are" block currently owns the duplicate `id="services"`, so naming it `about` would create a new duplicate with `:1822`.

6. **Solutions section is unreachable.**
   - `#solutions` (`index.html:450`) is not in the nav or footer, so the section has no entry point.
   - Add it to the nav/footer (and the scrollspy nav if re-enabled), or remove/merge the section.

7. **Contact details are not actionable.**
   - No `mailto:` or `tel:` links exist. Update the CTA (`index.html:787-789`) and the footer (`index.html:2005-2011`).
   - Wrap the values in `<a href="mailto:hellofromsoftware@gmail.com">` and `<a href="tel:+919674051222">` (no spaces) — but first fix the invalid `<p><h2>` nesting at `:788-790`.

8. **Service-card copy reads as unfinished fragments.**
   - "03 Web & Mobile Apps" (`index.html:347-353`) is a topic list, and "05 System Integration / ERP / CRM" (`index.html:403-407`) is three disconnected sentences.
   - Editorial rewrite: use noun-led bullets or 2–3 value sentences per card.

## Accessibility Bugs

1. **Keyboard navigation is inconsistent; focus reportedly jumps to the bottom of the page after the app bar.**
   - No `:focus-visible`/`:focus`/`outline` rules and no skip link exist.
   - The missing focus styles and skip link are real, but the "jumps to the bottom" symptom cannot be verified statically and is unlikely to be pure tab order; it is more plausibly related to the malformed `</li>` (item #2) or the fixed transparent navbar.
   - A skip link needs a real target: add `<main id="main-content">` (there is no `<main>` today), make the skip link the first focusable element (visually hidden until focus), and add `scroll-margin-top` so the fixed bar does not cover focused/anchored targets. Add `:focus-visible` outlines rather than removing the UA outline without a replacement.

2. **Broken heading structure and invalid nesting.**
   - Multiple `<h1>` elements (11 active): `index.html:154, 475, 771, 1211, 1283, 1347, 1412, 1479, 1533, 1538, 1543`.
   - Invalid nesting: `<h1>` wrapping `<div>/<h3>/<p>` (`index.html:475-522`), `<p>` wrapping `<h2>` (`index.html:788-790`), and `<h4>` wrapping `<hr>` (`index.html:1272-1275`, `:1331-1336`, `:1396`, `:1463`).
   - Heading levels skip from `h6` ("Step 1") to `h3` and `h4`.
   - Stray `</li>` at `index.html:81` (its opening `<li>` at `:73` is commented out), and an unbalanced `</div>` at `:1255`.
   - Correct approach: exactly one `h1` (hero); replace `<h1>01…04</h1>` with non-heading elements (spans) or fold the number into the step heading; convert the solutions `<h1>` wrapper to `<h2>` + `<h3>` cards; delete the stray `</li>`; unwrap `<p><h2>`; move `<hr>` out of `<h4>`; make step titles `h3` and details `h4` consistently.

3. **Color-contrast failures.**
   - `#05c5c5` on white is **2.14:1** — used for card numbers (`.feature-icon`, `style.css:386-398`) and for `.nav-link:hover` when the bar is white (`style.css:83`). Fails for both normal and large text.
   - Footer `h5` at `#86868b` on `#1e2e47` is **3.77:1** — passes only for large text (fails normal).
   - For context, `#05c5c5` on `#1e2e47` is 6.38:1 (passes).
   - `.dark-section` sets `color: white` with no background (`style.css:621-625`).
   - `.dark-section` is currently latent (all active About Us text has inline colors), but note that `--dark` is teal (`#05c5c5`), so uncommenting `background: var(--dark)` would produce white-on-teal at ~2.1:1 — set a real dark background (`#1e2e47`) instead. Lighten the footer gray to ~`#a1a1a6`+ and darken the teal (≈`#007a7a` for 4.5:1) or reserve it for large text.

4. **Images lack useful alt text and dimensions.**
   - The full-width image at `index.html:1945` has no `alt`; all eight value icons use `alt="icon"` (e.g. `:1591, 1617, 1643, 1669, 1703, 1728, 1754, 1780`). No `width`/`height`/`loading` attributes exist.
   - Use `alt=""` for the decorative check icons. Give the hero image a descriptive `alt` (or `alt=""` if decorative) plus intrinsic `width`/`height` and `loading="lazy"`/`decoding="async"`. The 48px inline icon sizes mitigate CLS; the hero image has none.

5. **Missing landmarks and ARIA on the nav.**
   - No `<main>` or `<header>` landmarks. The hamburger button (`index.html:45-47`) has no `aria-label`, `aria-controls`, or `aria-expanded`.
   - Add `<main>` (and `<header>`), then give the button `aria-label="Toggle navigation"`, `aria-controls="navbarNav"`, and `aria-expanded`. Duplicate IDs (see Usability #1) also make fragment targets and the proposed skip link ambiguous.

6. **No reduced-motion handling.**
   - Add a `prefers-reduced-motion` block for the hover transforms/animations.
   - Hover transforms exist (`style.css:383, 545, 600, 864, 898`); `@keyframes appear` is defined but unused. In the `@media (prefers-reduced-motion: reduce)` block, neutralize hover `translateY` and set `transition-duration`/`animation-duration` to `.01ms` — not just "animations".

## Misc. / Features that are Apparently Missing

1. **Homepage → Services (Our Services) cards are hover-only.**
   - The individual sections (01: Custom Software Development, 02: AI Automation and Machine Learning, etc.) are plain `<div class="feature-card">` elements (`index.html:282, 309, 336, 368, 392, 415`) with no link, `href`, `tabindex`, or `role`. Only `.feature-card:hover` (`style.css:383-386`) reacts.
   - Make `.feature-card` itself the anchor (with `display: block; color: inherit; text-decoration: none`) or wrap it in one, add `:focus-visible`, and set a pointer cursor. If a JS click handler is chosen instead, the `script.js` tag at `index.html:25` must be uncommented first.

2. **Homepage → Connect (Ready to Start Your Project) contact options.**
   - Make the email address a `mailto:` link and the phone number a `tel:` link (see #5). CTA markup is at `index.html:787`/`:789`, footer at `:2005`/`:2011`; neither is linked today.
   - Optionally add a form that captures the prospective client's info/questions. But that is not viable while keeping this a static site without a form service (e.g. Formspree/Netlify Forms) or a prefilled `mailto:`.
   - Note: the three live `id="connect"` sections mean `#connect` only ever jumps to the first.

3. **Homepage → Process (How We Work) info feels incomplete.**
   - Each step is a single sentence (`index.html:1307-1313, 1371-1374, 1436-1441, 1503-1507`), the `col-lg-4` columns are literally empty (`:1267-1269, 1327, 1392, 1459`), and heading levels skip (`h2` → `h1` step number → `h6` → `h3` → `h4`).
   - The `h1` step numbers (`01`–`04`) are decorative (styled to 128px at `style.css:922-926`), so they should not be headings. Demote them to `<span>`/`<p class="step-num">`, make "Step N" a `<p>`, keep one `<h3>` per step, remove the empty `col-lg-4`, move `<hr>` out of `<h4>`, and fix the unbalanced `</div>` at `:1255`.

4. **Use stock photos and organize images for better modularity.**
   - `close-up-smiley-people-work 1.png` is absent; `style.css:1129` references it in `.cta-section3`. `style.css:287` hotlinks an Unsplash image in `.parallax-section`. Filenames contain spaces and duplicate suffixes (`close-up-smiling-employee 2.jpg`, `big-question-mark-blackboard 1 (1).png`), and unused files remain (`busy-woman-doing-many-things-same-time 1.png`, `pexels-tiger-lily-7109063.jpg`, `big-question-mark-blackboard 1.png`).
   - The missing asset and Unsplash hotlink are referenced only by commented-out/dead code (`.cta-section3`, the old hero), so there is no live breakage — but they will break as soon as that code is restored. Unused files are confirmed by grep. When renaming, update escaped CSS selectors (precedent: `close-up-executive-making-phone-call\ 1.png` at `style.css:482`), and confirm there is no plan to restore commented-only assets before deleting them.

5. **Use a VoIP number for the public phone.**
   - Avoid a personal number to reduce spam and privacy risk.
   - This is a business/policy decision, not a code claim; the repo cannot establish whether `+919674051222` is personal. It appears twice (`index.html:789`, `:2011`) and must be changed in both places.

6. **Missing page metadata.**
   - The `<head>` currently has only charset, viewport, title, and stylesheets (`index.html:4-27`).
   - Add a favicon, `<meta name="description">`, Open Graph/Twitter tags, `canonical`, and `theme-color`. Use a descriptive title. `og:image` needs an absolute URL; point it at a real asset such as `pexels-kampus-8190816.jpg` (used live at `:1945`) on the deployed domain.

7. **Content polish.**
   - "Get in touch!." has double punctuation (`index.html:782`).
   - Footer `&copy All rights reserved` is missing `;`, spacing, and year (`index.html:2069-2070`).
   - "Our Key solutions" has inconsistent capitalization (`index.html:459`).
   - Contact details are duplicated in the CTA (`:787`/`:789`) and footer (`:2005`/`:2011`).
   - For a static site, "single source of truth" means choosing the footer as canonical and having the CTA link to it via an in-page anchor (not a template variable).

8. **Repository lacks a proper README.**
   - There is no `README` anywhere in the repo (root contains `index.html`, `style.css`, `script.js`, `Backlog_Audit.md`, image assets, and `.github/workflows`; no `README.md`).
   - Add a README covering what the project is, how to preview it locally (e.g. a static file server), the project structure, asset/naming conventions, and how it is deployed. This also makes onboarding and handoff much easier.
