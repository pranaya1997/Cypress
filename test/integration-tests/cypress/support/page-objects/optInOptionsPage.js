class OptInOptions {

    mainOptionsList(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-opt-in-options.hydrated')
            .shadow()
            .find('nbly-toggle-checkbox.hydrated')
            .shadow()
            .find('span[class="toggle-label"]')
    }

    subOptionsList(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-opt-in-options.hydrated')
            .shadow()
            .find('franchise-web-location-sub-options.hydrated')
            .shadow()
            .find('nbly-toggle-checkbox.hydrated')
            .shadow()
            .find('span[class="toggle-label"]')
    }

    mainOptionToggleBtn(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-opt-in-options.hydrated')
            .shadow()
            .find('nbly-toggle-checkbox.hydrated')
    }

    subOptionToggleBtn(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-opt-in-options.hydrated')
            .shadow()
            .find('franchise-web-location-sub-options.hydrated')
            .shadow()
            .find('nbly-toggle-checkbox.hydrated')
    }

    toasterMessage(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('nbly-toast-notifications.hydrated')
            .shadow()
            .find('p[class="notification-title"]')
    }

}

export default OptInOptions;