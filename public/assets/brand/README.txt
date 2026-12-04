WHERE TO UPLOAD FAVICON, LOGO & SOCIAL SHARE (OG) IMAGE
=======================================================

1. Favicon & Brand Logo:
   Drop your files into `public/`:
   - public/favicon.ico        (browser tab icon)
   - public/apple-touch-icon.png
   - public/assets/brand/logo.png   (then set brand.logoPath: '/assets/brand/logo.png' in src/config/workbenchConfig.ts)

2. Discord / Social Share Banner (OpenGraph):
   Drop a 1200x630 banner image at:
   - public/og-image.png
   index.html already points og:image and twitter:image to `/og-image.png`.
