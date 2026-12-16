import { GlobalPage } from './pageObjects/globalPageObjects';

const globalPage = new GlobalPage();

// Each page in the calculator is identified by the data-question-key on its form.
const questionKeys = {
  irregularHours: 'regular-or-irregular-hours',
  basisOfCalculation: 'basis-of-calculation',
  calculateHolidayForDurationOf: 'calculation-period',
  shiftWorkerBasis: 'shift-worker-basis',
  startingDate: 'what-is-your-starting-date',
  employmentEndDate: 'what-is-your-leaving-date',
  leaveYearStart: 'when-does-your-leave-year-start',
  daysWorkedPerWeek: 'how-many-days-per-week',
  hoursWorkedPerWeek: 'how-many-hours-per-week',
  numberOfDaysWorkedPerWeek: 'how-many-days-per-week-for-hours',
  hoursInEachShift: 'shift-worker-hours-per-shift',
  numberOfShifts: 'shift-worker-shifts-per-shift-pattern',
  numberOfDaysInAShift: 'shift-worker-days-per-shift-pattern',
} as const;

export type PageName = keyof typeof questionKeys;

export type DateInput = { day: string; month: string; year: string };

export type Step =
  | { page: PageName; choose: string; enter?: never; }
  | { page: PageName; enter: string; choose?: never; }
  | { page: PageName; enterDate: DateInput; choose?: never; };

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
        const page = step.page;
        globalPage.currentQuestion().should('have.attr', 'data-question-key', questionKeys[page]);

        if (step.choose !== undefined) {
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

    if (journey.expect.summaryContains) {
        globalPage.summaryShouldContain(journey.expect.summaryContains);
    }
}
