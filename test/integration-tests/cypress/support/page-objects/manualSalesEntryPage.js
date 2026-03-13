class ManualSalesEntryPage
{
    getSelectedTab()
    {
        return cy.get('.tab-selected')
    }
    
    getFranchisorDropdown()
    {
        return cy.get('franchisor-selector.ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getFranchiseDropdown()
    {
        return cy.get('franchise-selector.ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getProccessButton()
    {
        return cy.get('button[ng-click="$ctrl.OpenWindow()"]')
    }

    getReviewLink()
    {
        return cy.get('a').contains('Review Unprocessed Entries')
    }

    getManualSalesImportTab()
    {
        return cy.get('a').contains('Manual Sales Import')
    }

    getTerminatedReportEntryTab()
    {
        return cy.get('a').contains('Terminated Report Entry')
    }

    getFranchisorDD()
    {
        return cy.xpath('//*[@id="ms-manualSalesEntry"]/div[1]/div[1]/franchisor-selector/span/span/span[1]')
    }
    getFranchiseDD()
    {
        return cy.xpath('//*[@id="ms-manualSalesEntry"]/div[1]/div[2]/franchise-selector/span/span/span[1]')
    }
    getPeriodEndDD()
    {
        return cy.xpath('//*[@id="ms-manualSalesEntry"]/div[1]/div[3]/div/span/span/span[1]')
    }
    selectFocusedDate()
    {
        return cy.get('k-item ng-scope k-state-selected k-state-focused')
    }
    getAddNewBtn()
    {
        //return cy.get('[ng-click="$ctrl.AddNewEntryDetail()"]')
        return cy.xpath('//*[@id="ms-manualSalesEntry"]/div[2]/div/div[1]/a[1]')
    }
    getDeleteButton()
    {
       // return cy.get('k-button k-button-icontext k-grid-delete')
       return cy.xpath('//a[@class="k-button k-button-icontext k-grid-delete"]')
    }
    getGrossResCell()
    {
        return cy.get('.ng-scope > [data-field="GrossResidentialSales"]')
    }
    getTotalSales()
    {
        return cy.get('td[data-field="GrossTotalSales"]')
    }
    aireServProcessButton() 
    {
        return cy.xpath('//td[contains(text(),"Aire Serv")]/parent::tr//button[text()="Process"]').first()
    }
    viewBatchReport()
    {
        return cy.get('a[href="/BatchManagement#/bm/batchId/233474"]')
    }
    getGrossResTxtBox()
    {
        return cy.get('#GrossResidentialSales')
    }
    getGrossComCell()
    {
        return cy.get('.ng-scope > [data-field="GrossCommercialSales"]')
    }
    getGrossComTxtBox()
    {
        return cy.get('#GrossCommercialSales')
    }
    getSaveButton()
    {
        //return cy.xpath('//button[text()="Save"]')
        return cy.get('#ms-manualSalesEntry > .report-controls > [ng-show="$ctrl.contract || $ctrl.selectedEntry"] > [ng-click="$ctrl.Save()"]')
    }
    getEnterNewZeeReportButton()
    {
        //return cy.xpath('//button[text()="Enter new Zee Report"]')
        return cy.get('#ms-manualSalesEntry > .report-controls > [ng-show="$ctrl.contract || $ctrl.selectedEntry"] > [ng-click="$ctrl.SaveAndClearContract()"]')
    }
    getProcessReportsButton()
    {
        //return cy.xpath('//button[text()="Process Reports..."]')
        return cy.get('#ms-manualSalesEntry > .report-controls > :nth-child(2) > .ng-isolate-scope > button')
    }
    getProcessButtons()
    {
        return cy.xpath('//td[@role="gridcell"]//button[text()="Process"]')
    }
    getViewReportBatchLink(rowMatch)
    {
        //return cy.xpath('//td[@role="gridcell"]//a[text()="View Report Batch"]')
        //return cy.xpath('//td[@role="gridcell"]//a['+rowMatch+']')
        return cy.get('tr:nth-child('+rowMatch+') > :nth-child(5) > [ng-show="dataItem.RoyaltyReportBatchId"] > a')
    }
    getProcessReportBtn()
    {
        //return cy.get(':nth-child(2) > .ng-isolate-scope > button')
        return cy.get('#ms-manualSalesEntry > .report-controls > :nth-child(2) > .ng-isolate-scope > button')
    }
    getDateDropDown()
    {
        return cy.xpath('//*[@id="ms-manualSalesEntry"]/div[1]/div[3]/div/span/span/span[1]')
    }

    getSalesTable()
    {
        return cy.get('#ms-manualSalesEntry>div:nth-child(2)>div>div:nth-child(2)>table')
    }

    getImportFranchisorDD()
    {
       // return cy.get('.k-input:visible')
        return cy.get('#franchisorSelector > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getTemplateDD()
    {
        return cy.get('.selectTemplateContainer > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getSelectFilesButton()
    {
        return cy.get('.k-dropzone > .k-button')
    }

    getDownloadTempButton()
    {
        return cy.get('#downloadTemplateBtn')
    }

    getUploadButton()
    {
        return cy.get('#uploadReportBtn')
    }

    getProcessReportsButton()
    {
        return cy.get('#processGridButtonId')
    }

    getFileNameOnSelect()
    {
        return cy.get('.k-file-name')
    }

    getuploadSuccessfullMsg()
    {
        return cy.get('.uploadReportStatusContainer')
    }

    getProcessReportsBtn()
    {
        return cy.get('#processGridButtonId').contains('Process Reports')
    }

    getProcessWindowTitle()
    {
        return cy.get('.k-window-title.k-dialog-title')
    }

    getProcessDialog()
    {
        return cy.get('#processReportDialog')
    }

    getCloseWindowButton()
    {
        return cy.get('[title="Close"]')
    }

    getFranchisorHeader()
    {
        return cy.get('th[data-field="franchisorDisplayName"]')
    }

    getFrequencyHeader()
    {
        return cy.get('th[data-field="royalPeriodFrequency"]')
    }

    getPeriodHeader()
    {
        return cy.get('th[data-field="periodEndDate"]')
    }

    getEntriesHeader()
    {
        return cy.get('th[data-field="totalEntries"]')
    }

    getTableProcessBtn()
    {
        return cy.get(':nth-child(7) > .pure-button')
    }

    getFranchisorDataField()
    {
        return cy.get('[data-field="franchisorDisplayName"] > .ng-binding')
    }

    getViewLink()
    {
        return cy.get('[ng-show="dataItem.RoyaltyReportBatchId"] > a')
    }

getFileNameTableRow()
{
    return cy.get('[data-field="fileName"] > .ng-binding')
}

getUploadErrorMsg()
{
    return cy.get('.uploadReportStatusContainer')
}

getReportFrequency()
{
    return cy.get(':nth-child(4) > .ng-binding')
}

// Methods for Errored Report Regeneration tab
getErroredReportRegenerationTab() {
    return  cy.get('a').contains('Errored Reports Regeneration')
}

getClearButton() {
    return cy.get('button').contains('Clear')
}

getBatchIdField() {
    return cy.get('label').contains('Batch ID').parent().find('input')
}

getFindButton() {
    return cy.get('button').contains('Find')
}

getSearchResults() {
    return cy.get('.k-grid-content')
}

getSearchResultRows() {
    return cy.get('.k-grid-content table tbody tr')
}

// Selectors for Errored Report Regeneration additional functionality
getBatchRadioButton(batchId) {
    return cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]')
}

getSelectionModeDropdown() {
    return cy.get('label:contains("Selection Mode")').parent().find('select')
}

getIdElement(id) {
    return cy.get('button[ng-show="dataItem.RoyaltyPeriodReportId"]')
}

getReTriggerButton() {
    return cy.get('button[ng-click="$ctrl.retriggerManualSalesEntries()"]')
}

getSuccessMessage() {
    // Return the success message element that appears after clicking RE-TRIGGER
    // Using the div with class 'k-notification-content' that contains the success message
    return cy.get('div.k-notification-content').contains('Report retriggered')
}

// Selectors for additional steps
getNewBatchIdTab() {
    // Return the new tab that opens with the new batch ID
    return cy.get('.batch-details-tab')
}

getStatusField() {
    // Return the status field element that shows the current status
    return cy.get('span[data-field="Status"]')
}

getBatchIdLink() {
    // Return the batch ID link element
    return cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]')
}

getViewReportButton() {
    // Return the View Report button
    return cy.get('button').contains('View Report')
}

getTotalFee() {
    return cy.get('td[data-field="TotalFees"]')
}

getTotalBatchSale()
{
    return cy.get('td[data-field="TotalSales"]')
}

}


export default ManualSalesEntryPage;