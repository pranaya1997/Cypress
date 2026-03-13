class SMSAuthorizationPage {

    concentCheckBox(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('franchise-web-location-consent-tab.hydrated')
        .shadow()
        .find("nbly-toggle-checkbox.hydrated")
    }   
}

export default SMSAuthorizationPage