export {};

declare global {
  namespace Cypress {
    interface Chainable {
      visitHomepage(): Chainable<void>;
      navigateToIrregularHoursPage(): Chainable<void>;
      navigateToRegularHoursPage(): Chainable<void>;
      navigateToDaysWorkedPerWeekPage(): Chainable<void>;
    }
  }
}