import { IrregularHoursQuestionPage } from './pageObjects/irregularHoursQuestionPageObjects';
import { GlobalPage } from './pageObjects/globalPageObjects';

const irregularHoursQuestionPage = new IrregularHoursQuestionPage();
const globalPage = new GlobalPage();

Cypress.Commands.add('visitHomepage', () => {
    cy.visit('/calculate-your-holiday-entitlement')
});

Cypress.Commands.add('navigateToIrregularHoursPage', () => {
    cy.visit('/calculate-your-holiday-entitlement/y');
    irregularHoursQuestionPage.getRadioButtonYes().click();
    globalPage.continueButton().click();
});

Cypress.Commands.add('navigateToRegularHoursPage', () => {
    cy.visit('/calculate-your-holiday-entitlement/y');
    irregularHoursQuestionPage.getRadioButtonNo().click();
    globalPage.continueButton().click();
});

Cypress.Commands.add('navigateToDaysWorkedPerWeekPage', () => {
    cy.navigateToRegularHoursPage();
    globalPage.getRadios().eq(0).click();
    globalPage.continueButton().click();
});

