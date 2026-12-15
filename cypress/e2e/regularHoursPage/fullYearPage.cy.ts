import { GlobalPage } from '../../support/pageObjects/globalPageObjects';
import { FullYearPage } from '../../support/pageObjects/fullYearPageObjects';
import invalidData from '../../fixtures/invalidData.json';

const globalPage = new GlobalPage();
const fullYearPage = new FullYearPage();

describe('Full year Page', () => {
    beforeEach(() => {
        cy.visit('/calculate-your-holiday-entitlement/y/regular/days-worked-per-week/full-year');
    });

    it('User should not be able to enter invalid data in the number of days worked per week input', () => {
        invalidData.invalidDaysWorkedPerWeek.forEach((value: string) => {
            fullYearPage.getDaysWorkedInput().clear().type(value);
            globalPage.continueButton().click();
            globalPage.error().should('be.visible');
        });
    });

    it('User should be able to proceed after entering valid data in the number of days worked per week input', () => {
        fullYearPage.getDaysWorkedInput().type('5');
        globalPage.continueButton().click();
        cy.location('pathname').should('eq', '/calculate-your-holiday-entitlement/y/regular/days-worked-per-week/full-year/5.0');
        globalPage.getSummary().should('contain.text', '28 days holiday');
    });

    it('User should be able to proceed after entering valid data in the number of days worked per week input', () => {
        fullYearPage.getDaysWorkedInput().type('5');
        globalPage.continueButton().click();
        cy.location('pathname').should('eq', '/calculate-your-holiday-entitlement/y/regular/days-worked-per-week/full-year/5.0');
        globalPage.getSummary().should('contain.text', '28 days holiday');
    });

    it('User should be able to see the past answer for number of days worked per week', () => {
        fullYearPage.getDaysWorkedInput().type('5');
        globalPage.continueButton().click();
        globalPage.getPastQuestions().should('contain.text', 'Number of days worked per week?');
        globalPage.getPastAnswers().should('be.visible').contains('5.0');
    });

    it('User should be able to start the process again by clicking on the start again link', () => {
        fullYearPage.getDaysWorkedInput().type('5');
        globalPage.continueButton().click();
        fullYearPage.getStartAgainLink().should('be.visible').click();
        cy.location('pathname').should('eq', '/calculate-your-holiday-entitlement');
    });
});