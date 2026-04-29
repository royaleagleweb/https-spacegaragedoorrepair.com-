# Space Garage Door Repair — Static Site Clone

A multi-page, static-HTML clone inspired by the layout and content of `https://spacegaragedoorrepair.com/`. Built with plain HTML, CSS and a small amount of vanilla JS — no build step required.

## Pages

- `index.html` — Home (hero, services, why-us, brands, testimonials, service area, quote form)
- `services.html` — Services overview
- `about.html` — Company background and values
- `contact.html` — Contact info and quote form
- `privacy-policy.html` — Privacy policy
- `terms.html` — Terms and conditions

## Stack

- HTML5 + CSS custom properties
- Google Fonts: Inter + Poppins
- Font Awesome 6 (CDN) for icons
- One small `script.js` for the mobile nav toggle, animated counters, and the demo contact form

## Run locally

Open `index.html` directly in your browser, or serve it:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Notes

- The contact form is wired up on the front-end only — no backend handler is included.
- Hero and "why us" sections use Unsplash background images via URL; replace with your own assets for production.
- Phone, brand list, and content reflect publicly listed information about Space Garage Door Repair (Houston, TX). Replace the demo testimonials before going live.
