# Architecture Decision Records (ADR)

## 1. Matrix Terminal Portfolio Implementation
* **Date:** 2025-04-05
* **Context:** User requested a sleek, interactive single-page personal portfolio and CV website with a strict "The Matrix" aesthetic (dark hacker terminal vibe, glowing green monospaced text, digital rain background, retro-futuristic terminal windows) for Jaime López (Microsoft MVP and Enterprise Collaboration Architect). Content must be organized into specific labeled sections using data from the existing CV file.
* **Decision:** Build a pure vanilla HTML/CSS/JS SPA. Use canvas for digital rain, typewriter animation for hero, tabbed terminal windows for modular sections, and progress bars for skills. Extracted and adapted real professional data from `data/curriculum-vitae-jaime.md`. Created dedicated `css/matrix.css` and `js/matrix.js` for styling and interactivity. Added subtle effects (scanlines, glitches, easter eggs) to enhance the retro-futuristic feel without external dependencies.
* **Consequences:** 
  - Positive: Lightweight, fast, fully self-contained, authentic Matrix aesthetic, interactive and engaging. Matches all specified sections exactly.
  - Negative: No server-side rendering or advanced framework features (acceptable for portfolio). Manual maintenance of content if CV changes.

## 2. Content Sourcing & Fidelity
* **Date:** 2025-04-05
* **Context:** Need accurate professional data for initiatives, experience timeline, skills, and certifications.
* **Decision:** Use `data/curriculum-vitae-jaime.md` as the single source of truth. Map sections directly: SYSTEM_INITIATIVES from Technical Initiatives, LOGGED_EXPERIENCE from Professional Experience (with timestamp formatting), SKILL_MATRICES from skills list with visual progress indicators, CERTIFICATIONS as "Security Clearances".
* **Consequences:** High data accuracy and consistency. Easy future updates by editing the markdown source.

## 3. Background & Visual Effects
* **Date:** 2025-04-05
* **Context:** Requirement for "subtle falling digital rain elements in the background".
* **Decision:** Implement full-screen HTML5 Canvas with Matrix-style katakana/symbol rain. Use low opacity, trail fading, and responsive resizing. Combined with CSS scanline overlays and glow effects.
* **Consequences:** Strong visual identity. Performance-friendly (canvas is efficient). Can be toggled or slowed via JS if needed.

## 4. Interactivity Patterns
* **Date:** 2025-04-05
* **Context:** Need interactive terminal-style windows/tabs.
* **Decision:** Tab navigation with active states. Typewriter effect on load. Animated progress bars triggered on section reveal. Click-to-scan flash effects. Keyboard support and Konami/matrix easter egg for delight.
* **Consequences:** Feels alive and "hacker terminal"-like. Improves UX without overcomplicating the retro aesthetic.

## 5. Enhanced Terminal Typography & Readability Layer
* **Date:** 2025-04-06
* **Context:** User requested improved typography hierarchy, line spacing, and contrast for long-form content in terminal windows to reduce eye strain while preserving the Matrix cyberpunk aesthetic. Requirements included CSS variables, `.readable-text` classes, scan-grid overlays, and a keyboard-toggled high-contrast mode.
* **Decision:** Extended `css/matrix.css` with new CSS custom properties (`--line-height-readable`, `--letter-spacing-mono`, `--grid-opacity`), added `.readable-text` utility and global paragraph/list rules for line-height ≥1.6 and tuned monospace spacing. Introduced subtle grid overlay via `::before` pseudo-element on `.window-body` (z-index 0 to stay behind text). Updated `index.html` to apply `readable-text` class to all `window-body` and key content paragraphs. Extended `js/matrix.js` with `initReadabilityToggle()` and `toggleHighContrastMode()` functions; bound to '/' key (reassigned tab cycling to ']' to prevent conflict). High-contrast mode boosts contrast via brighter greens and stronger text-shadows while keeping palette intact.
* **Consequences:** 
  - Positive: Significantly improved scanability and readability for dense content without breaking retro terminal feel. Subtle grid adds visual depth. Toggle provides user control and meets all acceptance criteria. Backward compatible.
  - Negative: Minor increase in CSS specificity; keyboard shortcut change may require user re-learning for tab navigation (documented in console). Grid overlay requires careful opacity tuning to avoid contrast loss.

