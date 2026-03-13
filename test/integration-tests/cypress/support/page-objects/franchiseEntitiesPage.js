class FranchiseEntitiesPage
{
    getHeader()
    {
        return cy.get('h1')
    }

    getConceptDropdown()
    {
        return cy.get('concept-selector.ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getEntityDropdown()
    {
        return cy.get('rms-franchise-entity-relationship-management > rms-franchise-entity-drop-down > span > span > span.k-input.ng-scope')
    }

    getEntityHeader()
    {
        return cy.get(':nth-child(2) > h1')
    }

    getSelectedTableHeader()
    {
        return cy.get('.k-link').contains('Selected')
    }

    getLicenseNumTableHeader()
    {
        return cy.get('.k-link').contains('License Number')
    }

    getStatusTableHeader()
    {
        return cy.get('.k-link').contains('Status')
    }

    getFranchiseeTableHeader()
    {
        return cy.get('.k-link').contains('Franchisee')
    }

    getFranchiseEntityHeader()
    {
        return cy.get(':nth-child(2) > h1')
    }

    getAddButton()
    {
        return cy.get('.k-grid-toolbar > div > button')
    }

    getEditButton()
    {
        return cy.get('button').contains('Edit...')
    }

    getDeleteButton()
    {
       // return cy.get('[ng-click="!$ctrl.Delete()"]')
       return cy.xpath('//*[@ng-show="$ctrl.franchiseEntityRelationshipId" and contains(text(),"Delete")]')
    }

    getLabels()
    {
        return cy.get('label')
    }

    getEntityFranchisesTableHeader(){
        return cy.get('rms-franchises-in-entity-grid div.k-grid-header table > thead')
    }

    getEntityFranchisesTableData(){
        return cy.get('rms-franchises-in-entity-grid table > tbody')
    }

    getApplicationDD()
    {
        return cy.get(':nth-child(1) > :nth-child(1) > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getEffectiveDateSelector()
    {
        return cy.get('#effectiveDatePicker')
    }

    getExpirationDateSelector()
    {
        return cy.get('#expirationDatePicker')
    }

    getRelationshipTypeDD()
    {
        return cy.get('.k-multiselect-wrap > .k-input')
    }

    getRelationshipTableDetails()
    {
        return cy.get('rms-franchise-entity-relationship-details-grid.ng-isolate-scope > .k-grid')
    }

    getSelectedButton()
    {
        return cy.get('[data-field="Selected"] > .pure-button')
    }

    getCancelButton()
    {
        return cy.get('[ng-click="!$ctrl.Cancel()"]').contains('Cancel')
    }

    getCreateButton()
    {
        return cy.get('[ng-show="!$ctrl.franchiseEntityRelationshipId"]').contains('Create')
    }

    getErrorMsg()
    {
        return cy.get('[ng-show="$ctrl.showErrorMessaage"] > .ng-binding')
    }

    getEffectiveDateCalender()
    {
        return cy.get('span[aria-controls="effectiveDatePicker_dateview"]')
    }

    getCurrentDateLink()
    {
        return cy.get('a[class="k-link k-nav-today"]')
    }

    getExpirationDateCalender()
    {
        return cy.get('span[aria-controls="expirationDatePicker_dateview"]')
    }

    getliItem(item)
    {
        return cy.xpath("//li[contains(text(),'"+item+"')]").eq(0)
    }

    getliItemWebTerritory(item)
    {
        return cy.xpath('//*[@id="selectFranchiseEntityTypeDD_listbox"]/li[text()="'+item+'"]').eq(0)
    }
    
    getCloseWindowBtn()
    {
        return cy.get('.k-window-actions > .k-button')
    }

    getDuplicateError()
    {
        return cy.get('html>body>div:nth-child(9)>div:nth-child(2)>rms-franchise-entity-relationship-editor>div:nth-child(1)>div:nth-child(3)>span')
    }

    getSelectApplicationType(item)
    {
        return cy.xpath("//li[text()='"+item+"']")
    }

    getFranchiseEntitiesTable()
    {
        return cy.xpath("//*[@id='franchiseEntityRelationshipGrid']/div[@class='k-grid-content k-auto-scrollable']/table/tbody/tr")
    }

    getSelectLicenseCheckbox(licenseNumber){
        return cy.xpath("//td[@data-field='LicenseNumber' and text()='"+licenseNumber+"']/../td[@data-field='Selected']/button")
    }

    getPrimaryRadioBtn(licenseNumber){
        return cy.xpath("//td[@data-field='LicenseNumber' and text()='"+licenseNumber+"']/../td[@data-field='IsPrimary']/button")
    }

    getEntityRelationshipHeader(){
        return cy.xpath("//h1[contains(text(),'Franchise Entity Relationship')]")
    }

    getRelationShipValue(relationshipType){
        return cy.xpath("//*[@id='selectFranchiseEntityTypeDD_listbox']/li[contains(text(),'"+relationshipType+"')]")
    }
}

export default FranchiseEntitiesPage;