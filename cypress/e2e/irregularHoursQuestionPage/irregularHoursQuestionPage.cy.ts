import { HomePage } from '../../support/pageObjects/homePageObjects';
import { IrregularHoursQuestionPage } from '../../support/pageObjects/irregularHoursQuestionPageObjects';

const homePagePathName = '/calculate-your-holiday-entitlement';
const homePage = new HomePage();
const irregularHoursQuestionPage = new IrregularHoursQuestionPage();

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
        irregularHoursQuestionPage.continueButton().click();
        cy.get('.govuk-error-summary').should('be.visible');
        cy.url().should('include', `${homePagePathName}/y?next=1`);
    });

    it('User should be able to proceed after selecting a radio button', () => {
        cy.navigateToIrregularHoursPage();
        cy.url().should('include', `${homePagePathName}/y/irregular-hours-and-part-year`);
    });
});