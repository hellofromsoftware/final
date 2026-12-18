# Inficode Solutions Website

Static marketing site for **Inficode Solutions** (`inficodesolutions.com`), built with plain HTML, CSS, and JavaScript. Bootstrap 5 and Google Fonts are loaded from CDNs, so there is no package install or build tool required.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Page markup and content |
| `style.css` | Custom styles |
| `script.js` | Navbar scroll handler (currently not included by `index.html`; see the commented `<script>` tag in the head) |
| `*.jpg`, `*.png` | Local images referenced by `index.html` and `style.css` |
| `.github/workflows/static.yml` | GitHub Pages workflow (not used for Cloudflare Pages deployments) |

## Preview locally

From the repository root:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Generate the `dist/` folder

Cloudflare Pages Direct Upload expects a single folder with `index.html` at its root. Build `dist/` containing only the files the site actually uses:

```sh
rm -rf dist && mkdir -p dist
cp index.html style.css script.js dist/
cp "check_13984041 1.png" \
   "close-up-smiling-employee 2.jpg" \
   "happy-successful-business-colleagues-meeting-outside 1.png" \
   "pexels-kampus-8190816.jpg" \
   "pexels-tiger-lily-7109063.jpg" \
   "smiley-couple-shopping-online-laptop 1.png" \
   dist/
```

Notes:

- If you add a new local image to `index.html` or `style.css`, add it to the `cp` list above so it is included in `dist/`.
- Unused images in the repo (`big-question-mark-blackboard 1.png`, `big-question-mark-blackboard 1 (1).png`, `busy-woman-doing-many-things-same-time 1.png`) are intentionally left out to keep the upload smaller.
- `dist/` and `inficodesolutions-dist.zip` are generated deployment artifacts and are listed in `.gitignore`; do not commit them.

To confirm the output:

```sh
ls -lh dist
```

## Deploy to Cloudflare Pages (Direct Upload)

1. In the Cloudflare dashboard, go to **Workers & Pages** → **Create application** → **Continue to Pages** → **Upload assets** (Direct Upload).
2. Name the project `inficodesolutions`.
3. Drag the generated `dist/` folder into the upload area and select **Deploy site**.
4. The site is available at `https://inficodesolutions.pages.dev`.
5. Under the Pages project → **Custom domains**, attach `inficodesolutions.com` and `www.inficodesolutions.com`. Since the domain's DNS zone is on the same Cloudflare account, the required DNS records are created automatically.

For later updates, regenerate `dist/` with the command above and use **Create new deployment** in the Pages project to upload the updated folder.

> Direct Upload projects cannot be switched to Cloudflare's Git integration later. To enable automatic deploys on push, create a new Pages project connected to this GitHub repository once the repository owner grants the Cloudflare Pages GitHub App access to the repo, then move the custom domains to the new project.

Reference: [Cloudflare Pages Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)
