# rohjan.cc.cd

A small, hand-crafted corner of the web. Static site, no build step, no dependencies.

## Structure

```
.
├── index.html          # Landing page
├── about.html          # About page
├── projects.html       # Projects listing
├── contact.html        # Contact page
├── 404.html            # Not-found page
├── styles/
│   └── main.css        # Shared stylesheet
├── scripts/
│   └── main.js         # Small interactions
└── assets/
    ├── logo.svg
    ├── favicon.svg
    └── hero.svg
```

## Development

Open `index.html` in any browser, or serve the folder locally:

```bash
python3 -m http.server 8080
```

Then visit http://localhost:8080.

## Deploy

The site is plain static files, so it works on GitHub Pages, Netlify, Vercel, or any static host. Point the domain `rohjan.cc.cd` at the deployed root.

## License

MIT — do whatever you like, just don't sue me.
