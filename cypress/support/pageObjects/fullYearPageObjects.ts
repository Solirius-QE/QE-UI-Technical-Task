export class FullYearPage {
    getDaysWorkedInput() {
        return cy.get('input.gem-c-input');
    }

    getStartAgainLink() {
        return cy.get('a').contains('Start again');
    }
}