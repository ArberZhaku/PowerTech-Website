# PowerTech — Website

A React + Vite site for PowerTech, a Mitsubishi Heavy Industries HVAC dealer in North Macedonia.

## Run it

```bash
npm install
npm run dev
```

`npm run build` produces a production build in `dist/`.

## Where things live

```
src/
  data/products.js       ← ALL product names, prices, specs, availability, images.
  data/translations.js   ← i18n dictionary — en / mk / sq, all UI chrome text.
  context/                 language state (LanguageContext)
  components/               reusable UI pieces
  pages/                     one file per route
```

## Brand colors (as specified)

| Token | Hex | Use |
|---|---|---|
| `power.red` | `#D71920` | logo, buttons, large accents, brand dot indicators |
| `power.redDeep` | `#B5121B` | button hover state |
| `power.redText` | `#EC5F65` | **derived**, not in the original list — a lightened red used only for small text (eyebrow labels, active nav links) on dark backgrounds, so it clears WCAG AA contrast (4.5:1+). Buttons, the logo and large headline text still use the exact `#D71920`. |
| `carbon.950` | `#0A1118` | navbar, hero, footer |
| `carbon.900` | `#172633` | cards, dark sections |
| `ash.100` | `#F4F7F8` | light backgrounds / near-white text on dark |
| `ash.300` | `#84929C` | secondary text |
| white | `#FFFFFF` | cards, headline text |

## Languages

English is fully written; Macedonian and Albanian translations are filled in for every piece of
site chrome — navigation, headings, buttons, forms, the system finder, comparison table,
specifications, footer and the legal pages' titles. The language switcher changes all of this
live. Product names, model numbers and the placeholder project entries in `data/products.js`
are intentionally left as-is (model numbers and kW values are identical in every language), and
the body text of the three legal pages is English-only for now — both are noted as the next
piece of translation work if you want to extend it further.

## Legal pages

`/privacy-policy`, `/cookie-policy`, `/terms-of-service` are plain-language **templates**, not
legal advice. Each one is flagged in-page for review by a qualified lawyer before launch, and
several fields (company registration number, registered address, deposit/cancellation terms)
are marked "Information to be confirmed" because they can't be verified from here. Fill those
in once confirmed, then have the pages reviewed.

The contact page intentionally has no form — it only displays the phone/WhatsApp/email/address/
hours fields, so the site collects no personal data through the site itself right now. No
analytics, tracking or advertising scripts are included, and no cookies are set, which is also
stated plainly on the Cookie Policy page rather than showing a cookie banner for cookies that
don't exist.

## About the "3D" product viewer

Only single studio photographs were supplied per product — not a 360° photo rig and not a 3D
model. `ProductViewer.jsx` builds an honest pseudo-3D interaction instead: pointer-driven tilt,
a shifting contact shadow, and an angle-reactive sheen. See the comment at the top of that file
for how to upgrade to a real 360° frame sequence or a Three.js/R3F model later.

## Image licensing note

Product photography was supplied by the client, sourced from the same manufacturer/distributor
material used to source the specifications. Confirm PowerTech has the right to publish this
imagery commercially (e.g. via the distributor agreement) before launch — that can't be verified
from inside this build. The Space Grotesk and Inter fonts loaded from Google Fonts are both
open-source (SIL Open Font License) and free for commercial use.

## Not yet built

- Contact form and backend — removed per the latest brief; only static contact details are shown.
- Google Maps embed — removed along with the form; add back once there's an address to plot.
- Full legal-page translation into mk/sq (titles are translated, body text is English).
- True 3D — see above.
