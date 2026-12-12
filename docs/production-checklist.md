# Production verification checklist

Run for every release. Record the commit SHA, deployment URL, date, and reviewer.

## Build
- [ ] Install dependencies using the committed lockfile.
- [ ] Run npm run lint.
- [ ] Run npm run build.
- [ ] Confirm Vercel production deployment is READY for the intended commit.

## Browser checks
- [ ] Check 320, 390, 768 and 1440 px viewport widths for horizontal overflow.
- [ ] Test navigation, keyboard dismissal and focus visibility.
- [ ] Test galleries, swipe gestures, arrows and thumbnails where present.
- [ ] Test service dialogs and contact or reservation links without submitting real requests.
- [ ] Verify map markers, directions, zoom and fullscreen where supported.
- [ ] Verify images, business details, footer links and policies.
- [ ] Check browser console for errors and run accessibility and performance audits.

## SEO
- [ ] Verify production canonical URLs and social metadata.
- [ ] Verify robots.txt and sitemap.xml return successfully.
- [ ] Verify sitemap URLs resolve and match canonical URLs.
- [ ] Check Google Search Console indexing if property access is available.

Do not mark a check complete without evidence. A successful build alone does not establish browser quality or indexing.
