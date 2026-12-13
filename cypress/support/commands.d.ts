export {};

declare global {
  namespace Cypress {
    interface Chainable {
      visitHomepage(): Chainable<void>;
    }

    interface Chainable {
      navigateToIrregularHoursPage(): Chainable<void>;
    }

    interface Chainable {
      getPastQuestions(): Chainable<JQuery<HTMLElement>>;
    }

    interface Chainable {
      getPastAnswers(): Chainable<JQuery<HTMLElement>>;
    }
  }
}