class BatchManagementPage
{
    getHeader()
    {
        return cy.get('h2')
    }

    getSearchByDropdown()
    {
        //return cy.get('[style="margin: 10px 0; width: 100%;"] > .ng-pristine')
        return cy.get('#rpm-body > div > div > div:nth-child(4) > select')
    }
    getSearchByLabel()
    {
        return cy.get('#rpm-body > div > div > div:nth-child(4) > label')
    }
    getInvoiceAdjustmentsButton()
    {
        return cy.get('#rpm-body > div > div > div:nth-child(4) > bm-invoice-adjustments > button');
    }

    getBatchIdButton()
    {
        //return cy.xpath('//td[@data-field="RoyaltyReportBatchId"]//button[@ng-show="dataItem.RoyaltyReportBatchId"]')
        return cy.get('[data-field="RoyaltyReportBatchId"] > .pure-button')
    }
    getPeriodIdButton()
    {
        return cy.get('[data-field="RoyaltyPeriodReportId"] button')
    }
    getBatchReportStatus()
    {
	    return cy.xpath('//td[@data-field="RoyaltyReportBatchStatus.Description"]')
    }
    getSelectedBatchReportStatus()
    {
	    //return cy.xpath('//div[@ng-show="$ctrl.selectedBatches && $ctrl.selectedBatches.length"]//td[@data-field="RoyaltyPeriodReportStatus.Description"]')
        return cy.xpath('//td[@data-field="RoyaltyPeriodReportStatus.Description"]')
    }
    getTableGrid()
    {
        return cy.get('div[class="k-grid k-widget k-grid-display-block"]')
    }

    getBatchIDHeader()
    {
        return cy.get('th[data-title="Batch ID"]')
    }

    getConceptHeader()
    {
        return cy.get('th[data-title="Concept"]')
    }

    getFranchisorNameHeader()
    {
        return cy.get('th[data-title="Franchisor Name"]')
    }

    getWeekHeader()
    {
        return cy.get('th[data-title="Week"]')
    }

    getPeriodEndDateHeader()
    {
        return cy.get('th[data-title="Period End Date"]')
    }

    getStatusHeader()
    {
        return cy.get('th[data-title="Status"]')
    }

    getFrequencyHeader()
    {
        return cy.get('th[data-title="Frequency"]')
    }

    getReportCountHeader()
    {
        return cy.get('th[data-title="Report Count"]')
    }

    getTotalFeesHeader()
    {
        return cy.get('th[data-title="Total Fees"]')
    }

    getTotalSalesHeader()
    {
        return cy.get('th[data-title="Total Sales"]')
    }

    getLastAttemptedDateHeader()
    {
        return cy.get('th[data-title="Last Attempted Date"]')
    }

    getErrorDescriptionHeader()
    {
        return cy.get('th[data-title="Error Description"]')
    }

    getFranchisorName()
    {
        return cy.get('td[data-field="Franchisor.DisplayName"]')
    }

    getSearchDropdown()
    {
        return cy.get('select')
    }

    getBatchIDTextbox(){
       // return cy.get('input[ng-model="$ctrl.searchBatchId"]')

       return cy.xpath('//input[@ng-model="$ctrl.searchBatchIds"]')
    }

    getSearchButton(){
        //return cy.get('button[ng-click="$ctrl.FindBatch($ctrl.searchBatchId)"]')
        return cy.xpath('//button[contains(text(),"Search")]')
    }

    getbatchtgrid(){
        return cy.get('bm-batches.ng-isolate-scope > .k-grid')
    }

    getStatusOfBatch(){
        return cy.get('.k-master-row > [data-field="RoyaltyReportBatchStatus.Description"]')
    }

    getStatusOfPeriodReport(){
        return cy.get('td[data-field="RoyaltyPeriodReportStatus.Description"]')
    }

    getExpandBatch(){
        return cy.get('.k-master-row>td:nth-child(1)')
    }

    getRESETButton(){
        return cy.get('.k-detail-cell > :nth-child(1) > div > .pure-button')
    }

    getResetBatchPopupTitle(){
        return cy.xpath("//span[contains(text(),'Reset Royalty Batch')]")
    }