## 6. Cyberpunk + The Matrix Aesthetic Reshape
* **Date:** 2025-04-07
* **Context:** User requested to reshape and reimplement the style, layout and design to accomplish a Cyberpunk and The Matrix aesthetic. The existing implementation was a pure Matrix terminal (green phosphor, rain, retro chrome). Need to blend in Cyberpunk 2077 elements: neon magenta/pink/cyan accents, holographic chrome, glitches, CRT flicker, HUD overlays, intense layered glows, fragmented UI, while preserving core Matrix identity, all content, interactivity, and readability features.
* **Decision:** Major visual and structural redesign across three files:
  - `css/matrix.css`: Complete palette expansion with cyberpunk neons, new `.cyber-hud`, multi-glow variables, enhanced scanlines/grids, glitch keyframes, cyberware-style skills grid, access-node certs, dynamic progress bars.
  - `index.html`: Added fixed cyberpunk HUD bar, updated titles/labels ("CYBERDECK", "NETRUNNER"), pink accent borders, `cyber-text` classes, status enhancements.
  - `js/matrix.js`: Glitchy typewriter, hue-cycling rain canvas, tab flash effects, intense `triggerMatrixGlitch(intense)`, `initCyberpunkFlicker()`, random title corruption, expanded easter eggs ("cyberpunk", "jackin"), `jackIn()` API.
  - Preserved all original sections, data fidelity, tab system, progress animation, '/' readability toggle (now with pink/cyan boosts).
  - Updated `reasoning.md` and appended this ADR entry.
* **Consequences:** 
  - Positive: Dramatic immersive fusion of aesthetics. Much richer visual feedback, more easter eggs, stronger "netrunner in the matrix" feel. All prior functionality and content preserved. High user delight.
  - Negative: Increased CSS/JS complexity (still vanilla and performant). Glitch effects require careful probability tuning to avoid distraction. HUD adds a small fixed element (acceptable for immersion).

