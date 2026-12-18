# afif_portfolio

Personal portfolio of Afiif Al Hauzaan Alfian, live at [afifalhauzan.vercel.app](https://afifalhauzan.vercel.app/).
Built with Next.js 15 (App Router, JavaScript), React 19, Tailwind CSS 3, and Framer Motion; deployed on Vercel.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build check before pushing
```

The contact form needs these in `.env` (and in Vercel); the rest of the site works without them:

| Variable | What |
|---|---|
| `MY_EMAIL`, `MY_PASSWORD` | Gmail account + app password that sends the message to itself |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | reCAPTCHA Enterprise site key (score-based, no checkbox); its domains must include the site and `localhost` |
| `RECAPTCHA_PROJECT_ID` | Google Cloud **project ID** that owns that site key (not the site key, not the project number) |
| `RECAPTCHA_API_KEY` | API key in the same project, API restriction = reCAPTCHA Enterprise API, application restriction = None (server-side calls send no referrer) |

`/api/email` rejects a message unless the token is valid, its action is `CONTACT` and the score is >= 0.5; the reason is logged server-side (`reCAPTCHA rejected: ...`).

## Structure

```
src/app/
  page.js                     Home (intro, resume button)
  about/page.js               About: experiences, tech/visual stack, interests
  projects/page.js            Projects page shell (title, contact link, socials)
  projects/1/page.js          Single "story" page (only one exists)
  contact/page.js             Contact form -> api/email (reCAPTCHA Enterprise check, then nodemailer)
  projectData.js              ALL project cards, grouped by category  <-- edit this to add projects
  experienceData.js           About-page experiences, in display order <-- edit this to add roles
  components/
    CategorySelector.js       Category tabs, masonry card grid, slide-in detail panel
    ExperienceCard.js         One experience: text + auto-advancing photo carousel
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

Categories are the keys of `projectData` and the tabs follow their order: `Websites`, `UI/UX`, `Graphic Design`, `Videography`, `Learning Media`.
Adding a new key adds a new tab. A category with an empty array shows a "Coming soon" placeholder.
A card without `image` (and without `video`) shows a gradient placeholder until the image is added.

Card order follows array order. Run `npm run build` before pushing to catch typos in the data file
(stop `npm run dev` first: both write to `.next/`).

## Adding an experience

Add an object to `src/app/experienceData.js` (array order = display order):

```js
{
    org: "Optiik Photography & Design",
    role: "Vice Head of ...",
    period: "2025–2026",
    description: "One or two sentences.",
    images: [{ src: "/optiik1.jpg", width: 280, height: 280 }],  // 2+ images = carousel
    interval: 4000,   // ms between slides
    delay: 1000,      // ms before the first slide, to stagger cards
},
```
