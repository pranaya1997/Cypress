class LicensePage {

    licensesTab(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip.hydrated')
        .shadow()
        .find("label[for='license']")
    }

    licenseTextbox(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip.hydrated')
        .shadow()
        .find('franchise-web-location-license-admin.hydrated')
        .shadow()
        .find('franchise-web-location-license-editor.hydrated')
        .shadow()
        .find('#licenseNumber')
    }

    addNewLicenseBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip.hydrated')
        .shadow()
        .find('franchise-web-location-license-admin.hydrated')
        .shadow()
        .find('franchise-web-location-license-editor.hydrated')
        .shadow()
        .find('.pure-button')
    }

    removeLicense(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip.hydrated')
        .shadow()
        .find('franchise-web-location-license-admin.hydrated')
        .shadow()
        .find('franchise-web-location-license-editor.hydrated')
        .shadow()
        .find('#delete-btn')
    }

    toasterMessage(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('nbly-toast-notifications.hydrated')
        .shadow()
        .find('.notification-title')
    }
}

export default LicensePage