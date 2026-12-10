# Product Explorer — Goal Progress and Remaining Work

Reviewed: 2026-12-10  
Goal source: [New.md](New.md)

## Progress estimate

**About 3 of 7 goal areas are substantially implemented (roughly 40%).** This is a code review estimate, not a test score. The native search/category/sort controls, catalogue query/render flow, and basic page-number navigation exist. Pagination is not yet connected to the URL and has no result/page summary. The Week 4 URL, debounce, history, and cancellation behaviors are still outstanding.

## Goal checklist

| Goal area | Status | Current implementation |
|---|---|---|
| Native controls and accessibility | Mostly done | `index.html` has labelled search, category, and sort controls; category options are populated from loaded products. `form.css` styles `:focus`. Sort choices are only `name`, `price`, and `rating`; explicit ascending/descending values and `:focus-visible` styling are absent. |
| Search, category, and sort query flow | Done (basic) | `main.js` applies search, category filtering, then sorting. `productQueries.js` returns new arrays and supports name ascending, price ascending, and rating descending. |
| Debounce utility | Not done | `src/utils/debounce.js` contains planning comments only. Search rerenders on each form `input` event. |
| URL state module | Not done | `src/state/urlState.js` contains planning comments only; no URL parameters are parsed or written. |
| Initial URL hydration and history | Not done | Startup does not read query parameters; there are no `pushState`, `replaceState`, or `popstate` handlers. |
| Pagination | Partial | `main.js` slices results into pages of 10 and clamps the current page. `renderPages.js` draws numbered buttons and previous/next arrows. Page state is in memory only; there is no result/page summary, and page navigation does not update browser history. |
| Request cancellation | Not done | `fetchProducts()` does not accept a signal. `main.js` has no `AbortController` or special handling for `AbortError`; retry starts another load without cancelling an earlier one. |
| Loading, failure, and empty states | Done (basic) | `requestState.js` provides loading, error with Retry, and empty-state painters. The initial fetch displays loading/error; empty filtered results are handled by the product-list renderer. |
| Automated verification | Not done | `src/tests/productQueries.test.js` is a placeholder that logs a message. The package test script points to it, but it does not assert behavior. No tests or manual end-to-end verification are recorded. |

## Already working

- Products load from `src/data/fallback-products.json` through `src/api/productsApi.js`.
- Search is case-insensitive against product names; category filtering and sorting are applied in sequence.
- Query helpers copy arrays before returning/sorting, so sorting does not reorder the catalogue array.
- Categories are derived from loaded products and inserted into the native select.
- The catalogue is paginated in memory (10 products per page), with numbered navigation and previous/next buttons.
- Loading and error states are shown, with a retry action; empty results have a separate display path.
- Search, category, and sort controls have associated labels, and form controls have visible `:focus` styling.

## Remaining work, in implementation order

1. **Settle sort values and UI.** Choose the supported URL/UI sort keys (for example `name-asc`, `price-asc`, `price-desc`, `rating-desc`), update `productQueries.js` and the sort `<select>` to agree, and decide how blank/invalid sort values behave. Add visible `:focus-visible` styles. This establishes stable values for URLs and tests.
2. **Complete pagination presentation and behavior.** Add a result count and current-page/page-count summary. Keep previous/next and numbered buttons disabled or bounded correctly when there are no results or the current page is at an edge. The existing in-memory page slicing can be retained.
3. **Implement URL state helpers.** In `src/state/urlState.js`, parse and write `q`, `category`, `sort`, and `page` using `URLSearchParams`. Normalize missing/invalid page values to page 1 and use `replaceState`/`pushState` without reloading.
4. **Refactor `main.js` to one URL-backed state.** Keep query, category, sort, and page together. Hydrate the controls from the URL before the first results render, after products/categories are available. Define a consistent fallback for an unavailable category or sort key.
5. **Connect user actions to URL/history.** Debounced search should update the URL with `replaceState`; category, sort, and pagination should use `pushState`. Reset page to 1 when query, category, or sort changes. On `popstate`, restore controls and rerender without adding a new history entry.
6. **Implement and connect debounce.** Export `debounce(fn, delay)` from `src/utils/debounce.js`; use it for search input while keeping category, sort, and page actions immediate. Coordinate this with URL updates so only committed search changes replace the URL.
7. **Add request cancellation.** Make `fetchProducts(options)` pass `options.signal` to `fetch`. Abort any previous in-flight load before starting a retry/new load, and ignore `AbortError` while preserving the error UI for real failures. Since filtering is currently in-memory after a single catalogue fetch, do not refetch on each control change.
8. **Verify the completed flow.** Add meaningful tests for query helpers, sort directions, debounce, URL parsing/writing, and pagination boundaries. Manually check direct URLs, initial control hydration, search/filter/sort/page interactions, Back/Forward restoration, empty results, keyboard focus, and retry/cancellation behavior.

