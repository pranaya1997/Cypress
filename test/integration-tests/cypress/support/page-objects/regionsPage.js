class RegionsPage {

    regionsTab(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find("label[for='marketing-regions']")
    }

    selectRegionDropdown(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-region-assignment-admin.hydrated')
        .shadow()
        .find('marketing-region-selector.hydrated')
        .shadow()
        .find('nbly-drop-down-list.hydrated')
        .shadow()
        .find('select')
    }

    regionAddBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-region-assignment-admin.hydrated')
        .shadow()
        .find('#add-btn')
    }
    
    regionDeleteBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-region-assignment-admin.hydrated')
        .shadow()
        .find('.delete-button').contains('X')
    }
}

export default RegionsPage