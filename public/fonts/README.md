# Noblesse UI webfont subsets

These are modified subsets of Pretendard Variable v1.3.9, distributed under the SIL Open Font License 1.1. Copyright and license terms are preserved in `OFL.txt` and the font metadata. The modified family and PostScript names are **Noblesse UI / NoblesseUI**, respecting the upstream reserved font names.

Source: https://github.com/orioncactus/pretendard/tree/v1.3.9

Original font: https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/packages/pretendard/dist/web/variable/woff2/PretendardVariable.woff2

Source SHA-256: `9599f12fd42fc0bce1cd50b47a0c022e108d7aa64dd0d1bb0ed44f3282d900b4`

`home` includes the rendered homepage text, accessible labels and ASCII. `service` adds service and contact copy, `catalogue` adds custom-order, guide listing and gallery text, and `content` covers the remaining rendered characters. Disjoint CSS unicode ranges let the homepage use its subset alone. Long-form guide text uses the local system font stack configured in `GuideArticleView.vue`. The original variable weight axis and glyph designs are retained, with CSS exposing weights 100–900. Characters outside the current content fall back to the configured system font.

When adding content, build the site, then regenerate with Python and `fonttools[woff]`/`brotli` installed:

```text
# With the local Pages Worker running on 127.0.0.1:9853
curl --fail --silent --show-error http://127.0.0.1:9853/guide -o .nuxt/guide-index.html
python scripts/subset-fonts.py --source PATH_TO_ORIGINAL_FONT --html-root dist --guide-index .nuxt/guide-index.html
npm run build
```

Inspect `manifest.json`, preview the homepage and edited content, and verify new characters are included. Each generated font URL includes a short SHA-256 revision so cached subsets stay in sync with their Unicode ranges. The Nuxt preload uses the same revision as the home font. Run `npm run verify:seo` after rebuilding to check the URLs against the files. The original source font is not needed by the deployed site. Generated files are committed. Production builds do not require Python or download fonts.
