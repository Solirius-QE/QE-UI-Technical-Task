export class GlobalPage {
    getRadios() {
        return cy.get('.govuk-radios__item label');
    }

    continueButton() {
        return cy.contains('button[type="submit"]', 'Continue');
    }

    error() {
        return cy.get('.govuk-error-summary');
    }

    getPastQuestions() {
        return cy.get('.govuk-summary-list__key');
    }

    getPastAnswers() {
        return cy.get('.govuk-summary-list__value');
    }
}