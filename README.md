# tutupoznan.pl

The business-card website of TUTU Polscy Projektanci, the Polish-designer concept store in Stary Browar, Poznań. It is one static page with no build step, no server and no cookies. Polish and English both live in `index.html`, and a small script shows one of them.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The whole page, both languages |
| `style.css` | All styling |
| `main.js` | Language switch and the Targi carousel |
| `fonts/` | Proxima Nova Regular (licensed, WOFF2) |
| `img/brands/` | Marki TUTU tiles, 290 × 290, white logo on black |
| `img/targi/` | Fair posters for the carousel, 720 × 1280 |
| `video/` | Fair video (540 × 960) and its poster frame |
| `404.html` | Sends any unknown address, such as old Shoper links, to the home page |
| `CNAME` | The custom domain for GitHub Pages |

## Updating content

Every visible text exists twice, once with `lang="pl"` and once with `lang="en"`. Change both.

- **Brands:** add or remove an `<img>` in `<div class="brands">`. A new tile must match the others: a square JPEG, 290 × 290, white logo on black. The grid shows six per row on a computer and four on a phone, so a multiple of 12 keeps the last row full.
- **Opening hours:** edit the two `.line` spans under "Godziny otwarcia", and the `openingHoursSpecification` in the JSON block in `<head>`, which Google reads.
- **Carousel:** each slide is an `<img class="slide">` or the `<video>` in `#targi-track`. Slides loop in the order written. The page starts with the video in the centre, so keep the slides you want on its left above it.

## Hosting on GitHub Pages

1. Push this folder as the root of a repository and enable Pages for the `main` branch, root folder.
2. In Pages settings, set the custom domain to `tutupoznan.pl` and turn on "Enforce HTTPS" once the certificate is issued.
3. At the domain registrar, point the domain at GitHub:
   - `A` records for `tutupoznan.pl`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `AAAA` records: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `CNAME` record for `www`: `<github-user>.github.io`
4. Verify the domain under the GitHub account's Pages settings, so no other account can claim it.
