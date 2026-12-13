import { IrregularHoursPage } from '../../support/pageObjects/irregularHoursPageObjects';

const irregularHoursPage = new IrregularHoursPage();

describe('Irregular Hours Page', () => {
    beforeEach(() => {
        cy.visitHomepage();
        cy.navigateToIrregularHoursPage();
    });

    it('User should be able to see the date selection fields and the continue button', () => {
        irregularHoursPage.getDateInputs().should('be.visible').should('have.length', 3);
    });

    it('User should be able to see the past answers', () => {
        irregularHoursPage.getYourAnswersDiv().should('be.visible').should('contain.text', 'Your answers');
        cy.getPastQuestions().should('contain.text', 'Does the employee work irregular hours or for part of the year?');
        cy.getPastAnswers().should('be.visible').contains('Yes');
    });

    it('User should be able to change the past answer', () => {
        irregularHoursPage.getFirstChangeAnswerLink().should('be.visible').click();
        cy.url().should('include', 'previous_response=irregular-hours-and-part-year');
    });
})