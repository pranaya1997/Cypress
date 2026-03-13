
class EmplyoeeBioPage {
   
    getDeleteEmployeeBioRecordButton(displayName)
    {
        return cy.xpath(`//td[text()='${displayName}']/..//button[text()='X']`)
    }
    getGotoNextPageArrowIcon()
    {
        return cy.xpath("//a[@title='Go to the next page']")
    }
    getEditButton() {
        return cy.xpath("//button[@ng-disabled ='false']/../..//button[contains(@class, 'edit-button')]")
    }
    getEmployeeBioRecordDeleteButton()
    {
        return cy.get("button[ng-disabled ='false']")
    }
    getGotoNextPageArrowIcon()
    {
        return cy.xpath("//a[@title='Go to the next page']")
    }
    getCloseButtonForEmployeeBioform()
    {
        return cy.xpath("//a[@aria-label='Close']")
    }
    findEmployeeBioRecord(concept)
    {
        return cy.xpath(`//td[text()='${concept}']/../td[contains(.,'') and @data-field='displayName']/../td[@data-field='bioDescription' and contains(.,'false')]/..//button[text()='Edit']`)
    }
    getDisplayNameField(concept,displayName)
    {
        return cy.xpath(`//td[text()='${concept}']/../td[contains(.,'${displayName}') and @data-field='displayName']`)
    }
    getDisplayNameField() {
        return cy.xpath("//button[@ng-disabled ='false']/../..//td[@data-field='bioDescription']")
    }
    getProfilePhotoCompleteField() {
        return cy.xpath("//button[@ng-disabled ='false']/../..//td[@data-field='profilePic']")
    }
    getDeleteEmployeeBioRecordButto(displayName)
    {
        return cy.xpath(`//td[text()='${displayName}']/..//button[@ng-disabled ='false']`)
    }
    

}
export default EmplyoeeBioPage