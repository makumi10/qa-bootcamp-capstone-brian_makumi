# Toolshop search and filters test plan

## Scope

This plan covers product search and the combination of search with a category filter.

- Search for “hammer” and check that the final result count matches the product cards after loading finishes.
- Check that search returns matching product names, including a name where “hammer” appears within a longer word, such as “Sledgehammer.”
- Compare the final UI search results with the API results for the same search term.
- Search for “hammer” and select the Hammer category. Check that every final result matches both filters.
- Check a search term with no matching products and confirm that no unrelated product cards are shown.

## Exclusions

- Further price-range and exact price-boundary checks are excluded from this pass. In the manual UI check, setting the minimum to 17 and maximum to 100 showed hammers within the selected range. Exact boundary behavior remains untested and lower priority.
- Further sorting checks are excluded. Price Low–High displayed products in ascending price order in the manual check. Other sort options are lower priority.
- Search behavior on mobile screen sizes and performance under load are not included in this pass.

## Assumptions

These expected behaviors are assumptions until the product owner answers the questions raised during exploration.

- **A1 - Loading:** During loading, old cards or a previous count may briefly remain visible. Once loading finishes, the count and product cards should represent the same completed search.
- **A2 - Partial names:** Search matches part of a product name. Searching for “hammer” should include “Sledgehammer.”
- **A3 - UI/API agreement:** The UI and API should return the same matching product names for the same search term.
- **A4 - Combined filters:** Search and category filters apply together. Each result should match the search term and belong to the selected category.
- **A5 - No matches:** A term with no matching products should leave no product cards in the results. The exact empty-state wording is not specified.
- **A6 - Price boundaries:** The minimum and maximum values are inclusive. This is recorded for follow-up but is not tested in this pass.

## Risks

Ranked from highest to lower priority. Likelihood and impact use the Low, Medium and High ratings from the exercise.

| Rank | Risk | Likelihood | Impact | Why it matters | Test idea |
| --- | --- | --- | --- | --- | --- |
| 1 | Search results temporarily show an old count or unrelated product cards after a shopper submits a search. | Medium | High | A shopper may think the search failed or choose the wrong product if the mismatch persists. | Search for “hammer”; check the loading transition and the final count and cards. |
| 2 | Search and category filters do not work together. | Medium | High | Shoppers may see products outside the category they selected or miss relevant products. | Search for “hammer,” select Hammer, then check every result against both conditions. |
| 3 | The UI and API return different products for the same search. | Medium | Medium | Inconsistent results can affect the website and any service relying on the API. | Compare final UI product names with the API response for “hammer.” |
| 4 | A price-range boundary includes or excludes a product incorrectly. | Low | Medium | A shopper may see a product outside the selected budget or miss one at the limit. | Check products at the minimum and maximum values. Excluded from this pass. |
| 5 | A sort option displays products in the wrong order. | Low | Medium | Shoppers may have difficulty comparing products by price. | Check other sort options and order. Excluded from this pass. |

## Scenarios

The source column identifies why the expected result is used. No expected result below is based only on what the app happens to do today. Automation is planned with Playwright in the capstone project; the combined UI/API comparison may use the API request capability available in the test setup.

| ID | Scenario | Steps | Expected result | Source of expected result | Type | Automate? |
| --- | --- | --- | --- | --- | --- | --- |
| TS-01 | Search results settle to a consistent count and product list. | Open the website. Search for “hammer.” Observe the loading state and wait for the results to finish updating. Compare the final count with the displayed product cards. | After loading finishes, the count matches the number of displayed matching products, and unrelated cards are no longer shown. | Assumption A1 | UI | Yes - Playwright |
| TS-02 | Search by a partial product name. | Before the run, confirm that “Sledgehammer” or another product name containing “hammer” is in the live catalogue. Search for “hammer” and check for that product. | If the product is present in the catalogue, it appears in the matching results even when “hammer” is part of a longer name. If no suitable product is present, record the scenario as blocked rather than failed. | Assumption A2 | UI | Yes - Playwright |
| TS-03 | Search for a term with no matching products. | Choose a distinctive search term. Check the API response for that term and use it only if the API returns no products. Search for the same term in the UI and wait for results to finish updating. | No product cards are shown. The exact empty-state message is not checked until the product owner confirms its wording. | Assumption A5 | UI and API | Yes - Playwright UI check plus API precondition |
| TS-04 | UI and API search results agree. | Search for “hammer” in the UI without sorting or selecting a category and record the final product names. Send `GET https://api.practicesoftwaretesting.com/products/search?q=hammer` and compare its product names with the UI results. | The UI and API return the same matching product names. The API documentation identifies the search endpoint and its name-search parameter; equality between UI and API is an assumption. | API documentation for the search endpoint and parameter; Assumption A3 for matching results | UI and API | Yes - Playwright UI check plus API request |
| TS-05 | Search and category filters narrow results together. | Search for “hammer.” Select the Hammer category. Wait for results to finish updating and inspect each product. | Every displayed result matches “hammer” and belongs to the Hammer category. | Assumption A4 | UI | Yes - Playwright |

Price-boundary and other-sort scenarios are not included because those checks are excluded from this pass. Their outcomes should not be considered covered by this plan.

## Test data and environment

Use the Toolshop website at [practicesoftwaretesting.com](https://practicesoftwaretesting.com/) and its API at [api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com/api/documentation). The API documentation is the reference for the search endpoint and supported parameters.

Use `hammer` for positive search and Hammer as the category. Before a partial-name test, confirm that “Sledgehammer” or another product with “hammer” inside its name is currently in the catalogue. For the no-results test, choose a search term only after confirming that the API returns no products for it. The UI and API use a live catalogue, so product data can change. Record the returned names during each run rather than relying on a fixed total from an earlier observation.

Run the UI checks against the live website in a desktop browser. Record the browser name and version, operating system, and Playwright version used for each run; those exact environment details have not been provided in the exploration notes. Run the API checks against the documented public API. The public website and API depend on network availability and may change independently of the tests.

## Release criteria

- **Ship:** All in-scope scenarios pass, no high-impact search or combined-filter defect remains open, and the product owner has confirmed or accepted the assumptions that define expected behavior.
- **Ship with known risks:** All in-scope scenarios pass, but the price-boundary and other-sort checks remain untested. Recommend this only when those omissions are recorded and accepted by the product owner or release decision-maker.
- **Hold:** Any in-scope scenario shows persistent unrelated cards or an incorrect result count after loading, incorrect products after combining search and category, or an unexplained UI/API difference where the product owner expects the results to match. Also hold if a high-impact behavior remains unclear and no release decision-maker accepts the risk.