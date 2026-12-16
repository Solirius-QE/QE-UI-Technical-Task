import { Journey } from "../../support/journeyRunner";

export const irregularShiftsFullYear: Journey = {
  "id": "irregular-shifts-full-year",
  "description": "Irregular hours, shift worker, full leave year",
  "steps": [
    { "page": "irregularHours", "choose": "Yes" },
    { "page": "leaveYearStart", "enterDate": {"day": "01", "month": "01", "year": "2023"} },
    { "page": "basisOfCalculation", "choose": "shifts" },
    { "page": "shiftWorkerBasis", "choose": "for a full leave year" },
    { "page": "hoursInEachShift", "enter": "8" },
    { "page": "numberOfShifts", "enter": "5" },
    { "page": "numberOfDaysInAShift", "enter": "100"}
  ],
  "expect": { "summaryContains": "2 shifts for the year" }
};