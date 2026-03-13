class ContactsPage {

    contactInformation() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-contacts.hydrated')
            .shadow()
            .find('div[id="contactInformation"]')
    }

    contactAssignmentDropdown() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-contacts.hydrated')
            .shadow()
            .find('nbly-drop-down-list.hydrated').eq(0)
            .shadow()
            .find('select')
    }

    newContactAssignmentBtn(bussinessHoursType) {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-contacts.hydrated')
            .shadow()
            .find(`div[id='${bussinessHoursType}'] button`).contains('New Contact Assignment...')
    }

    selectContact() {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-contacts.hydrated')
        .shadow()
        .find("nbly-modal[style='--modal-width: 70%;']")
        .find("span nbly-drop-down-list.hydrated")
        .shadow()
        .find('select')
    }

    communicateWaitTimeTextbox() {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-contacts.hydrated')
        .shadow()
        .find("nbly-modal[style='--modal-width: 70%;']")
        .find("span div[id='communicationWaitTimeMinutes'] input")
    }

    sendEmailCheckBox() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-contacts.hydrated')
            .shadow()
            .find("nbly-modal[style='--modal-width: 70%;']")
            .find('div[class="check-buttons"]')
            .find('button').eq(0)
    }

    sendTextCheckBox() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-contacts.hydrated')
            .shadow()
            .find("nbly-modal[style='--modal-width: 70%;']")
            .find('div[class="check-buttons"]')
            .find('button').eq(1)
    }

    createNewContactAssignmentApplyBtn() {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-contacts.hydrated')
        .shadow()
        .find("nbly-modal[style='--modal-width: 70%;']")
        .find("span div[class='button-container'] button[class='ok']")
    }

    deleteContactAssignmentIcon(bussinessHoursType)
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-contacts.hydrated')
        .shadow()
        .find(`div[id='${bussinessHoursType}'] div[class='contactTable'] table[class='assignmentDisplayTable'] tr td button font-awesome-svg`)
        .shadow()
        .find('svg[fill*="#FF0000"]')
    }

    createContactBtn() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-contacts.hydrated')
            .shadow()
            .find('button[class="button-secondary"]').contains('Create Contact')
    }

    name() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-contacts.hydrated')
            .shadow()
            .find("nbly-modal[style='--modal-width: 40%;']")
            .find("span div[id='name'] input")
    }

    selectPosition() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-contacts.hydrated')
            .shadow()
            .find("nbly-modal[style='--modal-width: 40%;']")
            .find('span')
            .find('nbly-drop-down-list.hydrated')
            .shadow()
            .find('select')
    }

    phone() {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-contacts.hydrated')
        .shadow()
        .find("nbly-modal[style='--modal-width: 40%;']")
        .find("span div[id='phone'] input")
    }

    email() {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-contacts.hydrated')
        .shadow()
        .find("nbly-modal[style='--modal-width: 40%;']")
        .find("span div[id='email'] input")
    }

    createNewContactApplyBtn() {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-contacts.hydrated')
        .shadow()
        .find("nbly-modal[style='--modal-width: 40%;']")
        .find("span div[class='button-container'] button[class='ok']")
    }

    editIcon() {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-contacts.hydrated')
        .shadow()
        .find("div[id='contactInformation'] div[class='contactTable'] table[class='contactDisplayTable'] tr td button font-awesome-svg")
        .shadow()
        .find('svg[fill*="#64DD17"]')
    }

    contactDeleteIcon() {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('franchise-web-location-contacts.hydrated')
        .shadow()
        .find("div[id='contactInformation'] div[class='contactTable'] table[class='contactDisplayTable'] tr td button font-awesome-svg")
        .shadow()
        .find('svg[fill*="#FF0000"]')
    }

    toasterMessage() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('nbly-toast-notifications.hydrated')
            .shadow()
            .find('p[class="notification-title"]')
    }

    regularHoursToggleBtn() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-contacts.hydrated')
            .shadow()
            .find('nbly-modal[style="--modal-width: 40%;"]')
            .shadow()
            .find('nbly-toggle-checkbox.hydrated')
            .shadow()
            .find('span[class="toggle-label"]').contains('Regular Hours')
    }

    afterHoursToggleBtn() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-contacts.hydrated')
            .shadow()
            .find('nbly-modal[style="--modal-width: 40%;"]')
            .shadow()
            .find('nbly-toggle-checkbox.hydrated')
            .shadow()
            .find('span[class="toggle-label"]').contains('After Hours')
    }
}

export default ContactsPage