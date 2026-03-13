class MarketingAdminPage {

    clickPhotoCategories() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="photo-categories"]')
                    .click()
                    .wait(2000)
            });
    }

    categoryNameTitle() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('div:nth-child(9) > photo-categories-tab')
            .shadow()
            .find('nbly-data-grid')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > span:nth-child(1)')
            });
    }

    formContainer() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('contact-assignments-tab')
    }

    contactAssignmentsTab() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="contact-assignments"]')
            });
    }

    selectContactAssignmentType() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('contact-assignments-tab.hydrated')
            .shadow()
            .find('select')
    }

    contactAssignmentNameTextBox() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('contact-assignments-tab.hydrated')
            .shadow()
            .find('div[class="fieldContainer"]')
            .find('input[id="displayName"]')
    }

    brandTextBox() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('contact-assignments-tab.hydrated')
        .shadow()
        .find('vaadin-multi-select-combo-box[id="comboBox"]')
        .find('input')
    }

    BrandsFromDropdown() {
        return cy.get('vaadin-multi-select-combo-box-item')
    }

    emailSubjectTextBox() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('contact-assignments-tab.hydrated')
            .shadow()
            .find('div[class="fieldContainer"]')
            .find('input[id="emailSubject"]')
    }

    emailBodyTextBox() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('contact-assignments-tab.hydrated')
            .shadow()
            .find('wysiwyg-editor[id="emailBody"]')
            .shadow()
            .find('div[class="se-wrapper-inner se-wrapper-wysiwyg sun-editor-editable"]')
    }

    createNewBtn() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('contact-assignments-tab.hydrated')
            .shadow()
            .find('button[class="saveButton"]')
    }

    updateBtn() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('contact-assignments-tab.hydrated')
            .shadow()
            .find('button[class="saveButton"]')
    }

    webLocationPushPinTab() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="webLocations"]')
            });
    }

    selectConceptInputBox() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('marketing-tab-weblocation-lat-lng.hydrated')
            .shadow()
            .find('vaadin-combo-box[id="conceptBox"]')
            .find('input')
    }

    selectWebLocationInputBox(){
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('marketing-tab-weblocation-lat-lng.hydrated')
            .shadow()
            .find('vaadin-combo-box[id="weblocationBox"]')
            .find('input')
    }

    selectConceptToggleBtn() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('marketing-tab-weblocation-lat-lng.hydrated')
            .shadow()
            .find('vaadin-combo-box#conceptBox')
            .shadow()
            .find('vaadin-input-container')
            .find('div[id="toggleButton"]')
    }

    selectWebLocationToggleBtn() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('marketing-tab-weblocation-lat-lng.hydrated')
            .shadow()
            .find('vaadin-combo-box#weblocationBox')
            .shadow()
            .find('vaadin-input-container')
            .find('div[id="toggleButton"]')
    }

    selectConceptFromDropdownOptions(){
        cy.get('body')
        .find('vaadin-combo-box-overlay')
        .shadow()
        .find('vaadin-combo-box-scroller')
        .shadow()
        .find('vaadin-combo-box-item')
        .find('div[part="content"]')
    }

    selectWebLocationFromDropdownOptions(){
        cy.get('body')
        .find('vaadin-combo-box-overlay')
        .shadow()
        .find('vaadin-combo-box-scroller')
        .shadow()
        .find('vaadin-combo-box-item')
        .find('div[part="content"]')
    }

    latitudeTextbox() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('marketing-tab-weblocation-lat-lng.hydrated')
            .shadow()
            .find('input[id="latitude"]')
    }

    longitudeTextBox() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('marketing-tab-weblocation-lat-lng.hydrated')
            .shadow()
            .find('input[id="longitude"]')
    }

    updateBtn() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow()
        .find('marketing-tab-weblocation-lat-lng.hydrated')
        .shadow()
        .find('button[class="saveButton"]')
    }

    toasterMsg() {
        return cy.get('#main > div.wide-content.content > marketing-admin-tab-strip')
        .shadow()
        .find('nbly-toast-notifications.hydrated')
        .shadow()
        .find('p[class="notification-title"]')
    }
}

export default MarketingAdminPage;