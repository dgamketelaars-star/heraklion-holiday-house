# Holiday House & Roof Garden · Heraklion

A one-page booking site for a studio holiday rental in Heraklion, Crete, with a private roof garden and plunge pool.

> **Demo website.** Reviews, prices and booked dates are sample content. Built as a UX and front-end portfolio project; nothing you enter is sent or stored.

**[▶ View the live demo](https://dgamketelaars-star.github.io/heraklion-holiday-house/)**

<p align="center"><img src="docs/preview.jpg" alt="The holiday rental site on desktop and phone, with the rooftop plunge pool in the hero" width="860"></p>

## The brief

Holiday rentals live or die on direct bookings. The goal was a single page that sells the stay in a few seconds (the roof garden and pool), answers the practical questions a guest has before booking, and makes asking for dates as easy as on a booking platform, without the platform fees.

## UX decisions

- **Lead with the unique selling point.** The hero shows the roof garden and pool, with a short promise and one primary action: check availability.
- **Availability before the form.** Guests first pick dates in a calendar where booked nights are blocked; the chosen dates then carry straight into the request form, so nobody fills in a form for dates that aren't free.
- **Trust close to the decision.** Reviews, house details and the location sit between the photos and the booking section, answering doubts right before the guest acts.
- **Photos first, text second.** An editorial gallery with a full-screen lightbox lets guests explore the space at their own pace.

## What's in it

- **Availability calendar:** two-month view, blocked nights, overlapping stays refused.
- **Booking request form:** inline validation with clear messages, autocomplete hints and a confirmation state.
- **Photo gallery:** full-screen lightbox that works with arrow keys and Esc and keeps focus inside while open.
- **Fast:** compressed photos, lazy-loaded images below the fold, no backend.

## Quality

- **Accessible:** skip link, semantic landmarks, one `h1` per page, visible keyboard focus, AA colour contrast, 44 px touch targets, labelled form fields and support for `prefers-reduced-motion`.
- **Tested:** key flows are checked in a real browser with Playwright on desktop and mobile widths, including keyboard use and horizontal overflow.
- **Responsive:** designed mobile-first and checked from 390 px phones to 1440 px desktops.

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · react-day-picker · Radix Dialog · lucide icons

## Run locally

```bash
npm install
npm run dev      # http://localhost:8080/heraklion-holiday-house/
npm run build    # production build in dist/
```

Every push to `main` builds and publishes the site to GitHub Pages through `.github/workflows/deploy.yml`.
