class FranchiseProfilePOSDestCompIdPage {

    deskCompIdTextBox() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-destcompid-tab.hydrated')
            .shadow()
            .find('input[id="displayName"]')
    }

    updateBtn() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-destcompid-tab.hydrated')
            .shadow()
            .find('button[class="saveButton"]')
    }

    toasterMsg() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('nbly-toast-notifications.hydrated')
            .shadow()
            .find('p[class="notification-title"]')
    }

}

export default FranchiseProfilePOSDestCompIdPage;