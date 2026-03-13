class MeetTheTeamPage {

    meetTheTeamTab() {
        return cy.get('#main > div.wide-content.content > franchise-web-location-page')
            .shadow()
            .find('franchise-web-location-main-tab-strip')
            .shadow()
            .find('tab-strip')
            .then((item) => {
                cy.wrap(item)
                    .shadow()
                    .find('label[for="meet-the-team-tab"]')
                    });
    }

    createNewRecordButton() {
        return cy.get("button[ng-click='$ctrl.createNewMeetTheTeamRecord()']")
    }

    squareImgSaveButton() {
        return cy.xpath("//button[@ng-disabled='!$ctrl.inSquareImageEditMode']")
    }

    circleImgSaveButton() {
        return cy.xpath("//button[@ng-disabled='!$ctrl.inCircleImageEditMode']")
    }

    photoName() {
        return cy.get(':nth-child(1) > .field-wrapper > .k-textbox')
    }

    photoType() {
        return cy.xpath("//label[normalize-space()='Type']//following-sibling::span")
    }

    selectType(PhotoType) {
        return cy.xpath(`//div[contains(@class,'k-state-border-up')]//div[@class='k-list-scroller']//li[contains(text(),'${PhotoType}')]`)
    }

    type() {
        return cy.xpath("//div[contains(@class,'k-state-border-up')]//div[@class='k-list-scroller']//li")
    }

    photoDescription() {
        return cy.get('fieldset.ng-scope > .pure-g > :nth-child(4) > .field-wrapper > .k-textbox')
    }

    staffPhotoDescription() {
        return cy.get(':nth-child(5) > .field-wrapper > .k-textbox')
    }

    saveRecord() {
        return cy.xpath("//button[@id='masterSave']")
    }

    closeMeetTheTeamPage() {
        return cy.xpath('//span[text()="Meet The Team"]/..//a')
    }

    teamImage(ImageDisplayName) {
        return cy.xpath(`//div[@class = 'cardContainer']//div/p[contains(text(), '${ImageDisplayName}')]`)
    }

    editButton(ImageDisplayName) {
        return cy.xpath(`//div[@class = 'cardContainer']//div/p[text()='${ImageDisplayName}']/following-sibling::div/button[normalize-space()='Edit']`)
    }

    editPhotoName() {
        return cy.xpath("//input[@class='k-textbox ng-pristine ng-untouched ng-valid ng-not-empty ng-valid-required']")
    }

    editPhotoDescription() {
        return cy.xpath("//textarea[@class='k-textbox ng-pristine ng-untouched ng-valid ng-not-empty ng-valid-required']")
    }

    deleteRecord(ImageDisplayName) {
        return cy.xpath(`//div[@class = 'cardContainer']//div/p[text()='${ImageDisplayName}']/following-sibling::div/button[normalize-space()='Delete']`)
    }

    photoTitle() {
        return cy.xpath("//input[@ng-model='$ctrl.meetTheTeamInfoDto.title']")
    }

    staffPhotoName() {
        return cy.xpath("//input[@ng-model='$ctrl.meetTheTeamInfoDto.name']")
    }

    teamOption() {
        return cy.get("span[class='k-widget k-dropdown ng-pristine ng-untouched ng-valid ng-not-empty ng-valid-required'] span[class='k-input ng-scope']")
    }

    webLocationDeleteButton(WebLocationName) {
        return cy.xpath(`//span[normalize-space()='${WebLocationName}']/..//span[@title = 'delete']`)
    }

    webLocationListOption(WebLocationName) {
        return cy.xpath(`//li[text()='${WebLocationName}']`)
    }

    webLocationDropdown() {
        return cy.xpath("//div[@class='k-widget k-multiselect w-100 k-multiselect-clearable']//input[@role='listbox']")
    }

    deleteExistingTeamImage() {
        return cy.xpath("//div[@class='meet-the-team-grid-container ng-scope']//button[2]")
    }

}
export default MeetTheTeamPage;