    getSetBatchStatusDropdown(){
        return cy.get(':nth-child(1) > .k-widget > .k-dropdown-wrap > .k-input')
        
        //[kendo-drop-down-list="$ctrl.backoutStatusDropDown"]')
    }

    getVoidlist(){
        return cy.get(".k-animation-container ul.k-list.k-reset>li")
    }

    getResetReason(){
        //return cy.get('.backout-popup > :nth-child(2) > .ng-pristine')
        return cy.get('[ng-model="$ctrl.backout.reason"]')
        
    }

    getResetVoidReason(){
        //return cy.get('.backout-popup > :nth-child(2) > .ng-pristine')
        return cy.xpath('//*[@kendo-window="$ctrl.backoutBatchWindow"]//*[@ng-model="$ctrl.backout.reason"]')
    }

    getRESETButtonOnPopup(){
        return cy.get('[ng-click="$ctrl.BackoutBatch()"]')
    }

    getReportBatchInvoiceReversalWindowTitle(){
        return cy.xpath("//span[contains(text(),'Report Batch Invoice Reversal')]")
    }

    getPeriodReportInvoiceReversalTitle(){
        return cy.xpath("//span[contains(text(),'Period Report Invoice Reversal')]")
    }

    getReportBatchInvoiceReversal_Cancel(){
        return cy.xpath("//div[@class='invoice-popup rpm-modal']/bm-invoice-reversal/div/button[contains(text(),'Cancel')]")
    }

    getPerioReportInvoiceReversal_Cancel(){
        return cy.get('.invoice-reversal-popup > bm-invoice-reversal.ng-isolate-scope > :nth-child(4) > [ng-click="$ctrl.CancelVoidingInvoices()"]')
    }

    getReportBatchInvoiceReversal_Close(){
        return cy.get('body > div:nth-child(10) > div.k-window-titlebar > div > a.k-button.k-button-icon.k-window-action.k-flat')
    }
    
    getPeriodReportInvoiceReversal_Close(){
       // return cy.get('body > div:nth-child(9) > div.k-window-titlebar > div > a.k-button.k-button-icon.k-window-action.k-flat')
        return cy.xpath('//*[contains(@k-title,"Period Report Invoice Reversal")]/..//div[@class="k-window-actions"]/a')
    }

    getRefresh(){
        return cy.get('button.pure-button.batchManagement-period-report-gridRefresh-btn')
    }

    getBatchIdButtonInGrid(){
        return cy.get('[data-field="RoyaltyReportBatchId"] > .pure-button')
    }

    getPeriodReportgrid(){
        return cy.get('bm-period-reports>div[class="k-grid k-widget k-grid-display-block"]')
    }

    getPeriodreportBatchIDButtonInGrid(){
        return cy.get('[data-field="RoyaltyPeriodReportId"] > .pure-button >span')
    }

    getResetReportsButton(){
        return cy.get('.backout-btn')
    }

    getResetPeriodReportPopupTitle(){
        return cy.xpath("//span[contains(text(),'Reset Period Report')]")
    }

    getsetPeriodStatustoDropDown(){
        return cy.get('.backout-popup > :nth-child(3) > .k-widget > .k-dropdown-wrap > .k-select')
    }

    getReportResetButton(){
        return cy.get('button.ng-isolate-scope[ng-click="$ctrl.BackoutPeriodReports()"]')
    }

    getResetReasonForRepot(){
        return cy.get('.backout-popup > :nth-child(4) > .ng-pristine')
    }

    getReportBatchInvoiceReversal_Download(){
        return cy.get('.invoice-popup > bm-invoice-reversal.ng-isolate-scope > .k-grid > .k-grid-toolbar > button > span')
    }
    
    getRBIR_btnMarkInvoicesVoided(){
        return cy.get('.invoice-popup > bm-invoice-reversal.ng-isolate-scope > :nth-child(4) > [ng-click="$ctrl.MarkInvoicesVoided()"]')
    }
    
    getInvoiceFileBtn()
    {
        return cy.xpath('//*[@class="invoice-file-btn"]')
    }

    getInvoiceRoyaltyBatchRows()
    {
        return cy.xpath('//bm-finance-integration-invoice-grid[@on-invoices-posted="$ctrl.OnInvoicePosted()"]//*[@kendo-grid="$ctrl.invoiceGrid"]//tr')
    }

