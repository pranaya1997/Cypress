class WebLocationInfo{

    toggleBtn(){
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
        .find('nbly-toggle-checkbox.hydrated')
        .shadow()
        .find('input[class="toggle-checkbox"]')
    }

    FirstNameInputField(){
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

    LastNameInputField(){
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

    LocationNameInputField(){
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

    DBAShortNameInputField(){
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

    WebsiteUrlInputField(){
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

    MarketingIdInputField(){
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

    MainPhoneInputField(){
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

    MainEmailInputField(){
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

    CountryInputField(){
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

    Address1InputField(){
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

    Address2InputField(){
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

    CityInputField(){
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

    StateInputField(){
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

    PostalCodeInputField(){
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

    SaveButton(){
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

export default WebLocationInfo;