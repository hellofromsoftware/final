# Inficode Solutions Website

Static landing page for **Inficode Solutions** (`inficodesolutions.com`), with a modern, clean design. The page shell and styles are inline in a single HTML file, and each section is implemented as a lightweight vanilla Web Component (no build step).

## Project structure

| Path | Purpose |
| --- | --- |
| `inficode-landing.html` | The landing page shell, inline styles, and component script tags |
| `components/*.js` | One custom element file per section (`ic-header`, `ic-hero`, `ic-who-we-are`, `ic-services`, `ic-solutions`, `ic-contact-band`, `ic-industries`, `ic-why-choose-us`, `ic-photo-cta`, `ic-process`, `ic-values-band`, `ic-core-values`, `ic-about`, `ic-footer`) |
| `happy-successful-business-colleagues-meeting-outside 1.png` | Photo used in the "Transform Your Ideas Into Digital Solutions" banner |
| `team-collaboration.jpg` | Team photo used in the About section |
| `.github/workflows/static.yml` | GitHub Pages deployment workflow |
| `.gitignore` | Ignores local deployment artifacts |

## Components

Each file in `components/` registers a custom element and renders its section markup into light DOM, so the shared styles in `inficode-landing.html` apply directly. The landing page composes them like this:

```html
<ic-header></ic-header>
<main id="main">
  <ic-hero></ic-hero>
  <ic-services></ic-services>
  ...

</main>
<ic-footer></ic-footer>
```

To add a component, create `components/ic-name.js` following the same pattern and load it with `<script src="components/ic-name.js" defer></script>`.

## Preview locally

From the repository root:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000/inficode-landing.html>.

## Deploy

The GitHub Pages workflow publishes `inficode-landing.html` as the site's `index.html` together with its local images and the `components/` directory.

For Cloudflare Pages Direct Upload, create a folder containing `inficode-landing.html` renamed to `index.html` plus the two images above and the `components/` folder, and upload it.

> Direct Upload projects cannot be switched to Cloudflare's Git integration later. To enable automatic deploys on push, create a new Pages project connected to this GitHub repository once the repository owner grants the Cloudflare Pages GitHub App access to the repo, then move the custom domains to the new project.