    getPopulateStagingBtn()
    {
        return cy.xpath('//*[@class="invoice-popup rpm-modal"]//button[@ng-click="$ctrl.PopulateRoyaltyBatchInStaging()"]')
    }

    getMarkAsPostedBtn()
    {
        return cy.xpath('//*[@class="invoice-popup rpm-modal"]//button[@ng-click="$ctrl.MarkInvoicesPosted()" and contains(text(),"Mark as Posted")]')
    }

    getPopulateStagingAndMarkAsVoidedBtn()
    {
        return cy.xpath('//*[@ng-click="$ctrl.MarkInvoicesVoided()" and contains(text(),"Populate Staging & Mark as Voided")]')
    }
    
    getInvoiceRoyaltyBatchCloseBtn()
    {
        return cy.xpath('//*[@kendo-window="$ctrl.invoiceWindow"]/../div//div[@class="k-window-actions"]/a')
    }

    getFranchisorDropdown()
    {
        return cy.get('concept-franchise-selector > concept-selector > span > span > span.k-select > span')
    }

    getFranchiseDropdown()
    {
        return cy.get('concept-franchise-selector > franchise-selector > span > span > span.k-select > span')
    }

    selectFranchisor(franchisorName)
    {
       //return cy.xpath('(//div[text()="Select Concept..."]/following-sibling::div//ul//li[text()="'+franchisorName+'"])[1]')
        return cy.xpath('//*[@class="k-animation-container"]//li[text()="'+franchisorName+'"]')
    }

    selectFranchise(franchiseName)
    {
       return cy.xpath('(//div[text()="Select Franchise..."]/following-sibling::div//ul//li[text()="'+franchiseName+'"])[1]')
    }

    getClearSelectionBtn()
    {
        return cy.get('bm-period-reports > div.k-grid.k-widget.k-grid-display-block > div.k-header.k-grid-toolbar.ng-scope > button')
    }

    getColumnFilter(columnName)
    {
        return cy.xpath('//*[@data-title="'+columnName+'"]//*[@class="k-grid-filter"]/span')
    }

    setFilterValue()
    {
        return cy.get('body > div.k-animation-container > form > div.k-filter-menu-container > input:nth-child(3)')
    }

    getFilterApplyBtn()
    {
        return cy.get('div.k-action-buttons > button.k-button.k-primary')
    }

    getTotalBatchRecords()
    {
        return cy.get('bm-period-reports > div.k-grid.k-widget.k-grid-display-block > div.k-grid-content.k-auto-scrollable > table >tbody >tr')
    }

    getNoResultsMessage()
    {
        return cy.get('bm-period-reports > div.k-grid.k-widget.k-grid-display-block > div.k-pager-wrap.k-grid-pager.k-widget.k-floatwrap > span.k-pager-info.k-label')
    }

    selectResetReportStatus(status)
    {
       return cy.xpath('//div[text()="Select Status..."]/following-sibling::div//ul//li[text()="'+status+'"]')
    }

    getOperatorDropdown()
    {
        return cy.get('div.k-filter-menu-container > span:nth-child(2) > span > span.k-select > span')
    }

    selectOperatorDropdown(operator)
    {
        return cy.xpath('(//*[@title="Show items with value that:"]//li[text()="'+operator+'"])[1]')
    }

    getReportStatusText()
    {
        return cy.xpath('//*[@class="k-grid-content k-auto-scrollable"]//*[@data-field="RoyaltyPeriodReportStatus.Description"]')
    }

    getPeriodEndDate()
    {
        return cy.get('.k-master-row > [data-field="RoyaltyPeriod.PeriodEndDate"]')
    }

    getSendEmailButtonForBatch()
    {
        return cy.get('.send-emails-btn')
    }

    getdraftDate()
    {
        return cy.get('[data-role="datepicker"][k-ng-model="$ctrl.emailDraftDate"]')
    }
    
    getSendEmailModalButton()
    {
        return cy.get('.button-group button').contains('Send Email')
    }
    getSendEmailButtonPeriodReportModel()
    {
       return cy.get('[ng-click="$ctrl.SendPeriodReportEmails()"]')
    }




}

export default BatchManagementPage;