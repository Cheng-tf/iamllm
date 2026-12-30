# Tengfei Cheng — Academic Homepage

The Meadow theme uses a local pixel font and a responsive SVG landscape. The page is static and requires no build step.

## Local preview

Run `python -m http.server 8000` at the repository root and open http://localhost:8000.

## Content

- `index.html` contains the profile, news, publications, experience, projects, awards and hobbies. Set `data-published="true"` for published articles.
- `images/photo1.png` is the profile photo. The CV link points to `files/resume.pdf`.
- `meadow/style.css` sets the layout, light and dark colors, and responsive rules.
- `meadow/scene.js` draws the landscape. `meadow/controls.js` handles navigation, theme switching and publication filters.
- The local Jersey 10 font is distributed under the SIL Open Font License in `meadow/OFL.txt`.

## Publication sources

- Tidal forecasting journal article: https://doi.org/10.1016/j.epsr.2026.113398 — published title: “A multi-periodicity learning model for tidal current speed forecasting”, Electric Power Systems Research 261, 113398 (2026).
- DramaAgent paper: https://aclanthology.org/2026.aacl-long.163/
- DramaAgent Figure 2: https://aigeeksgroup.github.io/DramaAgent/show11-1.png

## GitHub Pages

The homepage uses a `robots` meta tag with `noindex, nofollow, noimageindex` to request exclusion from search engines while keeping direct links accessible. This is not authentication or a guarantee of privacy. Search engines must recrawl the page to see this instruction; the public GitHub repository and separately hosted assets may still be discoverable. Do not add a robots.txt crawl block, because crawlers need to fetch the page to read `noindex`.

To host this repository with GitHub Pages, select `main` and `/ (root)` in Settings → Pages if your account supports Pages for this repository. The expected project URL is `https://cheng-tf.github.io/iamllm/`. No custom domain is configured.

## Template attribution

Template and banner source: https://github.com/Jun-CEN/Jun-CEN.github.io (original styling credit: https://leoyuan.site/). The original template stylesheet is retained as a separate file. Existing personal website assets and repository license are retained. No visitor analytics or third-party tracking scripts are loaded by the homepage.
