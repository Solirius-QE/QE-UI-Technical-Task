const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export class GlobalPage {
    getRadios() {
        return cy.get('.govuk-radios__item label');
    }

    continueButton() {
        return cy.contains('button[type="submit"]', 'Continue');
    }

    // Marks the current page, submits, and waits until a new page has loaded,
    // so later assertions cannot pass against the page that was submitted.
    submitAndWaitForReload() {
        cy.get('body').invoke('attr', 'data-cy-stale', 'true');
        this.continueButton().click();
        cy.get('body').should('not.have.attr', 'data-cy-stale');
    }

    currentQuestion() {
        return cy.get('form[data-question-key]');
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

    // Matches the expected text only where it is not preceded by a digit,
    // so "5 days holiday" does not pass for "25 days holiday".
    summaryShouldContain(text: string) {
        const pattern = new RegExp(`(^|[^\\d.])${escapeRegExp(text)}`);
        this.getSummary().should(($summary) => {
            expect($summary.text().replace(/\s+/g, ' ')).to.match(pattern);
        });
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
