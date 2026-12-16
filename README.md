# Syrian AI Olympiad (SOAI) Website

A static bilingual (Arabic RTL / English LTR) website prepared for GitHub Pages.

## Files
- `index.html` — page structure and content
- `styles.css` — responsive visual design
- `script.js` — translations, people data, sponsors, interactions, and forms
- `assets/` — logo and profile/sponsor images

## Add the SOAI logo
The supplied official SOAI logo is already included at:
`assets/soai-logo.webp`

The header and footer use this wide logo while preserving its aspect ratio. Replace this file with an updated official logo if needed, keeping the same filename.

If the logo is missing, a text-based SOAI mark appears automatically.

## Add profile photos
Place each person's photo in `assets/` using the exact filename in `script.js`.
Examples:
- `assets/ahmed-hindi.jpg`
- `assets/eyad-alshami.jpg`
- `assets/farah-boustati.jpg`

The exact filenames for every person are already specified in the `people` object in `script.js`.
You may use JPG, PNG, or WebP, but if you change the extension, also update that person's `image` value in `script.js`.
If an image is missing, the card displays initials instead.

LinkedIn profile images are not downloaded automatically because LinkedIn commonly blocks direct profile-photo embedding and automated retrieval. To keep photos reliable on GitHub Pages, save each publicly usable profile photo locally in `assets/` using the exact filename configured in `script.js`. Only publish photos you have permission to use. If you provide the photos or direct image files, place them in `assets/` and the cards will display them.

## Edit people and LinkedIn links
Open `script.js` and edit the `people` object. Each person has:
- `name` / `nameAr`
- `role` / `roleAr`
- `linkedin`
- `image`
- `summary` / `summaryAr`

Each person card is a single-click link. Clicking anywhere on the card opens that person’s LinkedIn profile in a new tab. Profile photos are loaded from local `assets/` files when supplied; LinkedIn does not provide a reliable public image URL for static GitHub Pages sites.

## Add sponsors
In `script.js`, find `const sponsors = []` and add entries like:

```js
const sponsors = [
  {
    tier: "National",
    name: "Sponsor Name",
    logo: "assets/sponsors/sponsor-name.png",
    website: "https://example.com"
  }
];
```

Supported tiers currently shown: `National`, `Platinum`, `Gold`, `Silver`.
You can add new tiers by editing the `tiers` array inside `renderSponsors()`.

## Activate email forms
Forms use FormSubmit AJAX:
`https://formsubmit.co/ajax/soai@scs.org.sy`

1. Publish the site.
2. Submit a test message using the website.
3. FormSubmit will send an activation email to `soai@scs.org.sy` the first time.
4. Open that email and confirm activation.
5. Submit another test message to verify delivery.

Every section contact form automatically includes its section name in the email subject.
The sponsorship form also includes the organization and sponsorship category in the message body.
If FormSubmit is unavailable, the form displays a `mailto:` fallback link.

Important: GitHub Pages is static hosting. The form relies on FormSubmit, an external third-party service. Do not put private API keys or secrets in this repository.

## Publish on GitHub Pages
1. Create a GitHub repository, for example `soai-website`.
2. Upload `index.html`, `styles.css`, `script.js`, `README.md`, and the `assets` folder to the repository root.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish and open the generated URL.

## Important data verification
The coach entry displayed as **Ghassan Al-Khatib** currently uses the LinkedIn URL supplied with the name `mohammad-khair-alshaabani`. Please verify that this is the correct profile before publishing.
The expert roles for Mark Jabbour, Majd Al-Kawaas, and Sarah Albarri are intentionally generic because specific titles were not provided.


### Person cards
Every person card is a single-click link. Clicking anywhere on a card opens that person’s LinkedIn profile in a new tab. Profile photos are loaded from local `assets/` files when supplied; LinkedIn does not provide a reliable public image URL for static GitHub Pages sites.

## Website pages

The site is split into dedicated pages:
- `index.html` — homepage and Olympiad information
- `organizers.html` — organizing team
- `scientific.html` — scientific committee
- `coaches.html` — coaches
- `experts.html` — past collaborating experts

Keep all HTML files, `styles.css`, `script.js`, and the `assets` folder in the same repository root so navigation and profile images work correctly.
