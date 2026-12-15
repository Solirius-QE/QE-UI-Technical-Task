# QE UI Technical Task

This repository contains two pieces of work for the Solirius QE UI technical task:

- **Part 1: automated UI tests** for the GOV.UK "Calculate your holiday entitlement" service (https://www.gov.uk/calculate-your-holiday-entitlement), written with Cypress and TypeScript.
- **Part 2 (bonus): accessibility review** of the local `public/index.html` page. The findings are in [`ACCESSIBILITY.md`](./ACCESSIBILITY.md).

## Prerequisites

- Node.js and npm. Check the Node version required by Cypress 16 before installing.

## Setup

```bash
npm install
```

## Running the tests

Part 1 tests run against https://www.gov.uk through the `baseUrl` in `cypress.config.js`.

```bash
npx cypress run   # headless run of all specs (npx cypress run)
npx cypress open  # interactive Cypress runner
```

To run one group of tests:

```bash
npx cypress run --spec "cypress/e2e/journeys/**"
npx cypress run --spec "cypress/e2e/regularHoursPage/**"
```

## Viewing the accessibility page (Part 2)

```bash
npm start
```

Then open http://localhost:8080/ in your browser. The findings are in [`ACCESSIBILITY.md`](./ACCESSIBILITY.md).

## Project structure

```
cypress/
├── e2e/
│   ├── homepage/                     start page
│   ├── irregularHoursQuestionPage/   "irregular hours or part of the year?" question
│   ├── irregularHoursPage/           dates for irregular hours
│   ├── regularHoursPage/             regular hours options, days per week, full-year days
│   └── journeys/                     end-to-end journeys, one test per journey
├── fixtures/
│   ├── invalidData.json              invalid dates and numbers used by validation tests
│   └── journeys/                     journey definitions (one typed .ts file per journey)
└── support/
    ├── commands.js                   custom navigation commands
    ├── commands.d.ts                 types for the custom commands
    ├── journeyRunner.ts             Journey type and runJourney() function
    └── pageObjects/                  selectors and helpers for each page
```

## Test approach

The tests are in two layers:

- **Page specs** (`e2e/` folders except `journeys/`) check one page each: its options, its validation, and its navigation.
- **Journeys** (`e2e/journeys/`) run a complete route through the calculator and check the entitlement it shows. Each journey is a data file in `fixtures/journeys/`, so a new route only needs a new fixture and one line in `journeys.cy.ts`.

Journeys are data-driven because most routes differ only in their inputs. A journey file lists the choices to make at each step, and `runJourney()` performs them.

### Adding a journey

1. Create a file in `cypress/fixtures/journeys/`, for example `regular-dpw-leaving.ts`.
2. Export a `Journey` object, with each step naming a page from `PageName` in `journeyRunner.ts`.
3. Import it into `cypress/e2e/journeys/journeys.cy.ts` and add an `it` block that calls `runJourney()`.
4. Run `npm run typecheck` to check the types.

## Coverage

| Route through the calculator | Covered by |
|---|---|
| Start page and "Start now" | `homepage/homepage.cy.ts` |
| Irregular hours question (Yes/No), validation and navigation | `irregularHoursQuestionPage/irregularHoursQuestionPage.cy.ts` |
| Irregular hours dates and validation | `irregularHoursPage/irregularHoursPage.cy.ts` |
| Irregular hours with shifts, full year | `journeys/irregular-shifts-full-year` |
| Regular hours options (five) and validation | `regularHoursPage/regularHoursPage.cy.ts` |
| Days worked per week: four options and validation | `regularHoursPage/daysWorkedPerWeekPage.cy.ts` |
| Full year, days worked per week: validation and result | `regularHoursPage/fullYearPage.cy.ts` |
| Compressed hours, full year | `journeys/regular-compressed-full-year` |
| Days per week, starting part way through a year | `journeys/regular-dpw-starting` |
| Hours per week, leaving part way through a year | `journeys/regular-hpw-leaving` |

### Not covered

- Some combinations of the holiday calculation was performed but not all of them were covered.

## Known limitations

- **Live site dependency.** The tests run against gov.uk. If the site changes its wording, layout or selectors, tests can fail even though the calculator works.
- **Fixed 2026 dates.** Several journeys use dates in 2026. These will become unrealistic as time passes, and the expected values may need updating.
- **Selectors.** Page objects rely on GOV.UK's markup. Keep them in `support/pageObjects/` so changes stay in one place.

## Accessibility findings (Part 2)

The findings are in [`ACCESSIBILITY.md`](./ACCESSIBILITY.md). They include a summary table, the WCAG criterion for each issue, and a bug report with reproduction steps.

## Tools

- Cypress 16
- TypeScript
