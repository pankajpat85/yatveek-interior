# Yatveek Interior website

Plain HTML, CSS and JavaScript. No build step.

- Text, phone numbers, address: `index.html`
- Colours and layout: `styles.css`
- WhatsApp number for enquiries: top of `script.js` (and the mobile bar link in `index.html`)

- Inspiration photos: the `slide` blocks in `index.html`, loaded from Unsplash (free licence). Replace them with your own project photos when ready.

After changing `styles.css` or `script.js`, raise the `?v=` number on both links in `index.html`
so browsers fetch the new files instead of a saved copy.

## Deploy to Vercel

Run `npx vercel --prod` in this folder and accept the defaults (framework preset: Other).
Or push the folder to GitHub and import the repository at vercel.com/new.

## If the site address changes

The address `https://yatveek-interiors.vercel.app/` is used for search engines and link
previews in `index.html`, `robots.txt` and `sitemap.xml`. Replace it in all three.
