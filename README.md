# Modern Architects

Website for Modern Architects, an architecture, interiors, construction and building-materials studio in Bareilly, Uttar Pradesh. Built with Next.js 16, React 19 and strict TypeScript.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Cinematic architecture film, four image-led service panels, project-preparation guidance, compact five-stage process, reference photography, enquiry form and location |
| `/services` | Architecture, Interiors, Construction and Materials, each with what it covers, what to expect, who it suits and a prefilled brief link |
| `/about` | How the studio thinks, how it works, the route from idea to keys |
| `/projects` | Reference library with filters and a full-screen lightbox |
| `/contact` | Brief builder, map, address and FAQ |

## Design system

- Warm white, charcoal and bronze; Montserrat display type with Poppins body text.
- Photo-led service panels, a compact five-stage process, and an enquiry sheet that fills in as visitors answer. The process stays in the page flow on every screen size.
- Motion pauses off-screen and falls back to still posters under `prefers-reduced-motion`. Content remains visible without scripting.
- Tokens live at the top of `app/globals.css`.

## Media and licences

None of the imagery is the studio's own work, and the site says so wherever it appears.

- **Video** is eight short clips from [Mixkit](https://mixkit.co) under the Mixkit Free Licence (commercial use, no attribution required). Encoded to small silent loops in `public/media`.
- **Photographs** are Wikimedia Commons images (CC BY-SA / CC BY) and Unsplash images under the Unsplash License in `public/images`. Credits and reference status are shown in the Library and footer.
- Replace entries in `lib/content.ts` with the studio's own photography and film as it is supplied, and update the credits. Add real projects there too.

## Enquiry delivery (not connected yet)

The brief builder validates in the browser and again in `app/api/enquiry/route.ts`. With no integration configured it returns an honest error and offers a copy-my-brief fallback; it never claims delivery.

To connect it, copy `.env.example` to `.env.local` and set `ENQUIRY_WEBHOOK_URL` to a trusted HTTPS endpoint that accepts a JSON `POST` and returns 2xx only after accepting it. Fields sent: `name`, `phone`, `email`, `projectType`, `stage`, `location`, `area`, `budget`, `timeline`, `notes`. Delivery to a local HTTPS receiver was tested end to end.

Before launch add rate limiting appropriate to your provider, a privacy policy and a data-retention practice.

## Needs confirmation from the studio

- Phone, email and WhatsApp number (none were verified, so none are shown).
- Founding year, team, awards and completed projects (none invented).
- Final scope of each service, which the site frames as "agreed per project".
- The shared Maps listing resolves to the Peer Bahora / Pilibhit Road address, which differs from the original project brief. Public directory mirrors show 4.7 / 74; verify the current count against the live listing before launch. No review text is quoted.
- Original Google Maps listing photographs could not be retrieved from the shared link in this environment. Current licensed visual references are clearly labeled and are not presented as studio work.
- Set `NEXT_PUBLIC_SITE_URL` in production so Open Graph images, the sitemap and robots resolve correctly.
