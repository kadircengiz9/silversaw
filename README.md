# Silver Saw website

Static site (HTML, CSS and JS, no build step) for GitHub Pages.

```
index.html     Home
gallery.html   Gallery (filters, lightbox, before/after)
quote.html     Get a Quote (form + FAQ)
css/style.css  All styles (colors at the top under :root)
js/main.js     Icons, menu, animations, gallery, form
images/        All images (gallery photos in images/gallery/)
```

## Before going live: replace these

1. **Quote form**: connected to Formspree (form ID `mqpqvgre`, set in the form's
   `action` in `quote.html`). There's no photo upload because the free Formspree plan
   doesn't accept files; customers are asked to text photos instead.
2. **Testimonials**: `index.html`, section 8. Replace the 3 placeholder reviews
   and delete the `placeholder-tag` lines.
3. **Hours**: `quote.html`, contact card. Update the hours and delete the
   `placeholder-inline` line.
4. **Photos**: everything in `images/gallery/` is a stock **sample** photo with
   a "SAMPLE PHOTO" label. Replace each one with your own, keeping the same file name
   (or edit the `<figure class="g-item">` blocks in `gallery.html`). The
   `ba-*-before.jpg` / `ba-*-after.jpg` pairs are for the before/after sliders.
   `hero.jpg`, `about.jpg`, `why-us.jpg`, `cta-bg.jpg` and `banner-*.jpg` are
   stock photos from Unsplash (free to use). Swap them for your own when you can.
5. **Domain**: if you use your own domain, update the `canonical` / `og:` URLs
   at the top of each page and the URLs in the structured data in `index.html`.

## Hosting on GitHub Pages
Push these files to a repository, then go to Settings → Pages → Deploy from branch (main, root).
