# Traditional Tamil Nadu 3D Wedding Invitation

An immersive, scroll-driven **pure 3D** wedding invitation website inspired by authentic Tamil Nadu Hindu wedding traditions — built with **React 19, TypeScript, Three.js / React Three Fiber, Drei, GSAP ScrollTrigger, and Tailwind CSS**.

All scenes are built natively in 3D (no placeholder photos of strangers' faces):
- **Scene 01 — Reception Entrance (`EntranceStage3D`)**: Carved teak doorway, authentic Pulli/Sikku kolam floor decal, swaying banana trees, flickering brass *kuthu vilakku* lamps, jasmine/marigold *thoranams*, and both sets of parents performing a gentle *Vanakkam* welcome.
- **Scene 02 & 03 — Reception Hall & Details (`HallStage3D`)**: Camera glides down the crimson gold-zari carpeted aisle flanked by Dravidian pillars, chandeliers, seated silk-draped guests, and the groom welcomed on the central stage, revealing the Reception details card.
- **Scene 04 — Morning Vinayagar Prayer (`VinayagarStage3D`)**: Lighting shifts into golden morning sunbeams illuminating a sculpted antique brass Lord Vinayagar idol inside a garlanded *prabhavali* arch with banana-leaf offerings, *kalasam*, *uruli*, incense smoke, and the family praying respectfully.
- **Scene 05 — Main Wedding Ceremony / Muhurtham (`MandapamStage3D`)**: Flower-wrapped 4-pillar mandapam, burning *Homa Kundam* (*Agni*) with rising embers, seated bride in crimson-and-gold Kanchipuram silk saree, groom tying the sacred yellow *thaali* cord, priest beside the fire, and joyous relatives under a slow-motion shower of 3D rose, jasmine, and marigold petals.
- **Scene 06 — Wedding Details (`WeddingDetailsScene`)**: Warm parchment details panel with `.ics` **Save to Calendar** download.
- **Scene 07 — Congratulations & Wishes (`WishesSection`)**: Validated interactive blessing form persisted in `localStorage`.
- **Scene 08 — Wedding Location (`VenueSection`)**: Separate Reception & Wedding venue cards with embedded Google Maps, Copy Address, and Get Directions.

## Customize Wedding Details

Edit a single file: **`src/config/weddingConfig.ts`**
- Update `bride` and `groom` names, Tamil names, and parents' names.
- Update `reception` and `wedding` dates, times, Muhurtham lagnam, addresses, and Google Maps URLs.
- Toggle `hasSeparateReceptionVenue` to `false` if both functions share the same hall.
- Customize all headings, Tamil slokas, and initial family wishes.

## Adding Relatives' or Couple Photos Later

By default, all characters are sculpted in dignified pure 3D with textured Kanchipuram silk sarees and gold-zari veshtis. When you are ready to add real photos:
1. Place optimized portraits inside `public/assets/relatives/` (e.g., `parents-bride.jpg`, `parents-groom.jpg`, `couple.jpg`).
2. Add the image paths to `WEDDING_CONFIG` in `src/config/weddingConfig.ts` and render them as carved gold portrait frames inside the relevant 3D stage or directly inside the Reception/Wedding details cards.

## Local Development

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check and create production bundle in dist/
npm run preview  # Preview production build
```

## Mobile & WhatsApp Resilience

- Automatically detects WebGL support, low-end mobile GPUs (caps DPR & petal count), and `prefers-reduced-motion`, falling back gracefully to a smooth CSS/Kolam animated experience.
- Zero external HDR downloads or large audio/video files — ambient temple bell & tanpura drone are generated procedurally via Web Audio API.
