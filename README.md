# Inficode Solutions Website

Static marketing site for **Inficode Solutions** (`inficodesolutions.com`), built with plain HTML, CSS, and JavaScript. Google Fonts is loaded from a CDN, so there is no package install or build tool required.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Page markup and content |
| `style.css` | Custom styles |
| `script.js` | Navbar scroll handler (currently disabled/commented out in `index.html`; toggles `.scrolled` on `#navbarNav`, while current scrolled CSS targets `.custom-navbar`) |
| `*.jpg`, `*.png` | Local images referenced by `index.html` and `style.css` |
| `.github/workflows/static.yml` | GitHub Pages workflow (not used for Cloudflare Pages deployments) |

## Preview locally

From the repository root:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Generate the `dist/` folder

Cloudflare Pages Direct Upload expects a single folder with `index.html` at its root. Build `dist/` with the site files and all local assets referenced by `index.html` and `style.css` (including references inside commented-out sections):

```sh
rm -rf dist && mkdir -p dist
cp index.html style.css script.js dist/
cp "check_13984041 1.png" \
   "close-up-smiling-employee 2.jpg" \
   "happy-successful-business-colleagues-meeting-outside 1.png" \
   "team-collaboration.jpg" \
   "team-at-work.jpg" \
   "smiley-couple-shopping-online-laptop 1.png" \
   dist/
```

Notes:

- If you add a new local image to `index.html` or `style.css`, add it to the `cp` list above so it is included in `dist/`.
- `script.js` and `team-at-work.jpg` are included even though they are currently referenced only in commented-out markup/styles, so re-enabling those sections will not break the deployed build.
- Unused images in the repo (`big-question-mark-blackboard 1.png`, `big-question-mark-blackboard 1 (1).png`, `busy-woman-doing-many-things-same-time 1.png`) are intentionally left out to keep the upload smaller.
- `dist/` and `inficodesolutions-dist.zip` are generated deployment artifacts and are listed in `.gitignore`; do not commit them.

To confirm the output:

```sh
ls -lh dist
```

## Deploy to Cloudflare Pages (Direct Upload)

1. In the Cloudflare dashboard, go to **Workers & Pages**.
2. Select **Create application** → **Get started** → **Drag and drop your files**.
3. Enter `inficodesolutions` as the project name and drag the generated `dist/` folder into the upload area.
4. Select **Deploy site**.
5. The site is available at `https://inficodesolutions.pages.dev`.
6. Under the Pages project → **Custom domains**, attach `inficodesolutions.com` and `www.inficodesolutions.com`. Since the domain's DNS zone is on the same Cloudflare account, the required DNS records are created automatically.

For later updates, regenerate `dist/` with the command above and use **Create new deployment** in the Pages project to upload the updated folder.

> Direct Upload projects cannot be switched to Cloudflare's Git integration later. To enable automatic deploys on push, create a new Pages project connected to this GitHub repository once the repository owner grants the Cloudflare Pages GitHub App access to the repo, then move the custom domains to the new project.

Reference: [Cloudflare Pages Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)

## Modern-style mockup

A self-contained design mockup  lives in `homepage-mockup/` (not part of the Inficode site build/deploy).

```sh
cd homepage-mockup && python3 -m http.server 8000
```

Then open <http://localhost:8000>. See [`homepage-mockup/README.md`](homepage-mockup/README.md) for design notes.

`inficode-redesign.html` is a single-file, Modern-styled version of the Inficode Solutions homepage (inline CSS, no JavaScript or CSS framework). Open it directly in a browser, or serve the repo root and visit <http://localhost:8000/inficode-redesign.html>.
