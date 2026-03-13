class FinanceIntegrationImportsPage{
    
    getFinanceIntegrationImportsTab(){
        return cy.contains('Finance Integration Imports')
    }

    getFinanceInvoiceSourceTypeDD(){
        return cy.get('.financeIntegrationImportDashboardInputContainer > .rpm-card > .pure-form > fieldset > .pure-g > .pure-u-1 > .k-widget > .k-dropdown-wrap > .k-input')
    }

    getFinanceInvoiceSourceTypeList(){
        return cy.get('.k-animation-container > #financeintegrationDashboard_companyDropdownId-list')
    }

    getSelectFilesBtn(){
        return cy.get('#uploadReport')
    }

    getFileName(){
        return cy.get('.k-file-name')
    }

    getUploadBtn(){
        return cy.get('div[style="text-align: right; margin-top: 10px;"] > button[class="pure-button financeIntegrationDashboardSubmitBtn ng-isolate-scope"]')
    }

    getErrorMessageHeader1(){
        return cy.get('th[data-field="rowNumber"]')
    }

    getErrorMessageHeader2(){
        return cy.get('th[data-field="propertyName"]')
    }

    getErrorMessageHeader3(){
        return cy.get('th[data-field="errorMessage"]')
    }

    getErrorMessageRNoValue(){
        return cy.get("td[data-field='rowNumber'] > .ng-binding")
    }

    getErrorMessageColumnNameValue(){
        return cy.get("span[ng-bind='dataItem.propertyName']")
    }

    getErrorMessageValue(){
        return cy.get("span[ng-bind='dataItem.errorMessage']")
    }

    getStatgingTableHeaderRow(){
        return cy.get("#rp-table").find('thead tr')
    }
    
    getPageLoadingImg(){
        return cy.get('finance-integration-import-dashboard-input img[src="/Content/css/images/icons/loading-gears.gif"]')
    }

}

export default FinanceIntegrationImportsPage;