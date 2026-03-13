class SocialMediaPage {

    socialMediaTab(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip.hydrated')
        .shadow()
        .find("label[for='social-media']")
    }

    GBMURLTextbox(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip.hydrated')
        .shadow()
        .find('franchise-web-location-gmb-admin.hydrated')
        .shadow()
        .find('input')
    }

    GBMURLUpdateBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip.hydrated')
        .shadow()
        .find('franchise-web-location-gmb-admin.hydrated')
        .shadow()
        .find('button')
    }

    existingURLLink(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip.hydrated')
        .shadow()
        .find('franchise-web-location-link-admin.hydrated')
        .shadow()
        .find('.product-type')
    }

    selectSocialMediaTypeDropdown(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip.hydrated')
        .shadow()
        .find('franchise-web-location-link-admin.hydrated')
        .shadow()
        .find('franchise-web-location-link-type-selector.hydrated')
        .shadow()
        .find('select')
    }

    enterURL(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip.hydrated')
        .shadow()
        .find('franchise-web-location-link-admin.hydrated')
        .shadow()
        .find('input')
    }

    URLAddBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip.hydrated')
        .shadow()
        .find('franchise-web-location-link-admin.hydrated')
        .shadow()
        .find('.pure-button')
    }

    socialMediaDeleteBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip.hydrated')
        .shadow()
        .find('franchise-web-location-link-admin.hydrated')
        .shadow()
        .find('.delete-button')
    }

    postalCodeTextbox(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip.hydrated')
        .shadow()
        .find('franchise-web-location-aspect-admin.hydrated')
        .shadow()
        .find('input[placeholder="Description"]')
    }

    postalCodeAddBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip.hydrated')
        .shadow()
        .find('franchise-web-location-aspect-admin.hydrated')
        .shadow()
        .find('.pure-button')
    }

    postalCodeDeleteBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('tab-strip.hydrated')
        .shadow()
        .find('franchise-web-location-aspect-admin.hydrated')
        .shadow()
        .find('.delete-button')
    }
    
}

export default SocialMediaPage