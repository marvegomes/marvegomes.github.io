# Marve Gomes — GitHub Pages migration

This is a static archive of the publicly linked pages on https://www.marvegomes.com/,
captured on 2026-12-31. It is not a Google Sites editor export.

## Preview before publishing

Extract the ZIP into a folder. From that folder run:

```sh
python -m http.server 8000
```

Open http://localhost:8000/ in a browser. On Windows, use `py -m http.server 8000`
if `python` is unavailable. The HTML can also be opened locally, but a local
HTTP server better reflects how GitHub Pages serves it.

## Publish on GitHub Pages without changing the domain

1. Create a new GitHub repository, preferably named `YOUR_USERNAME.github.io`.
   Use a public repository if using GitHub Free.
2. Upload the **contents** of this folder, including the hidden `.nojekyll`
   file and nested folders. Do not upload the ZIP itself.
   The folder contains many media files; Git is recommended over the web
   uploader. In the extracted folder:

   ```sh
   git init
   git add .
   git commit -m "Migrate portfolio from Google Sites"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_USERNAME.github.io.git
   git push -u origin main
   ```

   If the repository already contains commits, clone it and copy these files
   into that clone instead of force pushing.
3. In the repository's Settings → Pages, select **Deploy from a branch**,
   branch `main`, folder `/(root)`.
4. Review the published GitHub Pages URL. Check navigation, images, mobile
   layout, all embedded videos and the interactive Insect project.
5. Only when satisfied, configure the custom domain in GitHub Pages and
   change the corresponding DNS records at your domain's DNS provider.
   Follow GitHub's custom domain instructions. Do not delete the Google Site
   or alter its DNS records before testing the new site.

Documentation:
- https://docs.github.com/en/pages/quickstart
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

## What was transferred

- 45 publicly reachable pages, including project, initiatives and artwork pages.
- Original published section order, text, inline styling, images and animated GIFs.
- Local stylesheets, fonts where downloadable and media assets.
- Directory-based URLs, preserving the original page routes. Internal links now
  use relative paths; a /home/ alias is included.
- New standalone navigation, site search and carousel controls. Google Sites
  viewer JavaScript, reporting, cookie banner and editor-only features were
  removed.
- Original YouTube video and playlist IDs, via youtube-nocookie.com.
- Original Drive and Fabella embeds and their external dependencies.

## Limitations and review checklist

- Pages that are not publicly reachable through links were not discoverable.
- This is an HTML snapshot, not an editable Google Sites project. The original
  content section markup is retained to preserve the layout. Header/navigation
  was rebuilt, so its appearance and behaviour will differ somewhat.
- One LinkedIn link-card thumbnail on Super Recycler was unavailable; the
  existing text and link remain. The Drive preview thumbnail on IGDA @ GDC
  was unavailable; the Drive embed and a link remain.
- The Calibri web font files were unavailable. The system Calibri/Carlito
  font, or the original CSS fallback, will be used.
- Videos and interactive embeds still depend on their original providers and
  permissions. No video files or protected material were downloaded.
- All local link and asset paths were checked and resolve; the standalone JS
  passed syntax checks. Browser-based visual testing was not possible in the
  migration environment. Please verify the visual layout and external
  playback before switching DNS.
- The original site and DNS were not changed.

## Editing

Each page is stored in its own directory as `index.html`. The assets folder
contains the downloaded site styles, fonts and other media. The standalone
navigation and carousel/search code are in `assets/migration.css` and
`assets/migration.js`. If you change page text, update
`assets/search-index.js` as needed so its search results stay current.
