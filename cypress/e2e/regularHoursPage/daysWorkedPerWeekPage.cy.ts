import { DaysWorkedPerWeekPage } from '../../support/pageObjects/daysWokedPerWeekPageObjects';    
import { GlobalPage } from '../../support/pageObjects/globalPageObjects';
const daysWorkedPerWeekPage = new DaysWorkedPerWeekPage();
const globalPage = new GlobalPage();

describe('Days worked per week Page', () => {
    beforeEach(() => {
        cy.navigateToDaysWorkedPerWeekPage();
    });

    it('User should be able to see all the radio buttons in the /days-worked-per-week page', () => {
        globalPage.getRadios().should('have.length', 4);
        globalPage.getRadios().eq(0).should('contain.text', 'for a full leave year');
        globalPage.getRadios().eq(1).should('contain.text', 'for someone starting part way through a leave year');
        globalPage.getRadios().eq(2).should('contain.text', 'for someone leaving part way through a leave year');
        globalPage.getRadios().eq(3).should('contain.text', 'for someone starting and leaving part way through a leave year');
    });

    it('User should be able to see past answers in the /days-worked-per-week page', () => {
        globalPage.getPastQuestions().should('contain.text', 'Does the employee work irregular hours or for part of the year?');
        globalPage.getPastAnswers().should('be.visible').contains('No');
    });

    it('User should able not be able to proceed without selecting any radio button in the /days-worked-per-week page', () => {
        globalPage.continueButton().click();
        globalPage.error().should('be.visible');
        cy.location('pathname').should('eq', '/calculate-your-holiday-entitlement/y/regular/days-worked-per-week');
        cy.location('search').should('include', '?next=1');
    });

    it('User should be able to proceed after selecting a radio button in the /days-worked-per-week page', () => {
        globalPage.getRadios().eq(0).click();
        globalPage.continueButton().click();
        cy.location('pathname').should('eq', '/calculate-your-holiday-entitlement/y/regular/days-worked-per-week/full-year');
    });
});