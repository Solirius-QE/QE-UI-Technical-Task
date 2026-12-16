import { Journey } from "../../support/journeyRunner";

export const regularCompressedFullYear: Journey = {
  "id": "full-year-40-hours-per-week",
  "description": "Full year, 40 hours per week",
  "steps": [
    { "page": "irregularHours", "choose": "No" },
    { "page": "basisOfCalculation", "choose": "compressed hours" },
    { "page": "calculateHolidayForDurationOf", "choose": "for a full leave year" },
    { "page": "hoursWorkedPerWeek", "enter": "40" },
    { "page": "numberOfDaysWorkedPerWeek", "enter": "5" }
  ],
  "expect": { "summaryContains": "224 hours and 0 minutes" }
};