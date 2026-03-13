 const HEADER_LOCATOR = '.financeIntegrationDashboardHeader';
 const USER_DROPDOWN_LOCATOR = '.usersDropdownContainer > .k-widget > .k-dropdown-wrap > .k-input';
 const SOURCE_DROPDOWN_LOCATOR = '.applicationSourceDropdownContainer > .k-widget > .k-dropdown-wrap > .k-input';
 const COMPANY_DROPDOWN_LOCATOR = '//span[contains(text(),"Select Company")]';
 const FROM_DATE_LOCATOR = '#financeintegrationDashboard_dateFromId';
 const TO_DATE_LOCATOR = '#financeintegrationDashboard_dateToId';
 const SUBMIT_BUTTON_LOCATOR = 'button[type="submit"]';
 const REFRESH_BUTTON_LOCATOR = 'finance-integration-dashboard-grid button[class="financeIntegrationDashboard_refreshBtn"]';
 const HEADERS_LOCATOR = '//a[normalize-space()="FinanceBatchId"]';
 const PROCESS_STATUS_LOCATOR = '//a[normalize-space()="Process Status"]';
 const PROCESSED_DATE_TIME_LOCATOR = '//a[normalize-space()="Processed Date Time"]';
 const CREATED_DATE_TIME_LOCATOR = '//a[normalize-space()="Created Date Time"]';
 const CREATE_USER_LOCATOR = '//a[normalize-space()="Created By User"]';
 const RESEND_BATCH_BUTTON_LOCATOR = 'section button:nth-child(1)';
 const RESEND_BUTTON_LOCATOR = 'button[ng-click="$ctrl.ResendFinanceInvoices()"]';
 const DATE_FROM_LOCATOR = 'span[aria-controls="financeintegrationDashboard_dateFromId_dateview"] span[class="k-icon k-i-calendar"]';
 const CLICK_YEAR_LOCATOR = 'a[aria-label="Previous"] span[class="k-icon k-i-arrow-60-left"]';
 const CLICK_MONTH_LOCATOR = 'td[class="k-state-hover"] a[class="k-link"]';
 const SELECT_FILE_BUTTON = 'k-button k-upload-button';
 const UPLOAD_BUTTON = 'pure-button financeIntegrationDashboardSubmitBtn';
 const SELECT_SOURCE_TYPE_DD = 'k-dropdown-wrap k-state-default k-state-focused';
 const GET_APPLNSRC_LIST = '#financeintegrationDashboard_applicationSourceDropdownId-list>.k-list-scroller>ul>li';

class FinanceIntegrationDashboardPage {
    getHeader() {
        return cy.get(HEADER_LOCATOR);
    }

    getUserDropdown() {
        return cy.get(USER_DROPDOWN_LOCATOR);
    }

    getSourceDropdown() {
        return cy.get(SOURCE_DROPDOWN_LOCATOR);
    }

    getCompanyDropdown() {
        return cy.xpath(COMPANY_DROPDOWN_LOCATOR);
    }

    getFromDate() {
        return cy.get(FROM_DATE_LOCATOR);
    }

    getTODate() {
        return cy.get(TO_DATE_LOCATOR);
    }

    getSubmitButton() {
        return cy.get(SUBMIT_BUTTON_LOCATOR);
    }

    getRefreshButton() {
        return cy.get(REFRESH_BUTTON_LOCATOR);
    }

    getHeaders() {
        return cy.xpath(HEADERS_LOCATOR);
    }

    getProcessStatus() {
        return cy.xpath(PROCESS_STATUS_LOCATOR);
    }

    getProcessedDateTIme() {
        return cy.xpath(PROCESSED_DATE_TIME_LOCATOR);
    }

    getCreatedDatetime() {
        return cy.xpath(CREATED_DATE_TIME_LOCATOR);
    }

    getCreateUser() {
        return cy.xpath(CREATE_USER_LOCATOR);
    }

    getResendBatchButton() {
        return cy.get(RESEND_BATCH_BUTTON_LOCATOR);
    }

    getResendButton() {
        return cy.get(RESEND_BUTTON_LOCATOR);
    }

    dateFrom() {
        return cy.get(DATE_FROM_LOCATOR);
    }

    clickYear() {
        return cy.get(CLICK_YEAR_LOCATOR);
    }

    clickMonth() {
        return cy.get(CLICK_MONTH_LOCATOR);
    }

    selectFileButton() {
        return cy.get(SELECT_FILE_BUTTON)
    }

    uploadButton() {
        return cy.get(UPLOAD_BUTTON).last()
    }

    selectSourceTypeDropdown() {
        return cy.get(SELECT_SOURCE_TYPE_DD)
    }
    
    getApplicationSourceList() {
        return cy.get(GET_APPLNSRC_LIST)
    }

    getSubmitButtton(){
        return cy.get('fieldset>button[type="submit"]')
    }

    getExpandBatchResults(){
        return cy.get('table[role="treegrid"]>tbody>tr:nth-child(1)>td:nth-child(1)')
    }

    getResultsGridColumnNames(){
        return cy.get('div[kendo-grid="$ctrl.financeIntegrationInvoiceGrid[dataItem.uid]"]>div>div>table[role="grid"]>thead>tr')
    }

    getFinanceIntegrationDashboardTab(){
        return cy.get('.rms-navbar > :nth-child(1) > .ng-binding')
    }

    getCreatedByUserDDTextbox(){
        return cy.get('#financeintegrationDashboard_usersDropdownId-list > span > input')
    }

    getFromDateCalenderIcon(){
        return cy.get('#financeintegrationDashboard_dateFromId+span>span[class="k-icon k-i-calendar"]')
    }

    selectFromDate(){
       return cy.get('a[data-value="2025/0/1"]')
       //return cy.get('a[data-value="'+myDate+'"]')
    }

    getToDateCalenderIcon(){
        return cy.get('#financeintegrationDashboard_dateToId+span>span[class="k-icon k-i-calendar"]')
    }

    selectToDate(myDate){
        //return cy.get('div[class="k-animation-container"]+div a[data-value="2024/2/5"]')
        return cy.get('div[class="k-animation-container"]+div a[data-value="'+myDate+'"]')
    }

    selectCurrentmonth(){
        return cy.get('a.k-link.k-nav-fast')
    }

    selectRequiredmonth(reqMonth){
       // return cy.xpath(SELECT_REQUIRED_MONTH)
        return cy.xpath('//*[@class="k-calendar-view"]//a[text()="'+reqMonth+'"]')
    }
    
}

 export default FinanceIntegrationDashboardPage;
