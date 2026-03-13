class FranchiseProfileLeadsState {

    selectCalendarTypeDropdownInputBox() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-lead-state-admin.hydrated')
            .shadow()
            .find('vaadin-combo-box[item-id-path="calendarTypeId"]')
            .find('input[name="calendarTypeId"]')
    }

    calendarTypeDropdownOptionList() {
        return cy.get('vaadin-combo-box-scroller > vaadin-combo-box-item')
    }

    selectCampaignTypeDropdownInputBox() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-lead-state-admin.hydrated')
            .shadow()
            .find('vaadin-combo-box[item-id-path="syncCampaignId"]')
            .find('input[name="syncCampaignId"]')
    }

    campaignTypeDropdownOptionList() {
        return cy.get('vaadin-combo-box-scroller > vaadin-combo-box-item')
    }

    marketingStartDateEditor() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-lead-state-admin.hydrated')
            .shadow()
            .find('franchise-web-location-marketing-start-date-editor')
    }

    toasterMessage() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('nbly-toast-notifications.hydrated')
            .shadow()
            .find('p[class="notification-title"]')
    }
}

export default FranchiseProfileLeadsState;