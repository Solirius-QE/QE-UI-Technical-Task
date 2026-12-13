import { IrregularHoursQuestionPage } from './pageObjects/irregularHoursQuestionPageObjects';

const irregularHoursQuestionPage = new IrregularHoursQuestionPage();

Cypress.Commands.add('visitHomepage', () => {
    cy.visit("https://www.gov.uk/calculate-your-holiday-entitlement")
});

Cypress.Commands.add('navigateToIrregularHoursPage', () => {
    cy.visit("https://www.gov.uk/calculate-your-holiday-entitlement/y")
    irregularHoursQuestionPage.getRadioButtonYes().click();
    irregularHoursQuestionPage.continueButton().click();
});

Cypress.Commands.add('getPastQuestions', () => {
    return cy.get('.govuk-summary-list__key');
});

Cypress.Commands.add('getPastAnswers', () => {
    return cy.get('.govuk-summary-list__value');
});