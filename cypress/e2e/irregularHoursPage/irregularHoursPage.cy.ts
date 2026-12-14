import { IrregularHoursPage } from '../../support/pageObjects/irregularHoursPageObjects';
import { GlobalPage } from '../../support/pageObjects/globalPageObjects';

const globalPage = new GlobalPage();
const irregularHoursPage = new IrregularHoursPage();

describe('Irregular Hours Page', () => {
    beforeEach(() => {
        cy.navigateToIrregularHoursPage();
    });

    it('User should be able to see the date selection fields and the continue button', () => {
        irregularHoursPage.getDateInputs().should('be.visible').should('have.length', 3);
    });

    it('User should be able to see the past answers', () => {
        irregularHoursPage.getYourAnswersDiv().should('be.visible').should('contain.text', 'Your answers');
        globalPage.getPastQuestions().should('contain.text', 'Does the employee work irregular hours or for part of the year?');
        globalPage.getPastAnswers().should('be.visible').contains('Yes');
    });

    it('User should be able to change the past answer', () => {
        irregularHoursPage.getFirstChangeAnswerLink().should('be.visible').click();
        cy.location('pathname').should('eq', 'previous_response=irregular-hours-and-part-year');
    });

    it('Date input should not accept invalid date', () => {
        irregularHoursPage.getDateInputs().eq(0).type('32');
        irregularHoursPage.getDateInputs().eq(1).type('13');
        irregularHoursPage.getDateInputs().eq(2).type('2023');
        globalPage.continueButton().click();
        globalPage.error().should('be.visible');
    });

    it('User should be able to proceed after entering valid dates', () => {
        irregularHoursPage.getDateInputs().eq(0).type('01');
        irregularHoursPage.getDateInputs().eq(1).type('01');
        irregularHoursPage.getDateInputs().eq(2).type('2023');
        globalPage.continueButton().click();
        cy.location('pathname').should('eq', '/calculate-your-holiday-entitlement/y/irregular-hours-and-part-year/your-holiday-entitlement');
    });


})