## Completion criteria

The goal is complete when supported sort values are consistent, controls hydrate from URL parameters, search is debounced and uses `replaceState`, category/sort/page changes use `pushState`, Back/Forward restore the view, pagination and its summary work, superseded fetches abort without showing a false error, and the relevant automated and manual checks pass.



---------
# Product Explorer — Remaining Work

- [ ] **1. Lock in sort options and keyboard focus**
  - Pick exact names for sort choices (e.g., `name-asc`, `price-asc`, `price-desc`, `rating-desc`) so the HTML dropdown, JavaScript, and URL all match.
  - Decide on a default fallback if a sort value is blank or invalid.
  - Add `:focus-visible` styles in CSS so keyboard navigation is clearly visible.

- [ ] **2. Finish the pagination UI**
  - Add a summary text showing total results and current page (e.g., *"Page 1 of 5 (48 results)"*).
  - Ensure Previous, Next, and numbered buttons are disabled or bounded properly on the first page, last page, or when there are 0 results.

- [ ] **3. Build the URL helper (`src/state/urlState.js`)**
  - Write functions to read and write `q` (search), `category`, `sort`, and `page` in the address bar using `URLSearchParams`.
  - Default missing or invalid page values to page `1`.
  - Update the URL using `replaceState`/`pushState` without reloading the page.

- [ ] **4. Load app state from the URL (`main.js`)**
  - Keep search, category, sort, and page together in one single state object.
  - Read the URL on startup (after products and categories load) to pre-fill controls and page state before rendering.
  - Fall back safely to defaults if the URL contains an unavailable category or sort key.

- [ ] **5. Hook up browser history (Back/Forward buttons)**
  - Use `pushState` when changing category, sort, or page so the Back button can undo them.
  - Reset the page to `1` whenever search, category, or sort changes.
  - Listen for `popstate` to restore controls and rerender without adding a duplicate history entry.

- [ ] **6. Add a typing delay for search (`src/utils/debounce.js`)**
  - Export `debounce(fn, delay)` and apply it to search input so the app waits briefly after typing stops before filtering and updating the URL.
  - Use `replaceState` for committed search updates so browser history isn't flooded with every keystroke.
  - Keep category, sort, and pagination actions immediate.

- [ ] **7. Cancel outdated fetch requests (`productsApi.js` & `main.js`)**
  - Update `fetchProducts(options)` to pass `options.signal` to `fetch`.
  - Abort any in-flight request before starting a retry or new load.
  - Ignore `AbortError` so canceled requests don't trigger a false error message, while preserving the error UI for real failures.

- [ ] **8. Test everything**
  - Replace the placeholder in `src/tests/productQueries.test.js` with automated tests for query helpers, sort directions, debounce, URL parsing/writing, and pagination boundaries.
  - Manually verify direct URLs, initial control hydration, search/filter/sort/page interactions, Back/Forward restoration, empty results, keyboard focus, and retry/cancellation behavior.

