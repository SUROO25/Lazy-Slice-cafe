# The Lazy Slice Cafe 🍕

A multi-page static website for a fictional neighbourhood pizza, coffee &amp;
live-music cafe. Rebuilt from an earlier college project into a cleaner,
responsive, semantic HTML/CSS/JS site with a distinct "ticket & chalkboard"
visual identity.

## Live pages

| Page | File |
|---|---|
| Home | `index.html` |
| Our Story | `about.html` |
| Gallery | `gallery.html` |
| Journal (blog) | `blog.html` |
| Reservations | `reservation.html` |
| Contact | `contact.html` |
| Login | `login.html` |
| Sign up | `signup.html` |

## What changed from the original project

- Rebuilt every page with semantic HTML5 and CSS Grid/Flexbox instead of
  `<table>`-based layout.
- One shared `css/style.css` design system instead of duplicated inline
  `<style>` blocks copy-pasted into every file.
- Relative links between pages instead of hard-coded local `file:///C:/...`
  paths, so the site actually works once hosted or cloned on another machine.
- Replaced scraped copy and photography from a real, unrelated business with
  original written content and royalty-free stock photography.
- Added a single `js/main.js` for the mobile nav, active-link highlighting,
  and reusable client-side form validation.
- Redesigned the reservation form as the site's signature interaction: a
  ticket-styled card with a party-size stepper, occasion chips, inline
  validation, and a confirmation "stamp" state — reused (in simpler form)
  for login, signup, and contact.
- Fully responsive down to small mobile widths, with visible keyboard focus
  states and `prefers-reduced-motion` support.

## Tech

Plain HTML, CSS and vanilla JavaScript — no build step, no dependencies.
Fonts are loaded from Google Fonts (`Big Shoulders Display`, `Inter`,
`Caveat`); photography is served from Unsplash's CDN.

## Running it locally

No build tools needed — just open `index.html` in a browser, or serve the
folder locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Pushing this to GitHub

```bash
cd lazy-slice-cafe
git init
git add .
git commit -m "Rebuild Lazy Slice Cafe site: semantic HTML, shared CSS, ticket-style forms"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

If you'd like it live on GitHub Pages: repo **Settings → Pages → Deploy from
branch → `main` / root**, then your site will be published at
`https://<your-username>.github.io/<your-repo>/`.

## Notes

This is a front-end demo — the reservation, login, signup, and contact forms
validate and show a confirmation state in the browser, but don't submit
anywhere. Wiring them to a backend (or a service like Formspree/Netlify
Forms) would be the natural next step.
