import { GlobalPage } from './pageObjects/globalPageObjects';

const globalPage = new GlobalPage();

export type PageName =
  | 'irregularHours'
  | 'regularHours'
  | 'daysWorkedPerWeek'
  | 'compressedHours'
  | 'calculateHolidayForDurationOf'
  | 'startingDate'
  | 'employmentEndDate'
  | 'leaveYearStart'
  | 'fullYear'
  | 'numberOfDaysWorkedPerWeek'
  | 'hoursWorkedPerWeek'
  | 'hoursInEachShift'
  | 'numberOfShifts'
  | 'numberOfDaysInAShift';

export type Step =
  | { page: PageName; choose: string; enter?: never }
  | { page: PageName; enter: string; choose?: never }
  | { page: PageName; enterDate: {"day": string, "month": string, "year": string}; choose?: never };

export interface Journey {
  id: string;
  description: string;
  steps: Step[];
  expect: {
    summaryContains?: string;
  };
}

export function runJourney(journey: Journey) {
    cy.visit(`calculate-your-holiday-entitlement/y`);
    journey.steps.forEach((step) => {
        if(step.choose) {
            globalPage.getRadios().contains(step.choose).click();
            globalPage.continueButton().click();
        }

        if('enter'in step && typeof step.enter === 'string') {
            globalPage.getInputField().clear({force: true}).type(step.enter);
            globalPage.continueButton().click();
        }

        if('enterDate' in step) {
            globalPage.getDayInput().clear({force: true}).type(step.enterDate.day);
            globalPage.getMonthInput().clear({force: true}).type(step.enterDate.month);
            globalPage.getYearInput().clear({force: true}).type(step.enterDate.year);
            globalPage.continueButton().click();
        }
    });

    if(journey.expect.summaryContains) {
        globalPage.getSummary().should('contain.text', journey.expect.summaryContains);
    }
}