 const HEADER_LOCATOR = 'p';
 const CONCEPT_SELECTION_LOCATOR = 'div[role="listbox"]';
 const CLICK_CONCEPT_LOCATOR = '.k-group.k-list-container.k-popup.k-reset.k-state-border-up ul[role="listbox"] > li[role="option"]';
 const DATE_LOCATOR = '//input[@id="rms_dashboard_date"]';
 const NUMBER_OF_PERIODS_LOCATOR = '//label[contains(text(),"Number")]';
 const PERIODS_RANGE_LOCATOR = 'ng-valid k-input ng-dirty ng-valid-parse ng-touched ng-not-empty';
 const SALES_VARIANCE_LOCATOR = '//a[text()="Sales Variance"]';
 const MISSING_REPORTS_LOCATOR = '//a[text()="Missing Reports"]';
 const FEE_VARIANCE_LOCATOR = '//a[text()="Fee Variance"]';
 const ADFEE_CAPS_LOCATOR = '//a[text()="Ad Fee Caps Breached"]';
 const FRANCHISOR_ID_LOCATOR = '//div[@id="salesVarianceGrid"]//table[@role="grid"]/thead[@role="rowgroup"]/tr/th[2]';
 const FRANCHISOR_NAME_LOCATOR = '//div[@id="salesVarianceGrid"]//table[@role="grid"]/thead[@role="rowgroup"]/tr/th[3]';
 const COUNT_LOCATOR = '//div[@id="salesVarianceGrid"]//table[@role="grid"]/thead[@role="rowgroup"]/tr/th[4]';
 const RES_DOCUMENTATION_LOCATOR = 'a[title="Resource Documentation"]';
 const SUBMIT_LOCATOR = '//*[@id="main"]/rms-dashboard/div/rms-dashboard-input/div/div/div[2]/button[1]';
 const RESET_LOCATOR = 'button[ng-click="$ctrl.OnReset()"]';
 const EXPAND_LOCATOR = 'div#salesVarianceGrid table[role="treegrid"] > tbody > tr:nth-of-type(1) .k-i-expand.k-icon';
 const TOTAL_COUNT_LOCATOR = 'span[ng-bind="dataItem.franchiseeReportCount"]';
 const LICENSE_NUMBER_LOCATOR = 'th[data-field="licenseNumber"]';
 const FRANCHISEE_NAME_LOCATOR = 'th[data-field="franchiseeName"]';
 const DBA_LOCATOR = 'th[data-field="doingBusinessAs"]';
 const CAL_VARIANCE_LOCATOR = 'th[data-field="variance1"]';
 const PERIOD_LOCATOR = '//a[text()="Most Recent Period"]';
 const PERIOD1_LOCATOR = '//a[text()="Most Recent Period - 1"]';
 const PERIOD2_LOCATOR = '//a[text()="Most Recent Period - 2"]';
 const PERIOD3_LOCATOR = '//a[text()="Most Recent Period - 3"]';
 const PERIOD4_LOCATOR = '//a[text()="Most Recent Period - 4"]';
 const PERIOD5_LOCATOR = '//a[text()="Most Recent Period - 5"]';
 const PAGE_LOCATOR = '(//*[text()="Page"])[1]';
 const ITEMS_LOCATOR = '(//*[@class="k-pager-sizes k-label"])[1]';
 const LICENSE_NUMBER_DATA_LOCATOR = '(//span[@ng-bind="dataItem.licenseNumber"])[1]';
 const FRANCHISEE_NAME_DATA_LOCATOR = '(//span[@ng-bind="dataItem.franchiseeName"])[1]';
 const DBA_DATA_LOCATOR = '(//span[@ng-bind="dataItem.doingBusinessAs"])[1]';
 const PERIOD1_DATA_LOCATOR = '(//td[@data-field="period1"])[1]';
 const VARIANCE_DATA_LOCATOR = '(//td[@data-field="variance1"])[1]';
 const PERIOD2_DATA_LOCATOR = '(//td[@data-field="period2"])[1]';
 const CONCEPT_ERROR_MSG_LOCATOR = '//span[contains(text(),"select a concept")]';
 const PERIODS_ERROR_MSG_LOCATOR = '//span[contains(text()," enter number of periods ")]';
 const PERIOD_INPUT_TEXT_FIELD = 'span[class="k-numeric-wrap k-state-default"]';

