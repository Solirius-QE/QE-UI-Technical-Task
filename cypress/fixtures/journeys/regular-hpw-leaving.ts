import { Journey } from "../../support/journeyRunner";

export const regularHpwLeaving: Journey = {
  "id": "regular-hpw-leaving",
  "description": "Regular hours, hours worked per week, leaving part way through a leave year",
  "source": "https://www.gov.uk/calculate-your-holiday-entitlement",
  "steps": [
    { "page": "irregularHours", "choose": "No" },
    { "page": "regularHours", "choose": "hours worked per week" },
    { "page": "calculateHolidayForDurationOf", "choose": "for someone leaving part way through a leave year" },
    { "page": "employmentEndDate", "enterDate": {"day": "05", "month": "06", "year": "2026"} },
    { "page": "leaveYearStart", "enterDate": {"day": "1", "month": "1", "year": "2026"} },
    { "page": "hoursWorkedPerWeek", "enter": "40" },
    { "page": "numberOfDaysWorkedPerWeek", "enter": "5" }
  ],
  "expect": { "summaryContains": "95.8 hours holiday" }
}