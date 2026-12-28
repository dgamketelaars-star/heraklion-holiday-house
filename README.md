# Holiday House & Roof Garden · Heraklion

A one-page booking site for a studio holiday rental in Heraklion, Crete, with a private roof garden and plunge pool.

**Live demo:** https://dgamketelaars-star.github.io/heraklion-holiday-house/

## What's in it

- **Availability calendar.** Guests pick arrival and departure dates in a two-month calendar. Booked nights are blocked, and a stay that overlaps a booking is refused. The chosen dates carry straight into the booking request.
- **Booking request form.** Inline validation with clear error messages, labelled fields, autocomplete hints and a confirmation state.
- **Photo gallery.** An editorial grid with a full-screen lightbox. It works with the keyboard (arrow keys, Esc), and focus stays inside it while it's open.
- **Accessible by default.** Skip link, visible focus states, semantic landmarks, AA colour contrast, 44 px touch targets and support for `prefers-reduced-motion`.
- **Fast.** Compressed photos, lazy-loaded images below the fold, and no backend.

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · react-day-picker · Radix Dialog · lucide icons

## Run locally

```bash
npm install
npm run dev      # http://localhost:8080/heraklion-holiday-house/
npm run build    # production build in dist/
```

Every push to `main` builds and publishes the site to GitHub Pages through `.github/workflows/deploy.yml`. The same code also deploys to Netlify at the site root; `vite.config.ts` picks the base path from the `NETLIFY` environment variable.

## Note

This is a portfolio project. The reviews and booked dates are sample content. Booked periods are generated relative to today, so the calendar always looks realistic. The form does not send messages.
