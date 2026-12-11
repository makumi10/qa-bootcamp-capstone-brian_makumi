# Toolshop search, filters and sorting test plan

## Scope

This plan covers product search, category and price filters, sorting, and the result states described by the product owner.

- Search is case-insensitive, matches anywhere in a product name, and ignores spaces at the start or end.
- An empty search shows the full catalogue. A search with no results shows a clear message, not a blank page.
- Special characters are treated as plain text and must not break the page.
- Search, category and price filters apply together. The minimum and maximum price values are included.
- Sorting applies to all results, not only the visible page.
- Under normal conditions, search results should appear in about two seconds.
- Check that the UI and API handle partial-name searches consistently. The product owner confirmed partial-name matching, but did not explicitly confirm that both channels must return identical result sets.

## Exclusions

- Mobile and accessibility checks are not included because the product owner has not decided whether they are in scope for this release.
- No exact maximum search length is tested because the product owner has not set one.
- Load and stress testing are excluded. The two-second target applies under normal conditions.

## Assumptions

These points remain undecided or were not fully settled by the product owner's answers.

- **A1 - Equal prices:** No tie-break order is specified for products with the same price. Any relative order for equal-priced items is acceptable; only the ascending or descending price order will be checked.
- **A2 - UI/API result parity:** The UI and API are expected to return the same product set for the same search, but the product owner did not explicitly confirm exact parity. Keep the comparison as an assumption until clarified.
- **A3 - Final results after loading:** Results should settle to a count and product list that agree within about two seconds under normal conditions. The product owner gave the time target but did not specifically describe how the count and cards behave during loading.
- **A4 - Search length:** No maximum search length has been decided. For this pass, do not assert a specific character limit. A long search input should be handled as text without breaking the page; confirm the intended limit with the product owner.
- **A5 - Mobile and accessibility:** These are outside this release's agreed test scope until the product owner decides otherwise.

## Risks

Ranked from highest to lower priority. Likelihood and impact use the Low, Medium and High ratings from the exercise.

| Rank | Risk | Likelihood | Impact | Why it matters | Test idea |
| --- | --- | --- | --- | --- | --- |
| 1 | A partial-name match is missing from search results. | Medium | High | The API test returned results without Sledgehammer, while the product owner says search matches anywhere in a name. | Search for “hammer” and check that Sledgehammer is returned when it is in the catalogue. |
| 2 | Search, category and price filters do not apply together. | Medium | High | Shoppers may see products that do not meet all the conditions they selected. | Search for “hammer,” select Hammer and set a price range; check each result against all three conditions. |
| 3 | The result count, cards or response time are wrong after a search. | Medium | High | The manual UI check showed a temporary count and card mismatch, and slow results make it harder to find products. | Search for “hammer”; check the final count and cards and whether results appear in about two seconds under normal conditions. |
| 4 | Special characters are interpreted as something other than plain text or break the page. | Low | High | A search input should not stop the page from working. | Search using text that includes special characters and check that the page remains usable. |
| 5 | Empty searches or searches with no matches show the wrong result state. | Medium | Medium | Shoppers may see an empty or confusing page instead of the catalogue or a clear no-results message. | Submit an empty search and a confirmed no-match search. |
| 6 | A product at a price-range limit is excluded. | Low | Medium | Shoppers may miss an item that is exactly at their chosen minimum or maximum. | Check a product priced exactly at each limit. |
| 7 | Sorting only orders the visible page rather than all results. | Medium | Medium | Products on later pages may appear out of order. | Sort a result set spanning more than one page and check the order across the page boundary. |
| 8 | The UI and API return different product sets for the same search. | Medium | Medium | Inconsistent results can make the website and API behave differently for the same query. | Compare UI and API result names; this remains an assumption pending confirmation. |

## Scenarios

The product owner's answers are the source for confirmed behavior. Assumption references identify behavior that still needs confirmation. The automation order is risk-based: TS-01 first, then TS-02.

