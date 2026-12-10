# Product Explorer — Goal Progress and Remaining Work

Reviewed: 2026-12-03  
Goal source: [New.md](New.md)

## Progress estimate

**About 2 of the 7 implementation areas are substantially in place (roughly 25–30%).** This is a practical estimate, not a test score. The basic catalogue controls and UI behavior exist, but the goal's key Week 4 features—debounced search, URL synchronization/history, pagination, and cancellable requests—are still missing.

## Goal checklist

| Goal area | Status | What the project currently has / needs |
|---|---|---|
| Native controls and accessibility | Partial | `index.html` has labelled search, category, and sort controls. Categories are dynamically created in `main.js`. There are no Previous/Next controls. Styles provide `:focus`, but explicit `:focus-visible` styling is absent. Sort options currently cover name, price, and rating, not explicit ascending/descending values. |
| Debounce utility | Not done | `src/utils/debounce.js` contains comments only. Search updates on every form input. Implement and connect `debounce` to search input. |
| URL state module | Not done | `src/state/urlState.js` contains a comment only. Implement read/write helpers for `q`, `category`, `sort`, and `page` with `URLSearchParams` and History API. |
| Initial URL hydration | Not done | Startup fetches products, populates categories, and renders defaults. It does not parse the URL or sync controls from it. |
| User changes and browser history | Not done | No URL updates use `replaceState`/`pushState`; no `popstate` listener restores UI and results. |
| Pagination | Not done | No page state or Previous/Next controls; all matching products render at once. |
| Request cancellation | Not done | `fetchProducts()` takes no options/signal and `main.js` has no `AbortController` or abort-error handling. Retry re-runs initialization but cannot cancel a prior request. |

## Already working

- Search by product name, category filtering, and sorting are connected in `main.js` through the pure query helpers.
- Search/category/sort controls are labelled, and categories are populated from loaded product data.
- Product data is loaded from `src/data/fallback-products.json`.
- Cards are built with DOM methods and `textContent`; an empty result has its own message.
- Loading and request-error states are displayed, including a Retry button.
- `form.css` includes visible focus styling using `:focus`.

## Work left

1. **Complete the controls.** Add labelled Previous and Next buttons and a result/page summary in `index.html`. Add explicit `:focus-visible` rules. Decide and document the supported sort values (for example, `name-asc`, `price-asc`, `price-desc`, `rating-desc`) and make the sort helper/UI agree.
2. **Implement and use debounce.** Export `debounce(fn, delay)` from `src/utils/debounce.js`. Listen to the search input's `input` event through the debounced handler. Category, sort, and page changes should remain immediate.
3. **Implement URL state helpers.** In `src/state/urlState.js`, read `q`, `category`, `sort`, and `page`; write them with `URLSearchParams` and `history.replaceState` or `history.pushState`, without reloading the page. Normalize missing or invalid values (especially page) to safe defaults.
4. **Add one application state model.** Keep the active query, category, sort, and page together in `main.js`. On startup read URL state, set the controls, then fetch/populate categories and render the matching products. If a URL category is not available, fall back to `all` (or document another consistent rule).
5. **Apply the required history behavior.** For debounced search updates, write the URL using `replaceState`. For category, sort, and page changes, use `pushState`; reset page to 1 when search/category/sort changes. On `popstate`, parse the URL again, restore controls, and render the corresponding view without adding another history entry.
6. **Add pagination to the render flow.** Filter and sort the full catalogue first, calculate the result count and page count, clamp the current page, then render only that page's slice. Disable Previous/Next at the boundaries and update the summary. Page navigation should write the new page to the URL.
7. **Wire request cancellation.** Let `fetchProducts(options)` accept a `signal` and pass it to `fetch`. Before a new catalogue load/retry, abort the previous controller and create a new one. Ignore `AbortError`; show the error UI only for real failures. Since the current app fetches the local catalogue once and does filtering in memory, cancellation will mainly apply when a load/retry is superseded; do not fetch again for every filter unless the data source changes to a per-query API.
8. **Verify the goal end to end.** Exercise direct URLs with query parameters, search typing, filter/sort/page changes, Back/Forward, rapid reload/retry cancellation, empty results, and keyboard focus. Add tests for URL parsing/writing, debounce behavior, pagination boundaries, and sorting directions; the current `src/tests/productQueries.test.js` is only a placeholder.

## Suggested implementation order

1. Finalize sort keys and add pagination controls/summary and `:focus-visible` styles.
2. Add `debounce` and connect it to the search input.
3. Implement URL parse/write helpers and safe defaults.
4. Refactor `main.js` around a single URL-backed state and startup hydration.
5. Add history handling and `popstate` restoration.
6. Add pagination calculations, button state, and page URL updates.
7. Pass AbortController signals through `productsApi` and handle aborts separately from failures.
8. Run the manual checks and automated tests above; fix any mismatches before calling the goal complete.

## Completion criteria

The goal is complete when controls reflect the URL on first load; search is debounced; search uses `replaceState`; category, sort, and page use `pushState`; Back/Forward restore the controls and matching results; pagination works and appears in the URL; superseded fetches are aborted without showing a false error; and the focus styles and behavior are keyboard accessible.
