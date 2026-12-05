# Dr. Asmaa Saied — Clinic Website (design demo)

A single-page Arabic (RTL) website redesign for **عيادة أ.د. أسماء سعيد — الأمراض الجلدية والليزر**, Maadi, Cairo.

> **Demo, not official.** This page is a design concept. It is not the clinic's website and is not endorsed by the clinic.
> All content (services, prices, hours, reviews, credentials) was taken from the clinic's existing website and its
> Google listing in December 2026 and has not been verified by the clinic. The page carries `noindex, nofollow`.

## Live

- This deployment: GitHub Pages (see the repository's Pages settings for the URL).
- Earlier hosted preview: https://files.instinct.com/33kmasy11q8l-dr-asmaa-saied-clinic-redesign
- The current (old) site being redesigned: https://asmaasaied.wixsite.com/mysite

## Stack

Plain static site. No build step, no framework, no dependencies.

```
.
├── index.html          # the whole page
├── assets/
│   ├── css/style.css   # all styles (prefix: as-)
│   ├── js/main.js      # 3D card tilt + scroll reveal (progressive enhancement)
│   └── img/            # hero-wide, hero-tall, silk, clinic
├── robots.txt
├── .nojekyll           # tells GitHub Pages to serve files as-is
└── README.md
```

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8080
```

## Editing

- **Text and prices** live in `index.html`. The price lists are plain `<li class="as-price-row">` rows;
  `<s>` holds the old struck-through price, `<b>` the current one.
- **Colours** are CSS custom properties on `.as-root` (`--as-ink`, `--as-jade`, `--as-gold`, `--as-ivory`).
- **Contact points** appear in several places: `wa.me/201090178037`, `tel:+201090178037`,
  `assmaa_saied@yahoo.com`, the Google Maps query, and the Facebook / Instagram links. Search and replace all of them together.
- **Mobile-first.** Breakpoints at 640px, 900px and 1100px. The page respects `prefers-reduced-motion`.

## Content provenance

| Item | Source |
| --- | --- |
| Services, prices, hours, address, phone, email | The clinic's existing website (Wix) |
| 4.4 ★ rating, 30 reviews, two quoted reviews | The clinic's Google listing (quotes reproduced verbatim) |
| Logo, clinic reception photo (`assets/img/clinic.jpg`) | The clinic's existing website |
| `hero-wide.jpg`, `hero-tall.jpg`, `silk.jpg` | AI-generated illustrative textures, not real photos of the clinic |

## Before this goes anywhere near the clinic

1. Confirm the prices and opening hours are current.
2. Replace the AI textures with real photography if the clinic has any.
3. Get the clinic's approval before using their name, credentials or reviews on a public page.
4. Only then consider removing the `noindex` meta tag and the `robots.txt` block.
