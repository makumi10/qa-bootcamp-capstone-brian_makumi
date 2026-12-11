# QA Bootcamp Capstone

This repository contains my capstone tests for product search and filters on the Toolshop website. The tests use TypeScript and Playwright to check the website UI and the Toolshop API.

## What the tests cover

- `TS-01`: calls the product search API with `q=hammer` and checks that Sledgehammer is returned as a partial-name match.
- `TS-02`: checks that search, the Hammer category and a price range work together in the UI.

The API currently returns HTTP 200 for the `hammer` search but leaves out Sledgehammer. TS-01 is marked with Playwright's `test.fail()` while this defect remains. See [`docs/defects.md`](docs/defects.md) for the report.

## What the automated suite does not cover

The automated suite does not check case or outer-space variations, empty or no-result searches, special characters, exact price boundaries, sorting across pages, or result timing and count. It also does not cover long search terms, mobile, accessibility, or load and stress testing. Some search, filter and sort behavior was explored manually, but those checks are not automated.

## Prerequisites

Install these before setup:

- [Node.js](https://nodejs.org/) (current LTS version)
- [Git](https://git-scm.com/)
- [VS Code](https://code.visualstudio.com/) or another code editor

## Setup

Run these commands in a terminal:

1. Clone the repository and enter its folder:
   ```bash
   git clone https://github.com/makumi10/qa-bootcamp-capstone-brian_makumi.git
   cd qa-bootcamp-capstone-brian_makumi
   ```
2. Install the project dependencies:
   ```bash
   npm ci
   ```
3. Install the Chromium browser used by the Playwright tests:
   ```bash
   npx playwright install chromium
   ```

On Linux, if Playwright reports missing system libraries, install the browser and its system dependencies with:

```bash
npx playwright install --with-deps chromium
```

## Run the tests

Run the full Playwright test suite:

```bash
npx playwright test
```

Run a single test file:

```bash
npx playwright test tests/combined-filters.spec.ts
npx playwright test tests/partial-name-search.spec.ts
```

TS-01 is an expected failure until the API search defect is fixed. If TS-01 starts passing, remove its `test.fail()` annotation and run the suite again.

## Continuous integration

GitHub Actions runs the Playwright tests when code is pushed to `main` or a pull request targets `main`. The workflow uploads the HTML test report as an artifact and keeps it for seven days. Open the repository's **Actions** tab to view a run and download its report.

## Project folders

| Path | Purpose |
| --- | --- |
| `tests/` | Playwright API and UI tests |
| `pages/` | Page object used by the UI test |
| `docs/` | Test plan, defect report, AI log and release recommendation |
| `.github/workflows/` | GitHub Actions workflow |