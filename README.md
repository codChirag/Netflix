# Netflix Streaming UI

A polished, responsive Netflix-style streaming interface built with vanilla HTML, CSS, and JavaScript. It is designed to run directly from GitHub Pages, with no localhost server or build step.

## Live site

After the GitHub Pages workflow completes, open:

`https://codChirag.github.io/Netflix/`

If this is the first deployment, open the repository's **Settings → Pages** and set the source to **GitHub Actions**.

## Included experience

- Netflix-style hero carousel with featured titles
- Responsive desktop and mobile navigation
- Search titles, people, and genres
- Genre filters and Series, Movies, New & Popular, and My List views
- Poster hover actions and keyboard-accessible title cards
- Details modal with metadata, genres, descriptions, and preview action
- Continue watching progress stored in `localStorage`
- My List stored in `localStorage`
- Compact and grid browsing layouts
- Profile menu and feedback toast states
- GitHub Actions deployment to GitHub Pages

The catalog is intentionally local and dependency-free. A production version can connect the same interface to authentication, a movie API, a playback service, and a backend watch-history store.

## Run locally when needed

The deployed website does not require localhost. For local development, open `index.html` directly or run any static server from the repository root.

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.
