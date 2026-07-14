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
