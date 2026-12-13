export class HomePage {
    getStartNowButton() {
        return cy.get('a[class="gem-c-button govuk-button govuk-button--start"]');
    }
}