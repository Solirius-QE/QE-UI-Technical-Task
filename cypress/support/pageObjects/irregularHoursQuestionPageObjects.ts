export class IrregularHoursQuestionPage {
    getRadioButtonYes() {
        return cy.get('.govuk-radios').find('label').first();
    }
    
    getRadioButtonNo() {
        return cy.get('.govuk-radios').find('label').eq(1);
    }

    continueButton() {
        return cy.contains('button[type="submit"]', 'Continue');
    }
}