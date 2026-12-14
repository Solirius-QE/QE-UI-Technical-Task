import { GlobalPage } from '../../support/pageObjects/globalPageObjects';
import { RegularHoursPage } from '../../support/pageObjects/regularHoursPageObjects';

const regularHoursPage = new RegularHoursPage();
const globalPage = new GlobalPage();

describe('Regular Hours Page', () => {
    beforeEach(() => {
        cy.visitHomepage();
        cy.navigateToRegularHoursPage();
    });

    it('User should be able to see all the radio buttons', () => {
        globalPage.getRadios().should('have.length', 5);
        globalPage.getRadios().eq(0).should('contain.text', 'days worked per week');
        globalPage.getRadios().eq(1).should('contain.text', 'hours worked per week');
        globalPage.getRadios().eq(2).should('contain.text', 'annualised hours');
        globalPage.getRadios().eq(3).should('contain.text', 'compressed hours');
        globalPage.getRadios().eq(4).should('contain.text', 'shifts');
    });

    it('User should not be able to move to the next page without selecting an option', () => {
        globalPage.continueButton().click();
        globalPage.error().should('be.visible');
        cy.location('pathname').should('eq', '/calculate-your-holiday-entitlement/y/regular');
        cy.location('search').should('include', '?next=1');
    });

    it('User should be able to proceed after selecting a radio button', () => {
        globalPage.getRadios().eq(0).click();
        globalPage.continueButton().click();
        cy.location('pathname').should('eq', '/calculate-your-holiday-entitlement/y/regular/days-worked-per-week');
    });

})