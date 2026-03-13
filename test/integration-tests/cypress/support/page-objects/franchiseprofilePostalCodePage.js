class franchiseProfilePostalCodePage {

    conceptFilter() {
        return cy.get('th[data-title="Concept"] > a[aria-label="Filter"]')
    }

    licenceNumberFilter() {
        return cy.get('th[data-title="License Number"] > a[aria-label="Filter"]')
    }

    applyFilter() {
        return cy.get('input[title="Value"]')
    }

    apply() {
        return cy.get('.k-button.k-primary')
    }

    editProfile() {
        return cy.get('#mainGrid > div.k-grid-content.k-auto-scrollable > table > tbody > tr:nth-child(1) > td:nth-child(9) > div > a')
    }

    clickWDILink() {
        return cy.get('.pure-button')
    }

    FirstNameInputField() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-admin.hydrated')
            .shadow()
            .find('input[name="contactFirstName"]')
    }

    LastNameInputField() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-admin.hydrated')
            .shadow()
            .find('input[name="contactLastName"]')
    }

    LocationNameInputField() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-admin.hydrated')
            .shadow()
            .find('input[name="doingBusinessAs"]')
    }

    DBAShortNameInputField() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-admin.hydrated')
            .shadow()
            .find('input[name="dbaShortName"]')
    }

    WebsiteUrlInputField() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-admin.hydrated')
            .shadow()
            .find('input[name="websiteUrl"]')
    }

    MarketingIdInputField() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-admin.hydrated')
            .shadow()
            .find('input[name="franchiseWebLocationMarketingId"]')
    }

    MainPhoneInputField() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-admin.hydrated')
            .shadow()
            .find('input[name="storePhone"]')
    }

    MainEmailInputField() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-admin.hydrated')
            .shadow()
            .find('input[name="storeEmail"]')
    }

    CountryInputField() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-admin.hydrated')
            .shadow()
            .find('select[name="country"]')
    }

    Address1InputField() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-admin.hydrated')
            .shadow()
            .find('input[name="address"]')
    }

    Address2InputField() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-admin.hydrated')
            .shadow()
            .find('input[name="address2"]')
    }

    CityInputField() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-admin.hydrated')
            .shadow()
            .find('input[name="city"]')
    }

    StateInputField() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-admin.hydrated')
            .shadow()
            .find('select[name="state"]')
    }

    PostalCodeInputField() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-admin.hydrated')
            .shadow()
            .find('input[name="postalCode"]')
    }

    SaveButton() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-admin.hydrated')
            .shadow()
            .find('#save-btn')
    }

}

export default franchiseProfilePostalCodePage;