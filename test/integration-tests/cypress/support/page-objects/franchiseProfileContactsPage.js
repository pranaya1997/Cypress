class FranchiseProfileContactsPage
{
    getNewContactAssignmentButton(bussinessHoursType)
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().find('franchise-web-location-contacts.hydrated').shadow().find(`div[id='${bussinessHoursType}'] button`).contains('New Contact Assignment...')
    }

    createNewContactButton()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().find('franchise-web-location-contacts.hydrated').shadow().find("div[id='contactInformation'] button").contains('Create Contact')
    }
     
    getContactNameInputField()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().find('franchise-web-location-contacts.hydrated').shadow().find("nbly-modal[style='--modal-width: 40%;']").find("span div[id='name'] input")
    }

    getSelectPositionValue()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().find('franchise-web-location-contacts.hydrated').shadow().find("nbly-modal[style='--modal-width: 40%;']").find('span').find('nbly-drop-down-list.hydrated').shadow().find('select')
    }
    
    getPhoneInputField()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().find('franchise-web-location-contacts.hydrated').shadow().find("nbly-modal[style='--modal-width: 40%;']").find("span div[id='phone'] input")
    }

    getEmailInputField()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().find('franchise-web-location-contacts.hydrated').shadow().find("nbly-modal[style='--modal-width: 40%;']").find("span div[id='email'] input")
    }
   
    getContactCreationApplyButton()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().find('franchise-web-location-contacts.hydrated').shadow().find("nbly-modal[style='--modal-width: 40%;']").find("span div[class='button-container'] button[class='ok']")
    }

    getCancelButton()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().find('franchise-web-location-contacts.hydrated').shadow().find("nbly-modal[style='--modal-width: 40%;']").find("span div[class='button-container'] button[class='cancel']")
    }

    selectContactOption()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().find('franchise-web-location-contacts.hydrated').shadow().find("nbly-modal[style='--modal-width: 70%;']").find("span nbly-drop-down-list.hydrated").shadow().find('select')
    }

    getNewContactAssignmentApplyButton()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().find('franchise-web-location-contacts.hydrated').shadow().find("nbly-modal[style='--modal-width: 70%;']").find("span div[class='button-container'] button[class='ok']")
    }

    getCommunicationWaitTimeMinutesInputField()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().find('franchise-web-location-contacts.hydrated').shadow().find("nbly-modal[style='--modal-width: 70%;']").find("span div[id='communicationWaitTimeMinutes'] input")
    }

    getDeleteContactAssignmentButton(bussinessHoursType)
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().find('franchise-web-location-contacts.hydrated').shadow().find(`div[id='${bussinessHoursType}'] div[class='contactTable'] table[class='assignmentDisplayTable'] tr td button font-awesome-svg`).shadow().find('svg[fill*="#FF0000"]')
    }

    getEditContactAssignmentButton(bussinessHoursType)
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().find('franchise-web-location-contacts.hydrated').shadow().find(`div[id='${bussinessHoursType}'] div[class='contactTable'] table[class='assignmentDisplayTable'] tr td button font-awesome-svg`).shadow().find('svg[fill*="#64DD17"]')
    }

    getConatctAssignmentsTableRecords(bussinessHoursType)
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().find('franchise-web-location-contacts.hydrated').shadow().find(`div[id='${bussinessHoursType}'] div[class='contactTable'] table[class='assignmentDisplayTable'] tr`);
    }

    getContactsTableRecords()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().find('franchise-web-location-contacts.hydrated').shadow().find(`div[id='contactInformation'] div[class='contactTable'] table[class='assignmentDisplayTable'] tr`);
    }

    getAssignmentContactRecordName(bussinessHoursType,contactName)
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().find('franchise-web-location-contacts.hydrated').shadow().find(`div[id='${bussinessHoursType}'] div[class='contactTable'] table[class='assignmentDisplayTable'] tr td`).contains(contactName);
    }

    getContactRecordName(contactName)
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().find('franchise-web-location-contacts.hydrated').shadow().find(`div[id='contactInformation'] div[class='contactTable'] table[class='assignmentDisplayTable'] tr td`).contains(contactName);
    }

    getDeleteContactButton()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().find('franchise-web-location-contacts.hydrated').shadow().find("div[id='contactInformation'] div[class='contactTable'] table[class='contactDisplayTable'] tr td button font-awesome-svg").shadow().find('svg[fill*="#FF0000"]')
    }

    getEditContactButton()
    {
        return cy.get('franchise-web-location-page.hydrated')
        .shadow()
        .find('franchise-web-location-main-tab-strip')
        .shadow()
        .find('tab-strip')
        .shadow().find('franchise-web-location-contacts.hydrated').shadow().find("div[id='contactInformation'] div[class='contactTable'] table[class='contactDisplayTable'] tr td button font-awesome-svg").shadow().find('svg[fill*="#64DD17"]')
    }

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
            .find('span[slot="content"]')
            .find('nbly-toggle-checkbox.hydrated').eq(0)
            .shadow()
            .find('div[class="toggle-switch"]')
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
            .find('span[slot="content"]')
            .find('nbly-toggle-checkbox.hydrated').eq(1)
            .shadow()
            .find('div[class="toggle-switch"]')
    }

    newContactAssignmentRecordsForRegularBusinessHours() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-contacts.hydrated')
            .shadow()
            .find('div[id="regularHours"]')
            .find('div[class="contactTable"]')
            .find('tr')
    }

    newContactAssignmentRecordsForAfterHours() {
        return cy.get('franchise-web-location-page.hydrated')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .shadow()
            .find('franchise-web-location-contacts.hydrated')
            .shadow()
            .find('div[id="afterHours"]')
            .find('div[class="contactTable"]')
            .find('tr')
    }

}
export default FranchiseProfileContactsPage