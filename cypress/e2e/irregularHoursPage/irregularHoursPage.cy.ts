import { IrregularHoursPage } from '../../support/pageObjects/irregularHoursPageObjects';
import { GlobalPage } from '../../support/pageObjects/globalPageObjects';
import invalidData from '../../fixtures/invalidData.json';

const globalPage = new GlobalPage();
const irregularHoursPage = new IrregularHoursPage();

describe('Irregular Hours Page', () => {
    beforeEach(() => {
        cy.navigateToIrregularHoursPage();
    });

    it('User should be able to see the date selection fields and not allow invalid dates', () => {
        globalPage.getDayInput().should('be.visible');
        globalPage.getMonthInput().should('be.visible');
        globalPage.getYearInput().should('be.visible');
        invalidData.invalidDate.forEach((date: { day: string; month: string; year: string }) => {
            globalPage.getDayInput().clear().type(date.day);
            globalPage.getMonthInput().clear().type(date.month);
            globalPage.getYearInput().clear().type(date.year);
            globalPage.continueButton().click();
            globalPage.error().should('be.visible');
        });
    });

    it('User should be able to see the past answers', () => {
        irregularHoursPage.getYourAnswersDiv().should('be.visible').should('contain.text', 'Your answers');
        globalPage.getPastQuestions().should('contain.text', 'Does the employee work irregular hours or for part of the year?');
        globalPage.getPastAnswers().should('be.visible').contains('Yes');
    });

    it('User should be able to change the past answer', () => {
        irregularHoursPage.getFirstChangeAnswerLink().should('be.visible').click();
        cy.location('search').should('eq', '?previous_response=irregular-hours-and-part-year');
    });

    it('Date input should not accept invalid date', () => {
        globalPage.getDayInput().type('32');
        globalPage.getMonthInput().type('13');
        globalPage.getYearInput().type('2023');
        globalPage.continueButton().click();
        globalPage.error().should('be.visible');
    });

    it('User should be able to proceed after entering valid dates', () => {
        globalPage.getDayInput().type('01');
        globalPage.getMonthInput().type('01');
        globalPage.getYearInput().type('2023');
        globalPage.continueButton().click();
        cy.location('pathname').should('eq', '/calculate-your-holiday-entitlement/y/irregular-hours-and-part-year/2023-01-01');
    });
})