# Yatveek Interior website

Plain HTML, CSS and JavaScript. No build step.

- Text, phone numbers, address: `index.html`
- Colours and layout: `styles.css`
- WhatsApp number for enquiries: top of `script.js` (and the mobile bar link in `index.html`)

## Deploy to Vercel

Run `npx vercel --prod` in this folder and accept the defaults (framework preset: Other).
Or push the folder to GitHub and import the repository at vercel.com/new.

After the first deploy, put the full site address in the `og:image` tag in `index.html`
so shared links show the picture.
