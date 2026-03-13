class FranchiseProfilePOSAuthPage {

    clientIdTextBox() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-pos-auth.hydrated')
            .shadow()
            .find('input[id="clientId"]')
    }

    clientSecretTextBox() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-pos-auth.hydrated')
            .shadow()
            .find('input[id="clientSecret"]')
    }

    updateBtn() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-pos-auth.hydrated')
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

export default FranchiseProfilePOSAuthPage;