| ID | Scenario | Steps | Expected result | Source of expected result | Type | Automate? |
| --- | --- | --- | --- | --- | --- | --- |
| TS-01 | API search returns a partial-name match. | Confirm Sledgehammer is in the live catalogue. Send `GET /products/search?q=hammer` to the API and inspect the returned product names. | Sledgehammer is included because “hammer” appears within its name. | Product owner's answer that search matches anywhere in a name; API documentation for the name-search endpoint | API | Yes - first |
| TS-02 | Search, category and price filters apply together. | Search for “hammer,” select Hammer, and set the price range to 17 through 100. Confirm the live catalogue has at least one product matching all three conditions. | Every result matches the search, belongs to Hammer, and has a price from 17 through 100, inclusive. | Product owner's answers on combining all three filters and including both price limits | UI | Yes - second |
| TS-03 | Search results settle within the stated time and the count matches the cards. | Search for “hammer.” Measure from submitting the search until results finish updating. Compare the final result count with the displayed cards. | Results appear in about two seconds under normal conditions. The final count and cards agree. | Product owner's answer on timing; Assumption A3 for final count and card consistency | UI | No - keep manual because the loading transition may be timing-sensitive |
| TS-04 | Search is case-insensitive and ignores outer spaces. | Search for `hammer`, `HAMMER`, and `  hammer  ` without other filters. Compare the final result sets. | All three searches return the same products. | Product owner's answers on case sensitivity and spaces | UI and API | No - the first automation pass focused on TS-01 and TS-02. |
| TS-05 | An empty search shows the full catalogue. | Enter a search, submit it, then clear the field and submit an empty search. | The full catalogue is shown. | Product owner's answer on empty search | UI | No - the first automation pass focused on TS-01 and TS-02. |
| TS-06 | A search with no matches shows a clear message. | Choose a term confirmed to return no products in the live catalogue. Search for it in the website. | A clear no-results message is shown; the page is not blank. | Product owner's answer on no-results behavior | UI | No - I had not confirmed a no-match search term for a repeatable check. |
| TS-07 | Special characters are treated as plain text and do not break the page. | Search for text that includes special characters. Check that the page remains usable after submitting it. | The characters are handled as plain text and the page continues to work. | Product owner's answer on special characters | UI | No - the first automation pass focused on TS-01 and TS-02. |
| TS-08 | Products at both price limits are included. | Select products currently in the catalogue. Set the minimum to one product's exact price and the maximum to another product's exact price, keeping the other limit beyond that price. Check each boundary product. | A product exactly at the minimum and a product exactly at the maximum are included. | Product owner's answer that both price-range ends are included | UI | No - exact-price products at both limits were not checked in this pass. |
| TS-09 | Sorting applies across all results. | Use a result set that spans more than one page. Select Price Low-High and compare prices across the page boundary. | Prices remain in ascending order across all results, not only within each visible page. Equal-priced products may appear in either order. | Product owner's answer on sorting all results; Assumption A1 for equal prices | UI | No - sorting across a page boundary was not checked in this pass. |
| TS-10 | UI and API return the same result set for the same search. | Search for “hammer” in the website and call `GET /products/search?q=hammer` in the API. Compare the returned names. | The product sets match. | Assumption A2; the product owner confirmed partial matching but did not explicitly confirm exact UI/API parity | UI and API | No - exact UI/API result parity remains an assumption pending confirmation. |
| TS-11 | Search length does not break the page. | Enter a long search term. Check whether the page remains usable and records the search as text. Do not assert a specific maximum length. | The page remains usable. The exact maximum length remains undecided. | Assumption A4 | UI | No - the product owner has not set a maximum search length. |

### Execution status

| ID | Status and result |
| --- | --- |
| TS-01 | Automated. Expected failure: the API returned HTTP 200 but omitted Sledgehammer. The failure is marked with `test.fail()` and recorded in [the defect report](defects.md). |
| TS-02 | Automated. Passed: the UI test for combined search, Hammer category and 17-100 price range passed. |
| TS-03 | Manual, partial. During UI exploration, the result count and visible cards initially disagreed. After loading, six hammer products appeared. The response time and final count-to-card match were not recorded, so this scenario is not marked as passed. |
| TS-04 | Not run in this pass. Separate uppercase and outer-space searches were not recorded. |
| TS-05 | Not run in this pass. An empty search was not recorded. |
| TS-06 | Not run in this pass. A confirmed no-match search was not recorded. |
| TS-07 | Not run in this pass. A search with special characters was not recorded. |
| TS-08 | Manual, partial. The price filter was explored with a minimum of 17 and maximum of 100, but products exactly at both price limits were not checked. |
| TS-09 | Manual, partial. Price Low-High was selected and the displayed hammer products appeared in ascending order, from Thor Hammer at $11.14 to Claw Hammer with Fiberglass Handle at $20.14. Ordering across a page boundary was not checked. |
| TS-10 | Manual comparison attempted, but no parity conclusion. The UI search-only view showed six products; the view after selecting the Hammer category showed seven. Those are different filter settings, so they do not establish whether the UI and API return the same set for the same search. Assumption A2 remains open. |
| TS-11 | Not run in this pass. The product owner has not set a maximum search length, and a long-input check was not recorded. |

## Test data and environment

Use the Toolshop website at [practicesoftwaretesting.com](https://practicesoftwaretesting.com/) and the documented API at [api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com/api/documentation). The documented search endpoint is `GET /products/search` with the `q` parameter for product-name search.

Use `hammer` and its uppercase and space-padded forms for search behavior. Use Sledgehammer as the partial-name example only after confirming it is in the live catalogue. For the combined-filter scenario, use Hammer and a price range of 17 to 100, and confirm that at least one matching product is currently available. Choose and confirm a no-match term before that scenario is run. For the boundary scenario, use products at their current exact prices rather than relying on fixed prices from an earlier run.

Run the UI checks in a desktop browser and the API checks against the public API. Record the browser name and version, operating system, and Playwright version used. Product data is live and may change between runs.

## Release criteria

- **Ship:** All selected scenarios pass. Search returns the expected partial matches, the three filters work together, price limits include products at the endpoints, sorting covers all results, special characters do not break the page, no-results has a clear message, and searches meet the about-two-second target under normal conditions. The product owner or release decision-maker accepts the remaining assumptions.
- **Ship with known risks:** All high-priority scenarios pass, but an unselected scenario remains untested or an assumption such as exact UI/API parity, the maximum search length, or equal-price order remains unresolved. Record the risk and obtain acceptance from the release decision-maker.
- **Hold:** A required partial match is missing, combined filters return products that do not meet all conditions, a price endpoint excludes an exact-boundary product, the page breaks on special characters, no-results produces a blank page, sorting is wrong across pages, or search misses the stated timing target under normal conditions. Hold also if a high-impact result mismatch remains unexplained.