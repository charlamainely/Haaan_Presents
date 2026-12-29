# haaan.

A small static homepage for presentations, reports, writing, and public files.

## Open it

Open `index.html` in your browser. No install or build step is needed.

For a local server, run `python3 -m http.server 8000` from this folder and visit http://localhost:8000.

## Add files to the gallery

1. Put presentations in `presentations/<topic>-<purpose>-<yyyy-mm>/` (see naming convention below). Other file categories can use their own folders.
2. Add an entry to the array in `files.js`:

```js
window.libraryFiles = [
  {
    title: 'My first presentation',
    description: 'A few ideas worth sharing.',
    category: 'presentations',
    href: 'presentations/topic-purpose-yyyy-mm/index.html',
    date: '2026-12-29'
  }
];
```

Categories: `presentations`, `reports`, `writing`, `public`. Use relative paths for local files, or HTTPS links for external files. Counts and category filters update automatically. The gallery shows an empty state until you add a file.

Edit the intro and about text in `index.html`; change colors and layout in `styles.css`. Google Fonts is optional: the page uses system font fallbacks when offline.

## Presentation folder naming

Use `presentations/<topic>-<purpose>-<yyyy-mm>/index.html`.

- Use lowercase ASCII letters, numbers and single hyphens. Avoid spaces, underscores and punctuation.
- Keep the topic and purpose short but descriptive; use a confirmed presentation month in `yyyy-mm` format. Omit the date until it is known.
- Example: `presentations/scd-ai-mapping-milestone-2027-01/index.html`.
- Keep later revisions in the same folder so the presentation URL stays stable. Use Git history for revisions rather than adding `final`, `latest` or `v2` to the folder name.
- Create a new folder for a separate presentation or milestone, rather than every text revision.
- Each folder contains `index.html` and its supporting source, assets, notes and exports. Use relative paths so the project remains portable.
- Keep audience-facing presentation titles human-readable. A folder slug is a URL identifier, not the displayed research title.
- When renaming a folder, update its entry in `files.js` and any other links or documentation that reference the path.

Current deck: [SCD AI Mapping Research](presentations/scd-ai-mapping-milestone-2027-01/index.html).

## Publish with GitHub Pages

Push these files to your GitHub repository. Under **Settings → Pages**, choose **Deploy from a branch**, your default branch, and **/ (root)**, then save. GitHub will display your site address when deployment finishes.

Only add files you intend to share if the repository or published website is public.
