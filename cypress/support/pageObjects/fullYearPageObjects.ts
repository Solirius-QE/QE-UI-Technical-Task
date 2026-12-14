export class FullYearPage {
    getDaysWorkedInput() {
        return cy.get('input.gem-c-input');
    }

    getSummary() {
        return cy.get('[data-module="govspeak"] div.summary');
    }

    getStartAgainLink() {
        return cy.get('a').contains('Start again');
    }
}