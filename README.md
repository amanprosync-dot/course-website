# ProSync Edu — Course Website

Pure HTML + CSS + vanilla JS. No frameworks, no build step. Open `index.html` in a browser or upload the folder to any static host.

```
prosync-edu/
├── index.html          Home page (all courses + brand trust)
├── courses.html        All courses: search, category chips, sort, empty state
├── course.html         ONE sales-page template → course.html?c=<slug>
├── css/
│   └── style.css       Design system + all styles (tokens at the top)
├── js/
│   ├── courses-data.js ALL course + site content (edit this file)
│   └── main.js         Rendering + every interaction
├── robots.txt
├── sitemap.xml         Add a <url> line here for each new course
└── README.md

Live address: https://learning.prosyncedu.com
```

Search the code for **`SWAP`** to find every placeholder (photos, videos, numbers, testimonials, links).

---

## 1. Add a new course

1. Open `js/courses-data.js`.
2. Copy one complete course object inside `courses: [ … ]` and paste it after the last one, with a comma between them.
3. Change at least:
   - `slug`: unique and URL-safe, e.g. `"shopify-d2c"`. The page URL becomes `course.html?c=shopify-d2c`.
   - `title`, `tagline`, `category` (`marketing` / `amazon` / `ai` / `business`), `icon`, `theme` (two hex colours for the thumbnail).
   - `price` and `originalPrice` as plain numbers (e.g. `2999`). The % OFF is calculated for you.
   - `enrollUrl`: your Razorpay link.
   - `outcomes`, `forWho`, `notFor`, `curriculum`, `bonuses`, `testimonials`, `faqs`.
4. Save. The course then appears automatically in the home grid, the mega-menu, the mobile menu, the All Courses page and "You may also like", and it gets its own sales page.

Notes:
- **Icons:** pick any name from the `ICONS` object in `main.js`, e.g. `megaphone`, `target`, `package`, `bot`, `cart`, `rocket`, `zap`, `sparkles`.
- **Thumbnails:** leave `thumbnail: ""` to use the generated gradient art, or set it to an image URL (16:9, about 1280×720).
- **Free previews:** add `preview: true` to a lesson to show the "Free preview" tag. Clicking it plays `previewVideo`.
- **New category:** add `{ id: "design", label: "Design" }` to `categories`.
- **Footer links:** the footer course links in the three HTML files are plain HTML, so add the new course there by hand.
- **Sitemap:** add `<url><loc>https://learning.prosyncedu.com/course.html?c=<slug></loc></url>` to `sitemap.xml`, and add the same URL to the `ItemList` block in `courses.html`.

## 2. Change colours and fonts

All design tokens are at the top of `css/style.css` under `:root`:

```css
--brand: #4F46E5;   /* indigo accent: links, highlights, primary buttons */
--cta:   #FF6B2C;   /* orange: every "Enroll Now" button */
--ink:   #0F172A;   /* headings */
--font-display: "Plus Jakarta Sans", …;
--font-body:    "Inter", …;
```

- The orange buttons use dark text (`--cta-ink`) because white on `#FF6B2C` fails WCAG AA contrast.
- **To change fonts:** update the Google Fonts `<link>` in the `<head>` of all three HTML files, then update the two `--font-*` variables.

## 3. Plug in Razorpay checkout links

Set each course's `enrollUrl` in `courses-data.js`, e.g. `"https://rzp.io/l/your-page"`. You can use a Razorpay Payment Page, a Payment Link or your LMS checkout URL.

While a link still contains `REPLACE`, clicking Enroll shows a small "Checkout link not set yet" note instead of sending people to a broken page.

> Razorpay requires live Privacy, Terms and Refund pages. The footer already links to `privacy.html`, `terms.html` and `refund.html`, but you need to create those pages.

## 4. Meta Pixel and GA4

1. In the `<head>` of **each** HTML file, find the `ANALYTICS PLACEHOLDERS` comment.
2. Uncomment the Pixel and/or GA4 snippet and replace `YOUR_PIXEL_ID` / `G-XXXXXXXXXX` with your own IDs.

