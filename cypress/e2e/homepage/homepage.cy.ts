import { HomePage } from '../../support/pageObjects/homePageObjects';

const homePage = new HomePage();
const homePagePathName = '/calculate-your-holiday-entitlement';
describe("Homepage Tests", () => {
    it('User should be able to visit the homepage', () => {
        cy.visitHomepage();
        cy.location('pathname').should('eq', homePagePathName);
    });

    it('When the user clicks on the "Start now" button, they should be redirected to the next page', () => {
        cy.visitHomepage();
        homePage.getStartNowButton().click();
        cy.location('pathname').should('eq', `${homePagePathName}/y`);
    });
});