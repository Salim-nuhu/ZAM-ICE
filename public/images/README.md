# Images

These are ZAM Pac's real photographs, already resized and compressed. The site
points at these exact paths, so replacing a file with the same name swaps the
picture everywhere it appears - no code changes needed.

| File name                 | Where it appears                          | Size      | Content |
|---------------------------|-------------------------------------------|-----------|---------|
| `logo-zam-ice.jpg`        | Header, footer, 404                       | 420×323   | The official ZAM Ice badge |
| `favicon-192.png`         | Browser tab, Apple touch icon             | 192×192   | The badge reduced to the droplet mark |
| `product-sachet.jpg`      | Home product showcase, Products page      | 1152×864  | A sealed ZAM Ice sachet |
| `product-bottles-duo.jpg` | Home hero panel                           | 1152×864  | A 500 ml and a 750 ml bottle side by side |
| `product-bottled.jpg`     | Home product showcase, Products page      | 1060×1484 | A single bottle with a water splash |
| `label-500ml.jpg`         | Products page opening band                | 1080×675  | The full 500 ml label artwork, showing the mineral table |
| `facility-teiman.jpg`     | Home company story, About page            | 332×255   | The Teiman production hall |
| `zam-pac-team.jpg`        | About page opening band                   | 339×425   | Staff in front of the ZAM PAC backdrop |
| `launch-unveiling.jpg`    | Home news card - May 2026                 | 339×425   | The bottling line unveiling under the canopy |
| `madina-launch.jpg`       | Home news card - June 2026                | 339×425   | The team with crates of bottles at Madina Market |
| `team-booth.jpg`          | Reserved - not yet placed                 | 340×425   | Serving customers under the ZAM Ice canopy |
| `cake-cutting.jpg`        | Reserved - not yet placed                 | 340×422   | The cake-cutting moment |
| `order-poster.jpg`        | Reserved - not yet placed                 | 1254×1254 | The "Welcome to ZAM PAC" order poster |
| `widows-logo.jpg`         | Home Widows section emblem                | 443×553   | The ZAM Widows Impact Project mark |
| `widows-poster.jpg`       | Community page opening band               | 340×425   | The project poster displayed beside a 500 ml bottle |
| `og-image.jpg`            | WhatsApp / Facebook link preview          | 1200×630  | The ZAM Ice badge on the brand's navy-to-aqua gradient |

The **Reserved** rows are good photographs that the layout does not use yet.
Place them by pointing a `SmartImage` (or a data file) at the file name.

## The link preview (og-image.jpg)

When someone shares a link to the site on WhatsApp, Facebook, X or LinkedIn, the
card they see uses the tags in `index.html`. `og-image.jpg` is already generated
and already referenced - nothing to do here.

One thing to change at launch: `index.html` points at the image with a relative
path, `/images/og-image.jpg`. Once you have a live domain, change it to the full
address, `https://yourdomain.com/images/og-image.jpg`. Facebook will not fetch a
relative path, so previews stay blank until that is done.

## Preparing a new photograph

1. **Resize** - photos straight from a phone are often 4000 px wide. 1600 px is plenty.
2. **Compress** - aim for under 250 KB each. squoosh.app is free and runs in the browser.
3. **Rename** to the exact file name in the table, then overwrite.

## The hero background video

The hero plays a muted, looping video behind the headline. The file lives at
`public/media/hero.mp4` and is switched on by `enabled: true` in `HERO_VIDEO`
near the top of `src/components/sections/Hero.jsx`. It is never played for
visitors who have "reduce motion" turned on.

There is no poster frame, because the machine that built the site had no tool
to extract one. Until the first frame paints, the hero's gradient shows through,
which reads fine. If you add a still later, save it as `hero-poster.jpg` and
set the `poster` attribute on the video in `Hero.jsx`.

## Until a photo arrives

A missing photo shows a pale, neatly labelled placeholder instead of a broken
image icon, so you can judge the layout before the shoot is done. The placeholder
is drawn by `src/components/ui/SmartImage.jsx`; nothing needs changing - simply
dropping a correctly named file in this folder replaces it.
