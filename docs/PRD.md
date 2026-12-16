# Wanderlist: Product Requirements

Status: draft. Each section can be edited on its own. Open decisions are marked **[Open]**.

## 1. Overview

- **Problem:** planning a trip means juggling a map, a list of places and a pile of links. It is hard to see where things are relative to each other.
- **Goal:** build a trip on a map, day by day. Find places with Google, add them to a day, and see them as a numbered list and as numbered pins on the same map.
- **Users:** the owner, planning their own trips. Sharing and collaboration come later.
- **Scope now:** no login. Anyone with the link can view and add.

## 2. Current state

Done:

- Home page with the trip list and a "New trip" form. Each trip card links to the dashboard.
- Dashboard at `/map?trip=<id>`: gradient header with trip name and dates, and a back link to the trip list.
- Places for the trip, grouped by day, in the side drawer. Each card shows the name, stars, category, address and a two-line description, plus a "Rate this place" dropdown (UI only, not saved).
- Supabase client typed from the generated schema, and `getPlaces(tripId)`.

Not done:

- Real photos on the cards (all cards show a gradient).
- Numbers on cards.
- Pins on the map (the map only shows a globe).
- Search and add places.

## 3. Features

### A. Places list with images

- **Story:** as a planner, I see a photo for each place so I can recognize it quickly.
- **Requirements:**
  - Each card shows a photo, or a soft gradient when there is none.
  - Photos come from Google Places, looked up from the place's `google_place_id` each time the card is shown. Google photo URLs expire, so they are not stored in `photo_url`.
  - The lookup runs on the server, so the API key never reaches the browser.
  - Photos load lazily: only cards on screen request one.
- **Acceptance:**
  - A place with a Google id shows its photo.
  - A place with no photo, or whose photo fails to load, shows the gradient.
  - The API key does not appear in the page, in network responses visible to the browser, or in the redirect.

### B. Numbered place cards

- **Story:** as a planner, I see each place's number on its card, so I can match the list to the map.
- **Requirements:**
  - Each card shows a number badge.
  - Numbers restart at 1 on each day, ordered by `order_index` within the day.
  - The badge is colored by day (see D), so a number is unique together with its color.
  - The number is derived on the client from the sorted places. It is not stored in the database.
  - The same number appears on that place's pin on the map.
- **Acceptance:**
  - Day 1 with 3 places and Day 2 with 2 places are numbered 1 to 3, then 1 and 2.
  - A card's badge matches its pin.
  - Adding a place to a day gives it the next number in that day. Other days are unaffected.

### C. Search and add places

- **Story:** as a planner, I search Google for a place, see a few results, and add one to a chosen day.
- **Requirements:**
  - A search box sits under the trip header, above the day list.
  - Search runs on submit, not on every keystroke, to limit Google usage.
  - It shows up to 5 results with name, category, address and stars.
  - Each result has a day picker (existing days plus the next new day, defaulting to the last day) and an "Add to trip" button. A place already in the trip shows "Added".
  - Adding saves a row in `places` with the Google id, coordinates, address, rating, review count, category, phone, website, hours and description. It goes at the end of the chosen day.
  - The list and the map update right after adding, without a page reload.
- **Acceptance:**
  - Searching "Red Hills Market Dundee" returns it.
  - Adding it puts it last in the chosen day, with the next number.
  - A search or save failure shows a friendly message, not the raw error.
  - The whole flow works with the keyboard alone.

### D. Places on the map

- **Story:** as a planner, I see all of the trip's places on the map, with the same numbers as the list.
- **Requirements:**
  - Each place is a pin placed from its `lat` and `lng`, with its number inside.
  - Pins are colored by day, using the same four day colors as the card badges (`--day-color-0` to `--day-color-3` in `tokens.css`), taken from the brand palette: pink, teal, orange, yellow. The colors repeat after the fourth day.
  - When a trip loads, the map zooms to fit all of its pins.
  - Selecting a card highlights its pin, and selecting a pin scrolls to and highlights its card.
- **Acceptance:**
  - Every place in the trip has a pin, and none sit under the map controls.
  - A pin's number and color match its card's number and its day section.
  - A newly added place gets a pin right away.

## 4. Data

- **`places` table:** `trip_id`, `day`, `order_index`, `name`, `address`, `lat`, `lng`, `google_place_id`, `rating`, `review_count`, `category`, `description`, `website`, `phone`, `hours`, `photo_url` (kept empty on purpose), and more. `user_id` stays empty while there is no login.
- **Numbering and colors:** derived on the client from `day` and `order_index`: the number counts within the day, and the color index is the day's position in the trip modulo 4.
- **Types:** generated from the Supabase schema into `src/types/database.ts`. Regenerate after any schema change.

## 5. Technical constraints

- **Google key:** server-only (`GOOGLE_PLACES_API_KEY`, no `NEXT_PUBLIC_` prefix), used only from Next.js route handlers. Search and photo lookups go through those routes.
- **Photos:** resolved from the Google id on each view, with a short HTTP cache. Not stored. Check Google's current terms before caching more.
- **Rate limits:** keep concurrent photo lookups low (around 6) and load photos lazily. A past project got throttled when 30+ cards fired at once.
- **Write access:** adding a place uses the anon key, so the `places` table needs an insert policy for the anon role until there is login. That makes places writable by anyone with the anon key.
- **Quota:** with no login, the search and photo routes are open to anyone. Restrict the Google key to the Places API and set a budget alert in Google Cloud. Validate and limit search input.
- **Map:** Mapbox GL JS with the existing public token.

## 6. Out of scope for now

- Login, sharing and collaboration.
- Saving the "Rate this place" choice (it needs a user for `place_rankings`).
- Dragging to reorder places or move them between days.
- Comments, photos from users, and a trip budget.
- Opening hours and menus on the card.

## 7. Build order

Each step gets its own short plan before any code.

1. **Photos on cards.** Self-contained and shows value right away.
2. **Number badges.** A small change that the map needs.
3. **Map pins.** Needs the numbers and the day colors.
4. **Search and add.** Last, because it needs write access. The cards, numbers and pins then update when a place is added.

## 8. Open questions

- **[Open]** Four day colors repeat after day 4, so a trip longer than four days reuses colors. Decide whether that is enough or the palette needs more colors.
- **[Open]** What tapping a pin should do on a small screen, where the drawer takes most of the width.
- **[Open]** Whether adding a place stays open to everyone once login exists, or becomes owner and collaborators only.
- **[Open]** Whether search should favor results near the trip's existing places.
