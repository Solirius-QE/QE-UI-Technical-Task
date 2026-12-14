import { HomePage } from '../../support/pageObjects/homePageObjects';
import { IrregularHoursQuestionPage } from '../../support/pageObjects/irregularHoursQuestionPageObjects';
import { GlobalPage } from '../../support/pageObjects/globalPageObjects';

const homePagePathName = '/calculate-your-holiday-entitlement';
const homePage = new HomePage();
const irregularHoursQuestionPage = new IrregularHoursQuestionPage();
const globalPage = new GlobalPage();

describe('Irregular Hours Check', () => {
    beforeEach(() => {
        cy.visitHomepage();
        homePage.getStartNowButton().click();
    });
    it('User should be able to select between the two radio buttons', () => {
        irregularHoursQuestionPage.getRadioButtonYes().should('be.visible');
        irregularHoursQuestionPage.getRadioButtonNo().should('be.visible');
    })

    it('User should not be able to proceed without selecting any radio button', () => {
        globalPage.continueButton().click();
        globalPage.error().should('be.visible');
        cy.location('search').should('include', `next=1`);
    });

    it('User should be able to proceed after selecting a radio button', () => {
        cy.navigateToIrregularHoursPage();
        cy.location('pathname').should('eq', `${homePagePathName}/y/irregular-hours-and-part-year`);
    });
});