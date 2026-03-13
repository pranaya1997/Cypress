
class EmployeeBiosPage {

    getEmployeeBioInputTypeField(fieldName) {
        return cy.xpath(`//label[contains(text(),'${fieldName}')]//following-sibling::input`)
    }

    getGenderDropDownField() {
        return cy.xpath("//label[normalize-space()='Gender']//following-sibling::span")
    }

    getMaritalStatusDropDownField() {
        return cy.xpath("//label[normalize-space()='Marital Status']//following-sibling::span")
    }

    setGenderDropdownFieldValue(genderType) {
        return cy.xpath(`//li[normalize-space()='${genderType}']`)
    }

    setMaritalStatusDropdownFieldValue(maritalStatus) {
        return cy.xpath(`//li[normalize-space()='${maritalStatus}']`)
    }

    getSaveButton(SaveButtonName) {
        return cy.xpath(`//button[normalize-space()='${SaveButtonName}']`)
    }

    selectCertificateInputbox() {
        return cy.xpath('(//div[@class="k-multiselect-wrap k-floatwrap"])[2]')
    }

    selectCertificateFromDropdownOption() {
        return cy.xpath('(//ul[@aria-multiselectable="true"]//li[@class="k-item ng-scope k-state-focused"])[1]')
    }

    saveCertificateDetailsButton() {
        return cy.xpath('//button[normalize-space()="Save Certificate Details"]')
    }

    getLanguageCheckBox(languageName) {
        return cy.xpath(`//div[contains(@class,'language-row')]//span[normalize-space()='${languageName}']/input`)
    }

    getEducationInfoEditButtton(EducationLevel) {
        return cy.xpath(`//td[text()='${EducationLevel}']/..//td//a[normalize-space()='Edit']`)
    }

    getInstitutionNameInputField(EducationLevel) {
        return cy.xpath(`//td[text()='${EducationLevel}']/..//td/input[@id='institutionName']`)
    }

    getCityInputField(EducationLevel) {
        return cy.xpath(`//td[text()='${EducationLevel}']/..//td/input[@id='city']`)
    }

    getStateInputField(EducationLevel) {
        return cy.xpath(`//td[text()='${EducationLevel}']/..//td/input[@id='state']`)
    }

    getUpdateEducationDetailsButton(EducationLevel) {
        return cy.xpath(`//td[text()='${EducationLevel}']/..//td/a[normalize-space()='Update']`)
    }

    getSelectEmployeeInputbox() {
        return cy.xpath("(//div[@role='listbox'])[3]")
    }

    selectEmployeeFromDropdownOptionsList() {
        return cy.xpath("//div[@class='k-animation-container'][@aria-hidden='false']//li")
    }

    getEmployeeListOption(employeeName) {
        return cy.xpath(`//li[text()='${employeeName}']`)
    }

    addEmployeeButton() {
        return cy.xpath('//button[normalize-space()="Add Employee"]')
    }

    employeeWhichAdded() {
        return cy.xpath('//div[@ng-repeat = "posEmployeeId in $ctrl.syncPosEmployeeIds track by $index"]')
    }

    getSelectPhotoButton() {
        return cy.get('employee-bios-image #uploadImages')
    }

    getcircleImageSaveButton() {
        return cy.xpath("//div[contains(@class,'circle-')]//following-sibling::div//button[text()='Save']")
    }

    getSqaureImageSaveButton() {
        return cy.xpath("//div[contains(@class,'cropper-container cropper')]/../following-sibling::div//button[normalize-space()='Save']")
    }

    getGeneratedBioData() {
        return cy.get("div[class*='generatedBioContainer']")
    }

    getFinalSaveButton() {
        return cy.xpath("//div[@class='pure-u-1-1']/button[text()='Save']")
    }

    getCloseButton() {
        return cy.xpath("//div[contains(@style,'visibility: visible; padding-top: 34px; min-width: 90px; min-height: 50px; top: 0px; left: 79.5px; z-index: 10003; opacity: 1; transform: scale(1); display: block;')]//a[@aria-label='Close']")
    }

    getEditButton(EmployeeBioDisplayName) {
        return cy.xpath(`//div[@class='all-bios']//div/p[text()='${EmployeeBioDisplayName}']//following-sibling::button[normalize-space()='Edit']`)
    }

    getEditedEmployeeBioFormCloseButton(displayName) {
        return cy.xpath(`//span[contains(text(), '${displayName}')]/following-sibling::div//a`)
    }

    getDeleteButton(EmployeeBioDisplayName) {
        return cy.xpath(`//div[@class='all-bios']//div/p[contains(text(), '${EmployeeBioDisplayName}')]//following-sibling::button[normalize-space()='X']`)
    }

    getAllEmployeeBioTileDisplayNames() {
        return cy.xpath("//div[@class='all-bios']//div//p[1]");
    }

    getEmployeeBioTile(TiledisplayName) {
        return cy.xpath(`//div[@class='all-bios']//div//p[contains(text(), '${TiledisplayName}')]`);
    }

    getInstituionTypeCheckBox(EducationLevel) {
        return cy.xpath(`//td[text()='${EducationLevel}']/..//td/input[@name='isEducationType']`)
    }

    getCreateNewBioButton() {
        return cy.xpath("//button[normalize-space()='Create New Bio']")
    }

    getWebLocationDeleteButton(WebLocationName) {
        return cy.xpath(`//span[normalize-space()='${WebLocationName}']/..//span[@title = 'delete']`)
    }

    getWebLocationListOption(WebLocationName) {
        return cy.xpath(`//li[text()='${WebLocationName}']`)
    }

    getSelectWebLocationDropdown() {
        //return cy.xpath("//div[@class='k-widget k-multiselect w-100 k-multiselect-clearable']//input[@role='listbox']")
        return cy.get('.field-wrapper > .k-widget > .k-multiselect-wrap')
    }

    // ===========================================================

    createdEmployeeBioRecords() {
        return cy.xpath('//p[@ng-if="bio.displayName"]')
    }

    getDeleteEmployeeBioRecordButton() {
        return cy.xpath('//button[@ng-click="$ctrl.DeleteEmployeeBio(bio)"]')
    }

    getGotoNextPageArrowIcon() {
        return cy.xpath("//a[@title='Go to the next page']")
    }

    getEditButton() {
        return cy.xpath("//button[@ng-disabled ='false']/../..//button[contains(@class, 'edit-button')]")
    }

    getEmployeeBioRecordDeleteButton() {
        return cy.get("button[ng-disabled ='false']")
    }

    getGotoNextPageArrowIcon() {
        return cy.xpath("//a[@title='Go to the next page']")
    }

    getCloseButtonForEmployeeBioform() {
        //return cy.xpath("//a[@aria-label='Close']")
        return cy.xpath('//div[@kendo-window="$ctrl.employeeBioWindow"]/..//a[@aria-label="Close"]')
    }

    findEmployeeBioRecord(concept) {
        return cy.xpath(`//td[text()='${concept}']/../td[contains(.,'') and @data-field='displayName']/../td[@data-field='bioDescription' and contains(.,'false')]/..//button[text()='Edit']`)
    }

    getDisplayNameField(concept, displayName) {
        return cy.xpath(`//td[text()='${concept}']/../td[contains(.,'${displayName}') and @data-field='displayName']`)
    }

    getDisplayNameField() {
        return cy.xpath("//button[@ng-disabled ='false']/../..//td[@data-field='bioDescription']")
    }

    getProfilePhotoCompleteField() {
        return cy.xpath("//button[@ng-disabled ='false']/../..//td[@data-field='profilePic']")
    }

}
export default EmployeeBiosPage