# Modern-style homepage mockup

An unofficial, static design mockup inspired by a modern mobility homepage. Plain HTML, CSS and JavaScript — no build step, no dependencies beyond the Inter Google Font.

## Preview

From the repository root:

```sh
cd homepage-mockup && python3 -m http.server 8000
```

Open <http://localhost:8000>.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | Page markup, inline SVG icons and illustrations |
| `style.css` | Design tokens, layout and responsive rules |
| `script.js` | Hero tabs, mobile menu, header state, scroll reveal |

## Design notes

- **Palette:** Primary green `#2b8659`, band green `#207e52`, ink `#191f1c`, page `#f7f9f8`, night `#0e1010` / `#06160e`, neon mint `#5cffa4`, slate `#2f313f`.
- **Type:** Inter at 750 for headlines, 650 for titles/buttons, 550 for body; tight headline tracking (`-0.035em` / `-0.03em`).
- **Shape:** pill buttons (48px tall, 40px radius), 24–32px card radii.
- **Sections:** dark hero with app phone mockup and Rides/Delivery/Groceries tabs, services grid, Scooter 7 scooter feature, green super-app stats band, Earn money cards, Quick Send, app download CTA, dark footer.
- **Responsive:** single-column layouts under 1020px, stacked mobile nav under 860px, compact hero and 2-column stats under 620px. Honors `prefers-reduced-motion`.
