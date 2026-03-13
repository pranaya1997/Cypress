class HoursOfOperationPage {

    weekTimeSlot() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-hours-of-operation.hydrated')
            .shadow()
            .find('div[class="timeSlotsWrapper"]')
    }

    dateTitle() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-hours-of-operation.hydrated')
            .shadow()
            .find('div[class="individualTimeSlotWrapper"]')
            .find('h3[class="dateTitle"]')
    }

    hoursBtn(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-hours-of-operation.hydrated')
            .shadow()
            .find('div[class="individualTimeSlotWrapper"]')
            .find('hours-of-operation-time-span.hydrated')
            .shadow()
            .find('span[class="buttonText"]')
    }

    selectStartTime() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-hours-of-operation.hydrated')
            .shadow()
            .find('div[class="individualTimeSlotWrapper"]')
            .find('hours-of-operation-time-span.hydrated')
            .shadow()
            .find('div[class="start"]')
            .find('nbly-drop-down-list.hydrated')
            .shadow()
            .find('select')
    }

    selectEndTime() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-hours-of-operation.hydrated')
            .shadow()
            .find('div[class="individualTimeSlotWrapper"]')
            .find('hours-of-operation-time-span.hydrated')
            .shadow()
            .find('div[class="end"]')
            .find('nbly-drop-down-list.hydrated')
            .shadow()
            .find('select')
    }

    saveHoursOfOperationbtn(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-hours-of-operation.hydrated')
            .shadow()
            .find('button[id="save-btn"]').contains('Save Hours of Operation')
    }

    toasterMessage(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('nbly-toast-notifications.hydrated')
            .shadow()
            .find('p[class="notification-title"]')
    }
}

export default HoursOfOperationPage