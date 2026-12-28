# Foove Phase 2: Entry and Home Navigation

## What changed

This implementation connects the taste preference screen, Home, and Dish Details using the sample data already in the project. The existing visual layouts remain in place, and the floating AI Assistant button still opens `/ai-assistant`.

### 1. Taste preferences now open Home

In `apps/web/app/page.tsx`, Continue now builds a query string and navigates to `/home`. A selection such as Vegetarian, Italian, and Mild is represented in the URL as:

`/home?foodType=Vegetarian&cuisines=Italian&spiceLevel=Mild`

`URLSearchParams` encodes the selected values safely. If no preferences were selected, Continue opens `/home` without a query string. The chosen values are passed through the URL for this prototype; they are not saved to an account or database.

### 2. Sample dishes have preference labels

In `apps/web/features/swipe/data/Dishes.ts`, each local dish now has three classification fields:

- `foodType`: Vegetarian or Non-Vegetarian for the current samples.
- `cuisines`: one or more labels that use the exact names on the preference screen.
- `spiceLevel`: Mild, Medium, or Spicy.

These are hand assigned sample values to demonstrate preference filtering. For example, Chicken Biryani is tagged Non-Vegetarian, North-Indian, and Spicy; Pizza is tagged Vegetarian, Italian, and Medium. These labels are prototype metadata, not claims from a live restaurant menu.

### 3. Home uses preferences and supports direct visits

In `apps/web/app/home/page.tsx`, Home reads its async `searchParams` promise using React's `use` hook, following the installed Next.js 16 page guidance. It filters dishes by every selected food type and spice level, and by any selected cuisine. With no preferences, it displays the first featured sample dish as before.

If the selected combination has no match in the four sample records, Home displays a short message and shows the featured sample as a fallback. The search icon now opens `/search`. Clicking the dish card opens `/dish-details?id=<dish id>`. The floating AI button continues to open `/ai-assistant`.

### 4. Dish card can be opened with mouse or keyboard

In `apps/web/features/swipe/components/DishCard.tsx`, the card is now keyboard focusable and responds to Enter or Space as well as a click. The heart button remains an independent control and does not trigger the card navigation. Its save behavior is still only visual.

### 5. Dish Details displays the selected sample

In `apps/web/app/dish-details/page.tsx`, the page awaits the `id` search parameter and looks up the corresponding dish in the shared sample list. It displays that dish's name, match score, rating, price, cuisine, delivery time, restaurant, and description. Missing or unknown IDs fall back to the first dish so direct visits remain usable.

## How to try it

1. Open `/` and select a food type, one or more cuisines, and a spice level.
2. Press Continue. Home opens with those values visible in its URL and filters the sample dishes.
3. Use the search icon to open `/search`, or select the dish card to open its details.
4. Change the `id` in the Dish Details URL to `1`, `2`, `3`, or `4` to view each sample. An absent or invalid ID shows the first sample.
5. Open `/home` directly to see the default featured dish.

## Scope and remaining work

This connects the preference, discovery, and navigation flows with local sample data. Home now supports pointer and touch swipes through the preference-matched sample deck, wrapping to its first card at the end. Preferences are carried in the URL only. The app still has no backend persistence, live restaurant data, functional save control, or live AI matching.

## Verification

The installed Next.js page documentation was reviewed before using async `searchParams`. ESLint identified unescaped text in the preference and AI screens during implementation; those text entities have been escaped. The changed routes passed the targeted ESLint run after the navigation updates.
