# afif_portfolio

Personal portfolio of Afiif Al Hauzaan Alfian, live at [afifalhauzan.vercel.app](https://afifalhauzan.vercel.app/).
Built with Next.js 15 (App Router, JavaScript), React 19, Tailwind CSS 3, and Framer Motion; deployed on Vercel.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build check before pushing
```

The contact form needs the variables in `.env` (mail + reCAPTCHA keys); the rest of the site works without them.

## Structure

```
src/app/
  page.js                     Home (intro, resume button)
  about/page.js               About: experiences carousel, tech/visual stack, interests
  projects/page.js            Projects page shell (title, contact link, socials)
  projects/1/page.js          Single "story" page (only one exists)
  contact/page.js             Contact form -> api/email (nodemailer) + api/captcha
  projectData.js              ALL project cards, grouped by category  <-- edit this to add projects
  components/
    CategorySelector.js       Category tabs, masonry card grid, slide-in detail panel
    Navbar.js, Socials.js     Shared header and social links
  swipeTransition.js          Page transition overlay
public/                       Card images (*.png/jpg) and public/videos/*.mp4
```

## Adding a project

1. Put the card image in `public/` (e.g. `public/telaahkarier.png`). Optional autoplay preview: an `.mp4` in `public/videos/`.
2. Add an object to the right category array in `src/app/projectData.js`:

```js
{
  id: 28,                         // unique across ALL categories (detail panel + URL use it)
  title: "TelaahKarier",
  description: "One or two sentences.",
  image: "/telaahkarier.png",
  video: "telaahkarier.mp4",      // optional, file name inside public/videos/ (no leading slash)
  isFeatured: true,               // optional, only makes the image load with priority
  team: ["Afiif Al Hauzaan (me)", "..."],   // optional
  tags: ["Next.js", "TypeScript"],
  // optional link buttons in the detail panel:
  github: "https://github.com/...",
  website: "https://...",
  figma: "https://www.figma.com/proto/...",
  videoLink: "https://youtu.be/...",
  design: "https://...",          // "Check out the Designs!" (Drive, Instagram, etc.)
}
```

Categories are the keys of `projectData` and the tabs follow their order: `Websites`, `UI/UX`, `Learning Media`, `Graphic Design`, `Videography`.
Adding a new key adds a new tab. A category with an empty array shows a "Coming soon" placeholder.
A card without `image` (and without `video`) shows a gradient placeholder until the image is added.

Card order follows array order. Run `npm run build` before pushing to catch typos in the data file.
