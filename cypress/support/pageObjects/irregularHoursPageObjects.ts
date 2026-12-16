export class IrregularHoursPage {

    getYourAnswersDiv() {
        return cy.get('h2.gem-c-heading__text');
    }

    getFirstChangeAnswerLink() {
        return cy.get('.govuk-summary-list__actions a').first();
    }
}