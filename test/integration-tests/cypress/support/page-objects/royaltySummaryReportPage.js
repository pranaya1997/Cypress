class RoyaltySummaryReportPage {
    // Selectors for the report form
    getFranchiseDropdown() {
        // Target the hidden select element with kendo attributes
        return cy.get('select[kendo-drop-down-list][data-role="dropdownlist"]');
    }

    getFranchiseDropdownWrapper() {
        // Target the visible dropdown wrapper for interaction - use first() to ensure only one element
        return cy.get('.k-dropdown-wrap').first();
    }

    getYearDropdown() {
        // Target the hidden year select element with kendo attributes.
        return cy.get('select[kendo-drop-down-list][data-role="dropdownlist"]').eq(1);
    }

    getYearDropdownWrapper() {
        // Target the visible year dropdown wrapper for interaction - use eq(1) to get the second dropdown
        // Make sure we're only getting one element
        return cy.get('.k-dropdown-wrap').eq(1);
    }

    getRunReportButton() {
        return cy.get('button:contains("Run Report"), input[type="submit"][value="Run Report"], button.run-report');
    }
    

    // Selectors for the report content
    getReportContainer() {
        return cy.get('.report-container, .report-content, #report-content');
    }

    getReportTable() {
        return cy.get('table.royalty-summary-table, table.report-table, .report-data table');
    }

    getReportTitle() {
        return cy.get('h1:contains("Royalty Summary"), .report-title:contains("Royalty Summary")');
    }

    getReportHeader() {
        return cy.get('.report-header, .report-info');
    }

    getReportContent() {
        return cy.get('.report-content, .report-body');
    }

    getErrorMessage() {
        return cy.get('.error-message, .alert-danger, .error-notification');
    }

    getLoadingIndicator() {
    return cy.get('.loading-indicator, .spinner, .loading');
}

    getFranchiseCodeFromReportContent(franchiseCode){
        // Use a more flexible selector that looks for the text anywhere in the report container
        // and increase the timeout to 60 seconds
        return cy.xpath(`//div[starts-with(@id, "VisibleReportContentReportViewer")]//span[normalize-space(text())="${franchiseCode}"]`, { timeout: 60000 })
    }
    getExistanceOfTotalCellFromReportContent(){
        return cy.xpath('//*[contains(@id, "VisibleReportContentReportViewer")]//*[text()="Total"]', { timeout: 60000 })
    }
    getYearFromReportContent(year){
        // Use template literals to safely handle the year value
        return cy.xpath(`//*[contains(@id, "VisibleReportContentReportViewer")]//table//tr//div/span[contains(text(),'Royalty YTD Summary')]/../*[contains(text(), "${year}")]`, { timeout: 60000 })
}

}

export default RoyaltySummaryReportPage;
