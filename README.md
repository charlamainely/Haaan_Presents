# haaan.

A small static homepage for presentations, reports, writing, and public files.

## Open it

Open `index.html` in your browser. No install or build step is needed.

For a local server, run `python3 -m http.server 8000` from this folder and visit http://localhost:8000.

## Add files to the gallery

1. Put your files in this repository, using any folder structure you like.
2. Add an entry to the array in `files.js`:

```js
window.libraryFiles = [
  {
    title: 'My first presentation',
    description: 'A few ideas worth sharing.',
    category: 'presentations',
    href: 'presentations/my-deck.html',
    date: '2026-12-29'
  }
];
```

Categories: `presentations`, `reports`, `writing`, `public`. Use relative paths for local files, or HTTPS links for external files. Counts and category filters update automatically. The gallery shows an empty state until you add a file.

Edit the intro and about text in `index.html`; change colors and layout in `styles.css`. Google Fonts is optional: the page uses system font fallbacks when offline.

## Publish with GitHub Pages

Push these files to your GitHub repository. Under **Settings → Pages**, choose **Deploy from a branch**, your default branch, and **/ (root)**, then save. GitHub will display your site address when deployment finishes.

Only add files you intend to share if the repository or published website is public.
