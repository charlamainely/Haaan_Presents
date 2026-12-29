# SCD AI Mapping Research — January 2027

21-slide research milestone update. Reporting period: November–December 2026. Presentation: 30 minutes; discussion: 15 minutes. Exact January date remains unconfirmed.

Repository path: `presentations/scd-ai-mapping-milestone-2027-01/`. Keep future revisions in this folder; Git history tracks revisions without changing the URL. See the repository README for the shared naming convention.

## Open and present

Double-click `index.html`. It is a self-contained, offline HTML Slides v0.9.5 presentation. No server, package install, external fonts or network access is required. The 1920 × 1080 reference canvas scales proportionally inside the browser with letterboxing on other aspect ratios.

- Arrow keys, Space, PageUp/PageDown: move between slides.
- Home/End: first/last slide. Swipe and wheel also navigate.
- **O**: overview. The menu offers direct slide selection.
- **F**: fullscreen (or use the browser’s fullscreen command).
- **N**: notes editor for the current slide. This opens on the same display; close it before audience delivery. DevTools also logs the native HTML Slides notes on each slide change.
- **R**: review mode highlights unresolved placeholders. Review mode is excluded from print.
- **Print / PDF**: browser printing, with all 21 slides fully visible and one slide per page. Enable background graphics and disable headers/footers in browser print options if needed.
- **Save HTML**: download a portable HTML copy containing saved note changes.

The slide position is retained in the URL as `#slide-7`, for example, and survives refresh. Controls sit outside the slide source and are excluded from exports.

## Files and authoring

- `index.html`: ready-to-present deck; all text, CSS, JavaScript and SVG are inline and editable.
- `SCD-AI-Mapping-January-2027.pdf`: tested print export; text and simple vectors are retained rather than rasterising every slide.
- `source/build.py`: readable slide authoring and self-contained HTML builder. Run `python3 source/build.py` to rebuild after source edits.
- `source/design.css`: centralised palette, typography, reusable 12-column layouts, print rules and responsive canvas styling.
- `source/extensions.js`: overview, URL state, note editing, review mode, fullscreen and HTML download.
- `source/slides.json`: generated structured content, notes, source descriptions and original supplied slide briefs. Edit `source/build.py` for persistent slide-content changes; rebuilding regenerates this JSON.
- `source/original-brief.txt`: complete user-supplied brief preserved without requiring additional documents.
- `source/html-slides/`: vendored upstream runtime, component CSS, Editorial Light theme and MIT licence. The native runtime is embedded verbatim. The theme’s external font import is omitted at build time in favour of the requested local Helvetica Neue / Arial; project overrides implement the specified institutional style.
- `speaker-notes.md`: editable reference notes, including suggested presenters, timings and transitions. Runtime notes are authoritative in the HTML; this Markdown is generated on rebuild.
- `assets/`: standalone editable SVG copies of inline diagrams, for design hand-off. To change deck diagrams, edit their inline authoring source in `source/build.py`; these asset copies are generated.
- `preview/`: all-slide screenshots, contact sheet and browser QA report.
- `TODO.md`: missing information and verification tasks.

For quick changes, edit the HTML directly. To keep a reproducible source project, make changes in `source/build.py` and `source/design.css`, then rebuild. Do not rebuild after direct HTML edits without moving those edits into the source.

Notes can be edited as JSON through **N**. Changes save in this browser’s local storage where available and update the live document. **Save HTML** writes a portable copy; it does not overwrite the original file automatically. Rebuilding resets authored notes and Markdown; browser-local edits are separate. Clear site storage to reset local note overrides. Presenter assignments, timings and transitions are hidden from the audience by default.

## Design and placeholders

The design tokens at the top of `source/design.css` contain all provisional RMIT-inspired colours and typography. They are not verified official brand values. Use Helvetica Neue with Arial fallback; no font download is needed. Fixed reference-canvas type sizes retain visual proportions when the deck scales to different screens.

Replace `[OFFICIAL RMIT LOGO]` with a verified official asset; no logo has been recreated. Elements with `data-todo="TODO-…"` are highlighted with **R**. Replace their content and remove the marker when resolved. The synthetic-results area is an intentionally unpopulated data placeholder, not a graph. The proposed report cover is labelled illustrative. Optional images were omitted where a diagram or text communicates the content without invented evidence.

## Export and limitations

Use the included PDF for circulation, or Print / PDF to regenerate after edits. The HTML Slides installation has no native editable PowerPoint export. No PowerPoint exporter is claimed or included. Semantic editable HTML, inline SVG, structured slide JSON and the full brief support later reconstruction or conversion.

Research content comes solely from the supplied brief. Underlying internal documents have not been independently checked. Evidence labels distinguish exploratory consultations, anecdotes, synthetic pilots and planned work. References, activity statuses, schedules and branding need researcher review before final circulation. Presenter mode uses an on-screen notes dialog, not a separate synchronised presenter window.
