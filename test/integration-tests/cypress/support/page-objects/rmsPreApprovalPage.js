class rmsPreApprovalPage{

    getHamburgerMenu(){
        return cy.xpath('//a[@id="menuLink"]')
    }
    getRoyaltyMangementSystem(){
        return cy.xpath('//a[text()="Royalty Management System"]')
    }
    getRMSApproval(){
        return cy.xpath('//a[text()="RMS Approvals"]')
    }
    getSelectConcept(){
        return cy.xpath('(//span[text()="Select Concept..."])[1]')
    }
    selectConcept(){
        return cy.get('.k-group.k-list-container.k-popup.k-reset.k-state-border-up  input[role="listbox"]')
    }
    conceptClick(){
        return cy.xpath('(//li[text()="Window Genie"])[2]')
    }
    selectFranchisor()
    {
        return cy.get('body > div:nth-child(17) > div:nth-child(1) > div:nth-child(4) > ul:nth-child(1) > li:nth-child(1)')
    }
    getSelectFranchisor(){
        return cy.xpath('(//span[text()="Select Franchisor..."])[1]')
    }
    franchisorClick()
    {
        return cy.xpath('//li[@tabindex="-1"and @class="k-item ng-scope k-state-hover"]')
    }
    getSelectPriodEndDate(){
        return cy.xpath('(//span[text()="Select Period End Date - Frequency"])[1]')
    }
    getSelectBatchId(){
        return cy.xpath('(//span[text()="Select Batch Id"])[1]')
    }
    getRejectInvoices(){
        return cy.xpath('//button[@class="pure-button rmsApprovalRejectBtn ng-isolate-scope"]')
    }
    getRejectBatch(){
        return cy.xpath('(//button[@class="pure-button rmsPreApprovalRejectBatchBtn ng-isolate-scope"])[1]')
    }
    getApproveBatch(){
        return cy.xpath('(//button[@class="pure-button rmsPreApprovalApproveBatchBtn ng-isolate-scope"])[1]')
    }
    getSelectConcept_WindowGenie(){
        return cy.xpath('(//li[text()="Window Genie"])[2]')
    }
    getSelectFranchiser_WindowGenie(){
        return cy.xpath('(//li[text()="Window Genie"])[3]')
    }
    getSelectPeriodEndDate_WindowGenie(){
        return cy.xpath('//li[text()="02/15/2021 - Twice Monthly on 15th and last day of month"]')
    }
    getSelectBatchId_Approval(){
        return cy.xpath('//li[text()="218870 - Needs Approval"]')
    }



}
export default rmsPreApprovalPage;