class PeriodReportManagementPage
{
    getHeader()
    {
        return cy.get('h1')
    }

    getConceptDropdown()
    {
        return cy.get('concept-selector.ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getFranchisorDropdown()
    {
        return cy.get('franchisor-selector.ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getFranchiseDropdown()
    {
        return cy.get('franchise-selector.ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getIconArrow()
    {
        return cy.get('.k-hierarchy-cell > .k-icon')
    }
    getResetButton()
    {
        return cy.get('button').contains('Reset...')
    }
    getStatusDD()
    {
        return cy.get(':nth-child(1) > .k-widget > .k-dropdown-wrap > .k-input')
    }
    getResetTxtBox()
    {
        return cy.get('textarea:visible')
    }
    getResetFinalButton()
    {
        return cy.get('.backout-popup > :nth-child(3) > button').contains("Reset")
    }

    getRoyaltyFeesValue()
    {
       // return cy.xpath('//*[@id="main"]/period-report-sections/period-report-info-display/div/div[1]/div[5]/div[2]')
        return cy.xpath('//*[@id="rpm-body"]/period-report-sections/period-report-info-display/div/div[1]/div[5]/div[2]')
    }
    getAdFeesValue()
    {
        //return cy.xpath('//*[@id="main"]/period-report-sections/period-report-info-display/div/div[1]/div[5]/div[4]')
        return cy.xpath('//*[@id="rpm-body"]/period-report-sections/period-report-info-display/div/div[1]/div[5]/div[4]')
    }
    getTotalReportFeesValue()
    {
        //return cy.xpath('//*[@id="main"]/period-report-sections/period-report-info-display/div/div[1]/div[6]/div[2]')
        return cy.xpath('//*[@id="rpm-body"]/period-report-sections/period-report-info-display/div/div[1]/div[6]/div[2]')
    }
    getAdFeeToBePaid()
    {
        return cy.get('pr-ad-fees.ng-isolate-scope > .fee-totals > :nth-child(3) > .ng-binding')
    }
    getRoyaltyFeeToBePaid()
    {
        return cy.get('pr-royalty.ng-isolate-scope > .fee-totals > :nth-child(3) > .ng-binding')
    }

    getSalesTab()
    {
        return cy.get('.rms-navbar > :nth-child(1)')
    }
    getSalesTabResAmount()
    {
        return cy.get('[data-field="sourceResidentialGrossSalesAmount"] > div')
    }
    getSalesTabComAmount()
    {
        return cy.get('[data-field="sourceCommercialGrossSalesAmount"] > div')
    }

    getRoyaltyTab()
    {
        return cy.get('.rms-navbar > :nth-child(2)')
    }
    getRoyaltyTabTotalAmount()
    {
        return cy.get('td[data-field="actualRoyaltyFeeAmount"]')
    }

    getAdFeesTab()
    {
        return cy.get('.rms-navbar > :nth-child(3)')
    }
    getAdFeesTotalAmount()
    {
        return cy.get('td[data-field="actualAdFeeAmount"]')
    }

    getOtherFeesTab()
    {
        return cy.get('.rms-navbar > :nth-child(4)')
    }

    getOtherFeesTotalAmount()
    {
        return cy.get('td[data-field="TotalFees"]')
    }

    getPOSTransactionsTab()
    {
        return cy.get('a').contains('POS Transactions')
    }
    getPostTabRes()
    {
        return cy.get('tbody>tr>[data-field="ResidentialSales"]')
    }
    getPostTabCom()
    {
        return cy.get('tbody>tr>[data-field="CommercialSales"]')
    }

    getTotalSalesFromBatchTable()
    {
        return cy.get('.k-master-row > [data-field="TotalSales"]')
    }
    getContractWIB()
    {
       return cy.xpath('//*[@class="periodReportInfoContainer"]//div[contains(text(),"Contract Week In Business")]/following-sibling::div')
       //return cy.xpath('//*[@id="rpm-body"]/period-report-sections/period-report-info-display/div/div[1]/div[2]/div[8]')
    }

    getTechFeesValue()
    {
        //return cy.xpath('//*[@id="main"]/period-report-sections/period-report-info-display/div/div[1]/div[5]/div[6]')
        return cy.xpath('//*[@id="rpm-body"]/period-report-sections/period-report-info-display/div/div[1]/div[5]/div[6]')
    }

    selectFirstReport() {
        return cy.get('td[data-field="year"]').first()
    }

    adjustmentTab(){
        return cy.xpath('//a[text()="Adjustments"]')
    }

    newAdjustmentButton() {
        return cy.get('[ng-click="$ctrl.AddAdjustmentPopup()"]')
    }

    calendarIcon() {
        //return cy.get('k-icon k-i-calendar')
        return cy.get('span[class="k-select"]')
    }

    saveButton() {
        return cy.get('[ng-click="$ctrl.SaveAdjustments()"]')
    }

    adjDateRequiredMsg(){
        return cy.xpath('//span[@ng-bind="dataItem.errorMessage" and text()="Adjustment date is required."]')
    }

    adjDescrptnRequiredMsg(){
        return cy.xpath('//span[@ng-bind="dataItem.errorMessage" and text()="Please provide a short description of the reason for this adjustment."]')
    }

    adjFeeRequiredMsg(){
        return cy.xpath('//span[@ng-bind="dataItem.errorMessage" and text()="Please add Adjustment amount for atleast one fee type"]')
    }

    adjFeeZeroAmountMsg(){
        return cy.xpath('//span[@ng-bind="dataItem.errorMessage" and text()="Adjustment amount must be provided and cannot be equal to 0."]')
    }

    selectTodayCalendarDate() {
        return cy.get('td.k-state-focused')
    }

    addDescription() {
        return cy.get('textarea.ng-pristine')
    }
    
    addNewRecordButton(){
        return cy.get('a[class="k-button k-button-icontext k-grid-add"]')
    }

    feeTypeDD(){
        return cy.get('.k-select').last()
    }

    adFeeType(){
        return cy.get('[data-offset-index="0"]')
    }

    royaltyFeeType(){
        return cy.get('[data-offset-index="1"]')
    }

    tafsFeeType(){
        return cy.get('[data-offset-index="2"]')
    }

    technologyFeeType(){
        return cy.get('[data-offset-index="3"]')
    }

    feeTypeUniqueMsg() {
        return cy.xpath('(//span[@ng-bind="dataItem.errorMessage" and text()="Fee Type must be unique for each row."])[1]')
    }

    feeAmountMinMaxRangeMsg() {
        return cy.xpath('//span[@ng-bind="dataItem.errorMessage" and text()="Fee Adjustment must be between -500,000 and 500,000."]')
    }

    feeAdjustmentValue(feeType) {
        //return cy.get('td[data-field="feeAdjustment"]')
        return cy.xpath('//*[text()="'+feeType+'"]/following-sibling::td[@data-field="feeAdjustment"]')
    }

    deleteButton() {
        //return cy.get('k-button k-button-icontext k-grid-delete')
        return cy.xpath('(//*[contains(@kendo-grid,"addAdjustmentGrid")]//a[contains(@class,"delete")])[1]')
    }

    getSearchBatch(){
        return cy.get('#rpm-body > div > div > div:nth-child(4) > select')
    }

    getaBatchIdTextBox(){
        return cy.xpath('//input[@ng-model="$ctrl.searchBatchIds"]')
    }

    getBatchSearchBtn(){
        return cy.xpath('//button[@ng-click="$ctrl.FindBatch($ctrl.searchBatchIds)"]')
    }

    getBatchIdFromResultGrid(){
        return cy.xpath('//*[@ng-show="dataItem.RoyaltyReportBatchId"]//span')
    }

    getEntityRelationShip(entityName)
    {
        // Get the element without /text() to ensure we get all text content
        return cy.xpath('//*[@id="periodReportEntityRelationshipDataTable"]//tr[1]/td[contains(text(),"'+entityName+'")]')
    }

    getEntityTotalSales()
    {
        return cy.xpath('//*[@id="periodReportEntityRelationshipDataTable"]//tr[3]/td[1]')
    }

    getEntityLicenses()
    {
        return cy.xpath('//*[@id="periodReportEntityRelationshipDataTable"]//tr[3]/td[2]')
    }

    getEntityRelationShipType()
    {
        return cy.xpath('//*[@id="periodReportEntityRelationshipDataTable"]//tr[3]/td[3]')
    }
}

export default PeriodReportManagementPage;