These events are already wired up in `main.js` (`track()`):

| Action                    | Meta Pixel         | GA4              |
|---------------------------|--------------------|------------------|
| Any "Enroll Now" click    | `InitiateCheckout` | `begin_checkout` |
| Course page view          | `ViewContent`      | `view_item`      |
| Exit-popup form submitted | `Lead`             | `generate_lead`  |
| WhatsApp click            | `Contact`          | `contact`        |

Each event sends the course name, slug, price and `currency: "INR"`. If you use GTM, the same events are pushed to `dataLayer` as `ps_InitiateCheckout` and so on.

Fire `Purchase` from your Razorpay thank-you page, not from this site.

## 5. WhatsApp number, email and login URL

In `courses-data.js` → `site`:

```js
whatsapp: "919217529365",          // digits only, with country code
whatsappMessage: "Hi ProSync team! …",
email: "support@prosyncedu.com",
loginUrl: "https://learn.prosyncedu.com/login",
leadEndpoint: "",                   // webhook for the exit-intent form
```

Every WhatsApp button (`data-wa`) builds its link from this config.

**Exit-intent form:** set `leadEndpoint` to a MailerLite / FlexiFunnels / Zapier / Make webhook. The form POSTs JSON with `name`, `whatsapp`, `email` and `source`. While `leadEndpoint` is empty, the form runs in demo mode and only logs to the console.

## 6. Keep urgency honest (please read)

These widgets can each be switched off in `site.features`: the countdown, "Only X seats left", the "Rahul from Pune just enrolled" toast and the announcement bar.

- **Countdown:** the default is an evergreen 24-hour timer per visitor.
- **Seats left:** the number is generated, not real.
- **Enrollment toast:** the names come from `site.recentEnrollments`, not from real sales.
- **Testimonials and results:** every one in the files is a sample.

Before launch, either connect these to real data (a real offer deadline, real seat caps, real recent buyers with consent, real reviews) or turn them off.

India's CCPA *Guidelines for Prevention and Regulation of Dark Patterns, 2023* specifically cover false urgency and fake social proof. Meta's ad review also checks landing pages for this. Real numbers convert better over time anyway.

## 7. Deploy

**Netlify (drag and drop)**
1. Go to app.netlify.com → *Add new site* → *Deploy manually*.
2. Drag the `prosync-edu` folder in. The site is live in seconds.
3. Go to *Domain settings* and add `learning.prosyncedu.com`. In your DNS for prosyncedu.com, add a **CNAME** record: name `learning`, value = the address Netlify/Vercel shows you (e.g. `your-site.netlify.app` or `cname.vercel-dns.com`).

**Netlify / Vercel via Git**
1. Push the folder to a GitHub repo.
2. Import the repo in Netlify or Vercel.
3. Use framework **None / Other**, no build command, and output directory `/` (root).

**After deploying**
- The site is already set up for `https://learning.prosyncedu.com` (canonical, og:url, JSON-LD, sitemap.xml, robots.txt). If the domain ever changes, search-and-replace that URL across the folder.
- Submit `https://learning.prosyncedu.com/sitemap.xml` in Google Search Console.
- Replace `images/og-image.png` (1200×630) and `images/logo.png` with your designed versions if you have them.
- Set `site.ratingsVerified: true` only when course ratings are real.
- Run Lighthouse in Chrome DevTools to check performance.

## 8. Before launch checklist

- [ ] Search for `SWAP` and replace every placeholder: Amar's photo, YouTube IDs, social URLs, numbers.
- [ ] Use real testimonials (with consent), or remove them.
- [ ] Set real Razorpay `enrollUrl`s.
- [ ] Add the Pixel and GA4 IDs.
- [ ] Create the privacy, terms and refund pages.
- [ ] Decide on the countdown, seats and toast (section 6).
- [ ] Set `leadEndpoint` for the exit popup.
