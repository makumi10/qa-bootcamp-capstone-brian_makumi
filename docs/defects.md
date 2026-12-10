# Defects

## Defect: API search omits Sledgehammer for a partial-name query

- **Where:** `GET https://api.practicesoftwaretesting.com/products/search?q=hammer`
- **Environment:** Playwright API request fixture; 10 December 2026. No browser is involved in this API check.
- **Steps to repeat:**
  1. Send `GET /products/search` with the query parameter `q=hammer`.
  2. Check the returned product names.
- **Expected:** Sledgehammer is included because “hammer” appears within its name. Source: the product owner's answer that search matches anywhere in a product name.
- **Actual:** The API returned HTTP 200 with Claw Hammer with Shock Reduction Grip, Hammer, Claw Hammer, Thor Hammer, Claw Hammer with Fiberglass Handle, and Court Hammer. Sledgehammer was missing. The Playwright check `expect(productNames).toContain('Sledgehammer')` failed.
- **Evidence:** Playwright output for `tests/partial-name-search.spec.ts`; the failure shows the expected Sledgehammer value and the six returned names. The test is marked with `test.fail()` and its comment identifies this known defect.
- **Severity:** Medium. A shopper or API client searching by part of a product name may not find a matching product.