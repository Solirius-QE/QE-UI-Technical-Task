export class IrregularHoursQuestionPage {
    getRadioButtonYes() {
        return cy.contains('label', 'Yes');
    }
    
    getRadioButtonNo() {
        return cy.contains('label', 'No');
    }
}