# Release recommendation

## Decision: Hold

For `GET /products/search?q=hammer`, the API returns HTTP 200 but leaves out Sledgehammer. The product owner says search should match any part of a product name, and the test plan says to hold release if a required partial match is missing. ([TS-01 API test](../tests/partial-name-search.spec.ts); [Defect report](defects.md); [Release criteria](test-plan.md#release-criteria))

TS-02 passed. The UI returned products matching the search, Hammer category and 17–100 price range. ([TS-02 UI test](../tests/combined-filters.spec.ts))

## Checks needed before release

1. Fix the API search so `q=hammer` returns Sledgehammer. Rerun TS-01. Remove `test.fail()` only after the test passes normally. ([TS-01 API test](../tests/partial-name-search.spec.ts); [Defect report](defects.md))
2. Run TS-03 in the UI. Check that results settle in about two seconds under normal conditions and that the final result count matches the product cards. Record the result and evidence in the test plan. TS-03 is a high-priority check. ([TS-03 scenario](test-plan.md#scenarios); [Release criteria](test-plan.md#release-criteria))
3. Rerun the full test suite. Before approving release, review the other untested checks in the plan and get the release decision-maker's agreement on any remaining gaps. ([Release criteria](test-plan.md#release-criteria))