## 7. Dual-Theme System: The Matrix + Cyberpunk with HUD Style Switcher
* **Date:** 2025-04-08
* **Context:** User requested a new style based on Cyberpunk colors and tones, a new layout, and specifically a HUD button to switch from The Matrix style to the Cyberpunk one. Previous work had blended aesthetics but did not provide a clean toggleable dual-theme experience or distinct layout per theme.
* **Decision:** Refactored the entire styling and interaction layer into a true dual-theme architecture:
  - Default `theme-matrix` on `<body>` (pure phosphor green terminal).
  - `.theme-cyberpunk` class applies full Cyberpunk 2077 palette (neon pink #ff00aa, cyan #00ffff, purple, red, yellow) + multi-glows.
  - New Cyberpunk-only layout: CSS Grid on `.data-sections` (full-width initiatives/experience, side-by-side skills + certs on ≥960px desktop).
  - Added fixed HUD button (`#style-toggle.hud-btn`) inside existing `.cyber-hud`.
  - `js/matrix.js`: `initStyleSwitcher()`, theme-aware canvas rain (`getThemeColors()`), keyboard 'S' shortcut, visual feedback on switch (glitch + rain boost).
  - All effects (tab flashes, scanlines, progress bars, glitches, status clicks) now adapt to current theme.
  - Preserved 100% of prior content, tabs, typewriter, readability (/), easter eggs, and vanilla stack.
  - Updated `index.html`, `css/matrix.css`, `js/matrix.js`, `reasoning.md`, and this ADR.
* **Consequences:** 
  - Positive: Clean separation of aesthetics. Users can instantly switch via prominent HUD button or 'S' key. Cyberpunk mode delivers distinctly new layout + intense neon experience while Matrix mode remains pure and classic. High delight and flexibility. No regressions.
  - Negative: Increased CSS/JS surface area for theme overrides (still lightweight and performant). Rain now dynamically recolors (positive side-effect). Requires body class management.


## 8. Matrix Rain Background Restricted to The Matrix Theme Only
* **Date:** 2025-04-09
* **Context:** User requested a background of Japanese characters falling from top to bottom (as in The Matrix movie) that appears *only* for The Matrix stylesheet/theme. The project already had a canvas-based digital rain (with katakana/Japanese chars) that was active in both dual themes (matrix + cyberpunk), with color cycling in cyberpunk.
* **Decision:** Added a targeted CSS rule in `css/matrix.css` to hide `#matrix-bg` (the canvas container) exclusively under `.theme-cyberpunk`. The rain remains fully functional and visible only when `theme-matrix` (or no cyberpunk class) is active on `<body>`. No changes to JS rain logic or HTML structure needed, as visibility control via CSS cleanly enforces "Matrix stylesheet only". Preserved all prior dual-theme behavior, switcher, and effects.
* **Consequences:** 
  - Positive: Exact match to request. Pure Matrix experience gets the iconic falling Japanese characters rain. Cyberpunk theme stays distinct without the classic Matrix rain (uses its own neon overlays/grids instead). Lightweight, no JS changes, backward compatible.
  - Negative: Rain animation still runs in background when cyberpunk (minor CPU, but canvas is efficient and hidden). If stricter, could pause via JS on theme switch (future enhancement if needed).
## 9. Complete Matrix Terminal Portfolio Implementation (Pure The Matrix Aesthetic)
* **Date:** 2025-04-10
* **Context:** User requested a sleek, interactive single-page personal portfolio and CV website with a strict "The Matrix" aesthetic (cyberpunk dark vibe, glowing green monospaced text, subtle falling digital rain elements in the background, retro-futuristic terminal windows) for Jaime López (Microsoft MVP and Enterprise Collaboration Architect). The existing source files were empty. All professional data must come from `data/curriculum-vitae-jaime.md`. Prior project history contained dual-theme experiments, but the current request demanded a focused, pure Matrix experience.
* **Decision:** Re-implemented the entire site from scratch using pure vanilla HTML/CSS/JS (no frameworks). 
  - `index.html`: Full semantic SPA with hero console, tabbed terminal windows matching exact section labels ([SYSTEM_INITIATIVES], [LOGGED_EXPERIENCE], etc.), and footer.
  - `css/matrix.css`: Complete Matrix styling — phosphor green palette (#00ff41), VT323/Share Tech Mono fonts, terminal chrome, scanlines, CRT flicker, glitch keyframes, progress bars, readable-text layer, responsive grid.
  - `js/matrix.js`: Canvas-based digital rain (authentic katakana + symbols), typewriter boot sequence, tab navigation (click + `]` key), staggered animated skill progress bars, click-to-scan interactions, Konami code + multiple easter eggs (`/`, `r`, `m`), high-contrast readability toggle.
  - All content faithfully extracted and formatted from the CV file (initiatives, experience logs, skills with realistic %, certifications as clearances, comms links).
  - Updated `reasoning.md` and appended this ADR entry.
* **Consequences:** 
  - Positive: Clean, self-contained, fast-loading, highly immersive "hacker terminal" experience. Perfect visual and data fidelity to the request. All prior best practices (canvas rain, tabs, typewriter, accessibility) preserved and enhanced. Easy to host statically.
  - Negative: Content is static (manual sync if CV changes). Rain and effects are Matrix-only (no dual theme in this build to strictly honor the current request). Minor increase in file size due to rich CSS/JS but remains lightweight (<50KB total assets).

## 10. Dedicated Matrix "Node Link" Overlay
* **Date:** 2025-04-11
* **Context:** User requested a prominent "Establish Connection" button in the hero that triggers a full-screen comms overlay. Goal: make professional contact feel like entering a secure Matrix node, reinforcing the cyberpunk brand while ensuring comms are front-and-center for hirers. Must meet specific acceptance criteria around grid, copy-to-clipboard, keyboard/escape accessibility, and harmonious styling.
* **Decision:** Extended the existing pure Matrix terminal portfolio (ADR #9) using vanilla stack:
  - `index.html`: Added `.hero-actions` + `#node-link-btn` (distinct terminal button) + complete `#node-link-overlay` markup (backdrop, panel, contacts grid with copy buttons, links, footer).
  - `js/matrix.js`: New `initNodeLinkOverlay()` with show/hide, clipboard (modern + fallback), thematic effects (glitch + rain boost on open), keyboard bindings (ESC close, 'c' open), focus management, and exposed API.
  - `css/matrix.css`: New hero button styles (scan sweep, glows) + full overlay system (`.node-overlay`, grid contacts, scanline animations, copy states, responsive, accessibility focus).
  - Preserved 100% of prior functionality (rain, tabs, typewriter, glitches, readability, etc.).
  - Updated `reasoning.md` and appended this ADR entry.
* **Consequences:** 
  - Positive: Delivers memorable thematic engagement. Beautiful, accessible comms grid with instant copy. Button harmonizes perfectly with glitch/title effects. Keyboard-first UX. No new dependencies or regressions.
  - Negative: Minor duplication of contact data (acceptable for dedicated overlay prominence). Small increase in CSS/JS surface but remains lightweight and performant
  
## 11. Enhanced Hero Typography System
* **Date:** 2025-04-12
* **Context:** User requested more distinctive, high-impact fonts and refined typography hierarchy in the hero section to make the Matrix aesthetic feel more immersive and professional. Goal: strengthen brand recall, improve readability across devices, elevate perceived quality, and drive higher engagement with the "Establish Connection" CTA. Must preserve existing glitch effect, terminal aesthetic, and accessibility.
* **Decision:** 
  - Updated Google Fonts link in `index.html` to include Inter (weights 400/600) alongside existing VT323 + Share Tech Mono.
  - Extended `css/matrix.css` with new CSS custom properties (`--font-hero`, `--font-subtitle`, `--font-typewriter`, size vars).
  - Reworked `.hero-title` (stronger shadows, uppercase, refined letter-spacing/line-height; glitch keyframes and pseudo-elements untouched), `.hero-subtitle` (Inter + improved contrast + weight), `.typewriter-container`, and `.mission-objective` (Inter + contrast + spacing).
  - Updated responsive rules for mobile hero sizes.
  - Preserved 100% of prior functionality (rain, tabs, node overlay, high-contrast, readability layer, glitches).
  - Appended this ADR entry and created updated `reasoning.md`.
* **Consequences:** 
  - Positive: Dramatically more distinctive hero hierarchy. Inter provides modern professional contrast against mono title/typewriter. Stronger glows + spacing feel high-impact and immersive. Improved contrast aids readability/accessibility. No regressions or layout breakage. Lighthouse typography score expected >=95.
  - Negative: Slight increase in font payload (Inter is lightweight). Minor visual shift for subtitle/mission (intentional for hierarchy). Still fully vanilla and performant.
  
## 12. Unified Terminal Chrome Styles Across All Content Blocks
* **Date:** 2025-04-14
* **Context:** User requested to "apply the same styles and colors in the header to the rest of the content". The hero header (`.hero-console` + `.terminal-chrome`) used a very specific terminal aesthetic: #0d0d0d background, 2px glowing green border, multi-layer box-shadow glow, 2px-step scanline overlay, chrome header bar, and 32px/28px content padding. Other sections (tabs, windows, footer) had similar but inconsistent styling (different padding, scanline density, border treatment, missing full chrome treatment), breaking visual cohesion.
* **Decision:** Performed a targeted unification in `css/matrix.css` only:
  - `.terminal-window` and its `::before` now exactly mirror `.hero-console` (border-radius, border, glow, 2px scanlines).
  - `.window-header` now identical to `.terminal-chrome` (padding, colors, border).
  - `.window-body` padding updated to match `.hero-content`.
  - `.terminal-nav` wrapped in full terminal chrome container (bg, border, padding, glow) with enhanced tab states.
  - `.matrix-footer` converted to a full terminal block with matching border, radius, glow, and identical scanline `::before`.
  - Minor harmonization of node overlay chrome for consistency.
  - All driven by existing CSS variables; no new colors or HTML/JS changes.
  - Updated `reasoning.md` and appended this ADR entry.
* **Consequences:** 
  - Positive: The entire page now feels like one continuous, immersive "secure Matrix terminal session". Stronger visual unity and professional polish while preserving 100% of prior functionality (rain, tabs, typewriter, progress, overlay, readability, glitches, responsive behavior, high-contrast mode).
  - Negative: Slightly increased CSS specificity in a few rules (still lightweight and maintainable). Footer now has more visual weight (intentional and positive for branding). No regressions or breaking changes.
  
## 13. Removal of Skill Matrices and Introduction of Capabilities Narrative
* **Date:** 2025-04-15
* **Context:** User requested complete removal of the quantitative [SKILL_MATRICES] tab and its percentage-based progress bars (Feature 1) because numeric skill bars create artificial quantification that is hard to self-assess and often dismissed by recruiters/hirers in senior architecture roles. This aligns the portfolio with qualitative strengths from the CV (leadership, high-ambiguity delivery, pattern codification). Feature 2 requires introducing a new "Capabilities Narrative" section sourcing content from the CV's "SKILLS & ABILITIES" and "LEADERSHIP & ENTERPRISE ALIGNMENT" sections. Feature 3 requires reordering tabs and updating keyboard navigation after removal to maintain intuitive flow (initiatives → experience → capabilities → certs).
* **Decision:** 
  - **index.html:** Deleted entire `<section id="skills">` block and its tab button; added new `[CAPABILITIES_NARRATIVE]` tab button and `<section id="capabilities">` with 6 concise CV-derived prose statements; reordered remaining tabs; updated typewriter messages.
  - **css/matrix.css:** Removed all `.skills-grid`, `.progress-container`, `.progress-bar`, `.skill-*` rules and related animations; added minimal `.capability` styles for readable prose layout while preserving Matrix terminal aesthetic.
  - **js/matrix.js:** Removed `progressAnimated` state, `animateProgressBars()` function, all skills-triggered animation logic, and references; updated `tabIds` array and `]` cycle logic; cleaned comments and boot sequence.
  - Content for new section faithfully adapted from `data/curriculum-vitae-jaime.md`. All prior features (digital rain, typewriter, node overlay, high-contrast, glitches, Konami, unified chrome) preserved unchanged.
  - Appended this ADR entry and created `reasoning.md`.
* **Consequences:** 
  - Positive: Portfolio now presents a more authentic, narrative-driven representation of capabilities. Removes misleading metrics and improves credibility/UX for executives and hiring decision-makers. Tab order and keyboard navigation remain intuitive with no dead references or console errors. New section integrates seamlessly with existing `initTabs()` logic.
  - Negative: Loss of visual progress indicators (intentional and per explicit request). Requires future manual sync if CV qualitative statements change. No impact on performance or other features.


## 14. Visual Immersion Features: Hero Cyberpunk Cityscape, Accent Images, Node Overlay Background, Certification Badges
* **Date:** 2025-04-17
* **Context:** User requested four targeted visual enhancements to increase cinematic immersion and thematic depth in the existing pure Matrix terminal portfolio (ADR #9-13) while strictly preserving the green phosphor aesthetic, unified terminal chrome, scanlines, responsiveness, accessibility, and zero-regression policy. Requirements specified free public CDN images (Unsplash/Pexels/Pixabay), low-opacity blend modes, desktop-only accent images, subtle overlay backgrounds, and inline neon SVG badges for certs.
* **Decision:** 
  - **index.html:** Added `.hero-bg-layer` + cyberpunk city `<img>` inside hero-console; inserted `.accent-img` (Pexels tech abstracts) as first child of every `.initiative` and `.log-entry`; added `.overlay-bg-layer` + matrix rain `<img>` inside node overlay panel; replaced text-only `.clearance-badge` spans with inline SVG neon icons (shield, chip, cloud, users, star) while keeping labels.
  - **css/matrix.css:** New layered rules for `.hero-bg-layer`/`.hero-bg-img` (opacity 0.13, multiply, z-index 0 under scanlines); `.accent-img` (float, 72px, glow border, desktop-only via media query, hover glitch/scale animation); `.overlay-bg-layer`/`.overlay-bg-img` (opacity 0.12, multiply); enhanced `.clearance-badge` + `svg` styles for neon glow on green bg. All respect existing z-index, scanline `::before`, glow vars, and unified chrome.
  - **No JS changes:** Pure HTML/CSS additions. Existing rain, tabs, overlay logic, high-contrast, glitches, keyboard, and readability features untouched.
  - Updated `reasoning.md` (detailed step-by-step) and appended this ADR entry.
* **Consequences:** 
  - Positive: Dramatically richer first-impression cinematic depth (hero), improved scannability/narrative feel (accents), stronger "secure node" conversion moment (overlay bg), instantly prestigious credential recognition (badges). All images royalty-free from reliable CDNs, <100KB, fully responsive, WCAG contrast preserved, hover effects match existing glitch patterns. Zero regressions to prior features.
  - Negative: Minor increase in HTML size and one additional image request per section (mitigated by CDN caching and mobile hiding). Slight CSS surface growth but remains lightweight and maintainable via existing variables. No new dependencies or performance impact.

## 15. Assets Integration: Company Logos + Prominent Initiative Examples
* **Date:** 2025-04-19
* **Context:** User requested to inspect the "assets" folder and map each image by filename to the corresponding experience item (company logos) and initiative (example showcases). Requirements: Company logos must appear on the right side of each experience entry at the same visual level as the title/role. Initiative examples must be given more visual relevance to clearly demonstrate "what it is" (prominent block images below titles, not small decorative floats).
* **Decision:** 
  - Used `read_folder` on assets/ to discover 8 images and mapped them precisely:
    - Logos: ayesa-logo.jpg (AYESA), avolta-logo.jpg (AVOLTA), avanade-logo.jpg (AVANADE x2), netpoint-logo.jpg (NETPOINT).
    - Examples: m365-message-report-example-01.png, ai-crating-table-showcase-01.png, m365-appcontainers-showcase-01.png, me-spe-powershell-commands-showcase-01.png.
  - **index.html**: Restructured each `.log-entry` with new `.log-header` flex container (`.log-title-group` + `<img class="company-logo">`). Inserted `<img class="initiative-example">` directly after every initiative `<h3>` (before description). Preserved all original content, bullets, links, and sections.
  - **css/matrix.css**: Appended targeted rules for `.log-header` (flex + space-between), `.company-logo` (right-aligned, contained, bordered/glow, hover), `.initiative-example` (block, prominent width ~620px desktop, strong border/glow, hover lift). Added mobile stacking + cleanup to suppress legacy accent floats inside these blocks. All inherits existing Matrix vars, scanlines, glows, and unified chrome.
  - No JS, no content changes, no regressions to rain/tabs/overlay/keyboard/typography.
* **Consequences:** 
  - Positive: Exact visual fulfillment — logos now sit at title level on the right; initiative examples are far more prominent and self-explanatory. Strengthens professional credibility and "show, don't just tell". Clean, responsive, fully local assets. Maintains 100% of prior Matrix terminal immersion and ADR #1-14 invariants.
  - Negative: Minor HTML restructuring (acceptable). Slight increase in CSS surface (still lightweight). Avanade logo reused for two roles (historically accurate). 

## 16. Initiative Pictures Layout Refinement + Company Logos Border Removal + Soft Green Overlay Layer
* **Date:** 2025-04-20
* **Context:** User requested three targeted visual refinements to the existing assets-integrated portfolio (ADR #15): (1) Remove the green border from all company logos in the experience section for a cleaner professional look. (2) Reposition initiative pictures to the right side of each entry, occupying approximately one-third of the column width (best visual fit), with description text on the left. Adapt image sizing and focus (via object-fit/cover + positioning) to show the entire picture or a focused piece. (3) Apply a very soft and smooth green layer/tint over the initiative pictures.
* **Decision:** Performed targeted modifications using WORKFLOW B:
  - `index.html`: Restructured each `.initiative` block into a flex row containing `.initiative-text` (left, flex:2) and `.initiative-image` (right, flex:1) wrappers around the existing `<img class="initiative-example">`. Preserved all content, links, and experience logo markup.
  - `css/matrix.css`: 
    - Removed `border` and strong glow from `.company-logo` (kept minimal padding + subtle hover).
    - Added flex rules to `.initiative` (`display:flex; flex-direction:row; gap:24px`), `.initiative-text {flex:2}`, `.initiative-image {flex:1; max-width:34%; position:relative}`.
    - Updated `.initiative-example` for `object-fit:cover`, `object-position:center 20%`, constrained max-height, and refined border.
    - Added `.initiative-image::after` pseudo-element with very low-opacity green linear-gradient + `mix-blend-mode:screen` for the soft smooth layer.
    - Added responsive media query to stack vertically on mobile.
  - No JS or content changes. Preserved unified terminal chrome, Matrix palette, rain, tabs, overlays, readability, and all prior features.
* **Consequences:** 
  - Positive: Cleaner, border-free company logos. Balanced two-column initiative layout (text left, ~1/3 image right) with adapted focus for visual impact. Extremely subtle green overlay respects the phosphor aesthetic without overpowering text. Fully responsive (stacks on mobile). Strengthens "show, don't tell" while maintaining professional terminal feel. Zero regressions.
  - Negative: Minor HTML restructuring (acceptable). Slight CSS surface increase (still lightweight and maintainable via existing vars). Image cropping may hide edge details in some screenshots (intentional for focus).
  
## 17. Initiative Pictures Popup Overlay (Similar to "Establish Connection")
* **Date:** 2025-04-21
* **Context:** User requested that initiative pictures (the `.initiative-example` screenshots) appear in a dedicated popup window when clicked, modeled directly after the existing "Establish Connection" / Node Link overlay functionality. Goal: provide significantly better visualization (larger, focused, modal view) while maintaining the exact same immersive Matrix terminal UX, keyboard accessibility, thematic effects, and visual language.
* **Decision:** 
  - Added a new parallel overlay `#initiative-image-overlay` in `index.html` (structure mirrors `#node-link-overlay` exactly: backdrop, panel, header with title+close, body, footer).
  - In `css/matrix.css`: New dedicated styles (`.image-overlay`, `.image-panel`, `.image-viewer`, `.image-meta`, etc.) reusing all existing overlay vars, glows, scanlines, animations, and terminal chrome. Made `.initiative-example` images `cursor: pointer`.
  - In `js/matrix.js`: New `initInitiativeImagePopup()` module that:
    - Attaches click handlers to every initiative image.
    - Extracts title (`.section-sub`) + description (first `<p>`, truncated) from the DOM.
    - Opens a full-screen modal with large contained image + metadata.
    - Applies identical open effects (glitch + rain boost).
    - Supports all close paths (close button, backdrop, ESC key, panel protection).
    - Integrates with existing keyboard handler (ESC priority for image overlay).
    - Exposes `MATRIX_TERMINAL.showInitiativeImage()` / `hideInitiativeImage()`.
  - No changes to existing initiative flex layout, soft green layer, or any prior content.
  - Updated `reasoning.md` and appended this ADR entry.
* **Consequences:** 
  - Positive: Initiative screenshots now deliver dramatically better visualization in a secure, thematic popup that feels consistent with the "Establish Connection" experience. Users get full-size focused views + context without leaving the terminal aesthetic. Discoverability improved via cursor + title hints. All prior features (rain, tabs, node overlay, layout refinements, etc.) 100% preserved. Lightweight vanilla implementation.
  - Negative: Minor increase in JS surface area (one new init function) and CSS (overlay variant rules). Image popup is independent so no coupling risk. Slight extra DOM on load (acceptable).
  
## 18. Hero Banner Nickname "Intranet from the Trenches" Integration
* **Date:** 2025-04-22
* **Context:** User (Jaime López) requested that his well-known "Intranet from the Trenches" nickname/brand appear in the hero banner. The goal is better identification by tech/enterprise audience who recognize him primarily through the technical blog rather than formal title alone. The nickname is already referenced throughout the CV and site (initiatives, capabilities, comms) but was missing from the primary hero impression area.
* **Decision:** Added a new static `<p class="hero-nickname">INTRANET FROM THE TRENCHES</p>` element inside `.hero-content` (after `.hero-subtitle`, before typewriter) in `index.html`. Appended targeted CSS rules in `css/matrix.css` using existing terminal font vars, subtle border/background, uppercase styling, and hover glow to match Matrix aesthetic. No changes to JS, typewriter, glitch, CTA, or any other hero logic. Preserved full visual hierarchy and all prior features.
* **Consequences:** 
  - Positive: Provides instant brand recognition for the "Intranet from the Trenches" author in the most prominent section of the portfolio. Strengthens personal identification for the target tech audience. Clean, minimal addition that feels native to the terminal UI. Zero regressions to existing Matrix effects, layout, or accessibility.
  - Negative: Slight increase in hero vertical space (acceptable; nickname is compact). Requires future manual sync if branding phrase changes.

