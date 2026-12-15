import { Journey } from "../../support/journeyRunner";

export const regularCompressedFullYear: Journey = {
  "id": "full-year-40-hours-per-week",
  "description": "Full year, 40 hours per week",
  "source": "https://www.gov.uk/calculate-your-holiday-entitlement",
  "steps": [
    { "page": "irregularHours", "choose": "No" },
    { "page": "regularHours", "choose": "compressed hours" },
    { "page": "compressedHours", "choose": "for a full leave year" },
    { "page": "fullYear", "enter": "40" },
    { "page": "numberOfDaysWorkedPerWeek", "enter": "5" }
  ],
  "expect": { "summaryContains": "224 hours and 0 minutes" }
};