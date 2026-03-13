class CallTrackingPage {

    callTrackingTab(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find("label[for='call-tracking']")
    }

    customPropertyTypeAddBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('call-tracking-tabs.hydrated')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('app-numbers.hydrated')
        .shadow()
        .find('div[id="creator"]')
        .find('button[class="pure-button"]')
    }
}

export default CallTrackingPage