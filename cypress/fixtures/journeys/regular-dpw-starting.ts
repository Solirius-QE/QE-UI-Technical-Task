import { Journey } from "../../support/journeyRunner";

export const regularDpwStarting: Journey = {
  "id": "regular-dwp-starting",
  "description": "Regular hours, days worked per week, starting part way through a leave year",
  "source": "https://www.gov.uk/calculate-your-holiday-entitlement",
  "steps": [
    { "page": "irregularHours", "choose": "No" },
    { "page": "regularHours", "choose": "days worked per week" },
    { "page": "calculateHolidayForDurationOf", "choose": "for someone starting part way through a leave year" },
    { "page": "startingDate", "enterDate": {"day": "11", "month": "11", "year": "2026"} },
    { "page": "leaveYearStart", "enterDate": {"day": "5", "month": "1", "year": "2026"} },
    { "page": "daysWorkedPerWeek", "enter": "5" }
  ],
  "expect": { "summaryContains": "5 days holiday" }
}