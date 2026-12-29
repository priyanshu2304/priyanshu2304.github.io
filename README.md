# priyanshu2304.github.io

My personal website. Plain HTML, CSS and JavaScript: no build step and no dependencies.

## Files

- `index.html`: all the words on the page
- `style.css`: colours, type and layout (colours are at the top, light then dark)
- `script.js`: menu, scroll effects, the "Follow a tap" drawing and the copy button
- `share.png`: the picture shown when the link is shared on WhatsApp or LinkedIn
- `robots.txt`, `sitemap.xml`: help search engines find the page
- `schibsted-grotesk.woff2`, `newsreader.woff2`: the fonts, with their licences

## Run it locally

    python3 -m http.server 8000

Then open http://localhost:8000.

## Put it online

1. Name the repository `priyanshu2304.github.io` and make it public.
2. Upload these files to the `main` branch.
3. In Settings > Pages, choose "Deploy from a branch", then `main` and `/ (root)`.

If the address changes, update it at the top of `index.html` (the `canonical`, `og:` and `ld+json` parts), in `robots.txt` and in `sitemap.xml`.
