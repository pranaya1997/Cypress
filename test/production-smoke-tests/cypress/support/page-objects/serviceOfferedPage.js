class ServiceOfferedPage {

    service(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-services-offered-tabs.hydrated')
            .shadow()
            .find("th[id='service']")
    }

    residential(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-services-offered-tabs.hydrated')
            .shadow()
            .find("th[id='residential']")
    }

    commercial(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-services-offered-tabs.hydrated')
            .shadow()
            .find("th[id='commercial']")
    }

    auto(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-services-offered-tabs.hydrated')
            .shadow()
            .find("th[id='auto']")
    }

    serviceTitanMapping(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-services-offered-tabs.hydrated')
            .shadow()
            .find("th[id='serviceTitanMapping']")
    }

    residentialDropdown(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-services-offered-tabs.hydrated')
            .shadow()
            .find('nbly-drop-down-list.hydrated')
            .shadow()
            .find('select')
    }

    commercialDropdown(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-services-offered-tabs.hydrated')
            .shadow()
            .find('nbly-drop-down-list.hydrated')
            .shadow()
            .find('select')
    }

}

export default ServiceOfferedPage