class RmsDashBoardPage {
    getHeader() {
        return cy.get(HEADER_LOCATOR);
    }

    getConceptSelection() {
        return cy.get(CONCEPT_SELECTION_LOCATOR);
    }

    clickConcept() {
        return cy.get(CLICK_CONCEPT_LOCATOR);
    }

    getDate() {
        return cy.xpath(DATE_LOCATOR);
    }

    getNumberOfPeriods() {
        return cy.xpath(NUMBER_OF_PERIODS_LOCATOR);
    }

    periodsRange() {
        return cy.get(PERIODS_RANGE_LOCATOR);
    }

    getSalesVariance() {
        return cy.xpath(SALES_VARIANCE_LOCATOR);
    }

    getMissingReports() {
        return cy.xpath(MISSING_REPORTS_LOCATOR);
    }

    getFeeVariance() {
        return cy.xpath(FEE_VARIANCE_LOCATOR);
    }

    getAdfeeCaps() {
        return cy.xpath(ADFEE_CAPS_LOCATOR);
    }

    getFranchisorId() {
        return cy.xpath(FRANCHISOR_ID_LOCATOR);
    }

    getFranchisorName() {
        return cy.xpath(FRANCHISOR_NAME_LOCATOR);
    }

    getCount() {
        return cy.xpath(COUNT_LOCATOR);
    }

    getResDocumentation() {
        return cy.get(RES_DOCUMENTATION_LOCATOR);
    }

    getSubmit() {
        return cy.xpath(SUBMIT_LOCATOR);
    }

    getReset() {
        return cy.get(RESET_LOCATOR);
    }

    clickExpand() {
        return cy.get(EXPAND_LOCATOR);
    }

    totalCount() {
        return cy.get(TOTAL_COUNT_LOCATOR);
    }

    getLicenseNumber() {
        return cy.get(LICENSE_NUMBER_LOCATOR);
    }

    getFranchiseeName() {
        return cy.get(FRANCHISEE_NAME_LOCATOR);
    }

    getDBA() {
        return cy.get(DBA_LOCATOR);
    }

    getCalVariance() {
        return cy.get(CAL_VARIANCE_LOCATOR);
    }

    getPeriod() {
        return cy.xpath(PERIOD_LOCATOR);
    }

    getPeriod1() {
        return cy.xpath(PERIOD1_LOCATOR);
    }

    getPeriod2() {
        return cy.xpath(PERIOD2_LOCATOR);
    }

    getPeriod3() {
        return cy.xpath(PERIOD3_LOCATOR);
    }

    getPeriod4() {
        return cy.xpath(PERIOD4_LOCATOR);
    }

    getPeriod5() {
        return cy.xpath(PERIOD5_LOCATOR);
    }

    getPage() {
        return cy.xpath(PAGE_LOCATOR);
    }

    getItems() {
        return cy.xpath(ITEMS_LOCATOR);
    }

    licenseNumberData() {
        return cy.xpath(LICENSE_NUMBER_DATA_LOCATOR);
    }

    franchiseeNameData() {
        return cy.xpath(FRANCHISEE_NAME_DATA_LOCATOR);
    }

    DBAData() {
        return cy.xpath(DBA_DATA_LOCATOR);
    }

    period1Data() {
        return cy.xpath(PERIOD1_DATA_LOCATOR);
    }

    varianceData() {
        return cy.xpath(VARIANCE_DATA_LOCATOR);
    }

    period2Data() {
        return cy.xpath(PERIOD2_DATA_LOCATOR);
    }

    conceptErrorMsg() {
        return cy.xpath(CONCEPT_ERROR_MSG_LOCATOR);
    }

    periodsErrorMsg() {
        return cy.xpath(PERIODS_ERROR_MSG_LOCATOR);
    }

    enterNumbersOfPeriods() {
        return cy.get(PERIOD_INPUT_TEXT_FIELD)
    }
}

 export default RmsDashBoardPage;
