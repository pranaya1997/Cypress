class WebsiteMessagePage {

    addWebsiteMessageBtn(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-website-message-tabs.hydrated')
            .shadow()
            .find("button[id='add-btn']").contains('Add Website Message')
    }

    removeWebsiteMessageBtn(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-website-message-tabs.hydrated')
            .shadow()
            .find("button[id='add-btn']").contains('Remove Website Message')
    }

    startTime(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-website-message-tabs.hydrated')
            .shadow()
            .find('input[name="start"]')
    }

    endTime(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-website-message-tabs.hydrated')
            .shadow()
            .find('input[name="end"]')
    }

    websiteMessagePositionToggle(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('franchise-web-location-website-message-tabs.hydrated')
        .shadow()
        .find('nbly-toggle-checkbox.hydrated')
    }

    textEditor(){
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('.hydrated')
        .shadow()
        .find('franchise-web-location-website-message-tabs.hydrated')
        .shadow()
        .find('wysiwyg-editor.hydrated')
        .shadow()
        .find('div[class="se-wrapper-inner se-wrapper-wysiwyg sun-editor-editable"]')
        .find('p')
    }

    saveWebsiteMessageBtn(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('.hydrated')
            .shadow()
            .find('franchise-web-location-website-message-tabs.hydrated')
            .shadow()
            .find("button[id='save-btn']")
    }

    toasterMessage(){
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('nbly-toast-notifications.hydrated')
            .shadow()
            .find('p[class="notification-title"]')
    }
}

export default WebsiteMessagePage