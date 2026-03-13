class LeadStatePage {

    greenRadioBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-lead-state-admin.hydrated')
        .shadow()
        .find('label[for="lead-state-G"]')
    }

    yellowRadioBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-lead-state-admin.hydrated')
        .shadow()
        .find('label[for="lead-state-Y"]')
    }

    redRadioBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-lead-state-admin.hydrated')
        .shadow()
        .find('label[for="lead-state-R"]')
    }

    startDate(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-lead-state-admin.hydrated')
        .shadow()
        .find('input[name="start-throttle"]')
    }

    endDate(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-lead-state-admin.hydrated')
        .shadow()
        .find('input[name="end-throttle"]')
    }

    saveLeadStateBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-lead-state-admin.hydrated')
        .shadow()
        .find('.button-success').contains('Save Lead State')
    }

    blackoutStartDate(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-lead-state-admin.hydrated')
        .shadow()
        .find('franchise-web-location-lead-state-blackout-dates')
        .shadow()
        .find('input[name="start"]')
    }

    blackoutEndDate(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-lead-state-admin.hydrated')
        .shadow()
        .find('franchise-web-location-lead-state-blackout-dates')
        .shadow()
        .find('input[name="end"]')
    }

    highPriorityServiceOverrideToggle(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-lead-state-admin.hydrated')
        .shadow()
        .find('franchise-web-location-lead-state-blackout-dates')
        .shadow()
        .find('nbly-toggle-checkbox.hydrated')
    }

    blackoutDateSaveBtn(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-lead-state-admin.hydrated')
        .shadow()
        .find('franchise-web-location-lead-state-blackout-dates')
        .shadow()
        .find('button[id="save-btn"]')
    }

    deleteBlackoutDate(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-lead-state-admin.hydrated')
        .shadow()
        .find('franchise-web-location-lead-state-blackout-dates')
        .shadow()
        .find('table[class="blackoutTable"]')
        .find('.button-error').contains('X')
    }

    toasterMessage(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('nbly-toast-notifications.hydrated')
            .shadow()
            .find('p[class="notification-title"]')
    }
}

export default LeadStatePage