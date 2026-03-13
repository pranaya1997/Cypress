class CustomPropertiesPage {

    customPropertiesTab(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find("label[for='custom-property']")
    }

    allOptionsTextbox(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find("franchise-web-location-custom-property-admin.hydrated")
        .shadow()
        .find('franchise-web-location-custom-property-editor.hydrated')
        .shadow()
        .find('input[id="description"]')
    }

    addBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find("franchise-web-location-custom-property-admin.hydrated")
        .shadow()
        .find('franchise-web-location-custom-property-editor.hydrated')
        .shadow()
        .find('button[class="pure-button"]')
    }

    deleteBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find("franchise-web-location-custom-property-admin.hydrated")
        .shadow()
        .find('franchise-web-location-custom-property-editor.hydrated')
        .shadow()
        .find('button[class="delete-btn"]')
    }

}

export default CustomPropertiesPage