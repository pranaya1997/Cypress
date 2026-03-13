class OptInOptionPage {

    mainOptionsList(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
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
            .find('tab-strip')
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
            .find('tab-strip')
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
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-opt-in-options.hydrated')
            .shadow()
            .find('franchise-web-location-sub-options.hydrated')
            .shadow()
            .find('nbly-toggle-checkbox.hydrated')
    }

    scheduleDropDownList(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-opt-in-options.hydrated')
            .shadow()
            .find('franchise-web-location-sub-options.hydrated')
            .shadow()
            .find('nbly-drop-down-list.hydrated')
            .shadow()
            .find('select').eq(0)
    }

    serviceProAssignedDropDownList(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-opt-in-options.hydrated')
            .shadow()
            .find('franchise-web-location-sub-options.hydrated')
            .shadow()
            .find('nbly-drop-down-list.hydrated')
            .shadow()
            .find('select').eq(1)
    }

    scheduleReminderDropDownList(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-opt-in-options.hydrated')
            .shadow()
            .find('franchise-web-location-sub-options.hydrated')
            .shadow()
            .find('nbly-drop-down-list.hydrated')
            .shadow()
            .find('select').eq(2)
    }

    broadlyIdInputTextField(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-opt-in-options.hydrated')
            .shadow()
            .find('franchise-web-location-sub-options.hydrated')
            .shadow()
            .find('input[type="text"]')
    }

    toasterMessage(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('nbly-toast-notifications.hydrated')
            .shadow()
            .find('p[class="notification-title"]')
    }
}

export default OptInOptionPage