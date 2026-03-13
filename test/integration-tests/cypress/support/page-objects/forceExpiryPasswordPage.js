class forceExpiryPasswordPage {

    managedUser() {
        //return cy.get(':nth-child(11) > .pure-menu-link')
        return cy.get('a').contains('Managed Users')
    }

    emailFilter() {
        return cy.get('th[data-title="Email"] > a[aria-label="Filter"]')
    }

    filterTextBox() {
        return cy.xpath('//input[@title="Value"][1]')
    }

    clickFilter() {
        return cy.xpath('//button[@title="Filter"][1]')
    }

    vendorEditoption() {
        return cy.xpath('//a[text()="Edit"][1]')
    }

    syncvendorEditoption() {
        return cy.get('#mainGrid > div.k-grid-content.k-auto-scrollable > table > tbody > tr:nth-child(5) > td:nth-child(6) > div > a')
    }

    callcentrevendorEditoption() {
        return cy.get('#mainGrid > div.k-grid-content.k-auto-scrollable > table > tbody > tr > td:nth-child(6) > div > a')
    }

    forcePasswordButton() {
        return cy.get('.button-warning > span')
    }

    getMassage() {
        return cy.get('legend > .ng-scope')
    }
}

export default forceExpiryPasswordPage