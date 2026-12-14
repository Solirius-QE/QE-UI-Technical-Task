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

    getInputField() {
        return cy.get('input[type="text"][id="response"]');
    }

    getSummary() {
        return cy.get('[data-module="govspeak"] div.summary');
    }

    getDayInput() {
        return cy.get('[name="response[day]"]');
    }

    getMonthInput() {
        return cy.get('[name="response[month]"]');
    }

    getYearInput() {
        return cy.get('[name="response[year]"]');
    }
}