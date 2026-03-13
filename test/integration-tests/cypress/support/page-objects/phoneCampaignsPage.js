
class PhoneCampaignsPage {
   
    campaignFilter() {
        return cy.get('th[data-title="Campaign"] > a[aria-label="Filter"]')
    }

    applyFilter() {
        return cy.get('[title="Value"]')
    }

    apply() {
        return cy.get('.k-primary')
    }

    campaignName(displayName) {
        return cy.get(`//span[starts-with(text(), '${displayName}')]`)
    }

    deleteButton() {

        return cy.get('//tbody/tr[1]/td[10]/button[1]')
    }

    editButton() {
        return cy.get(`//td/button[normalize-space()='Edit']`)
    }

    textMsg() {
        return cy.get(`//p[contains(text(),'This campaign was created in Marchex. It must be edited in Marchex and not within CES.')]`)
    }

    saveButton() {
        return cy.get(`//button[contains(text(),'Save')]`)

    }


}
export default PhoneCampaignsPage;