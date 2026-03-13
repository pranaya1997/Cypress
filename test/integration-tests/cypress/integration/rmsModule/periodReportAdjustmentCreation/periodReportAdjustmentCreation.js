import { When, Then, Given, And, After } from 'cypress-cucumber-preprocessor/steps';
import SideBar from '../../../support/page-objects/sideBar';
import PeriodManagementPage from '../../../support/page-objects/periodReportManagementPage';

const sideBar = new SideBar();
const periodManagementPage = new PeriodManagementPage();

let data = {};

before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('periodReportAdjustment').then(function(jsonData)
    {
        data = jsonData
    })
});

Given('User navigates to RMS Period Report Management Page', () => {

    sideBar.getMenuButton().click()
    sideBar.getRMSMenu().click({force:true}) 
    sideBar.getPeriodReportManagementMenu().click({ force: true}).wait(5000) 
    
    cy.waitUntil(() =>periodManagementPage.getConceptDropdown().should('be.visible'))
    cy.waitUntil(() =>periodManagementPage.getFranchisorDropdown().should('be.visible'))
    cy.waitUntil(() =>periodManagementPage.getFranchiseDropdown().should('be.visible'))
});

When('User select Franchisee Management Concept, Franchisor and Franchise from Dropdown', ()=> {
    var concept = data.concept
    var franchisor = data.franchisor
    var franchise = data.franchise
    cy.selectFranchiseeManagementDropDowns(concept,franchisor,franchise)
})

And('User select any one report',()=> {
    periodManagementPage.selectFirstReport().click();

})

And('User click on Adjustment tab',()=> {
    periodManagementPage.adjustmentTab().click();
    cy.wait(1000)
})

When('User click on New Adjustment button',()=> {
    periodManagementPage.newAdjustmentButton().click()
})

Then('User fill all details and save',()=> {
   cy.intercept('POST','https://api2-test-royaltyorchestrations.dwyergroup.com/api/royalty-period-report-adjustments').as('PeriodReportAdjustment');
    periodManagementPage.saveButton().click();
    /* periodManagementPage.adjDateRequiredMsg().should('be.visible')
    periodManagementPage.calendarIcon().click()
    periodManagementPage.selectTodayCalendarDate().click({force:true}) */
    periodManagementPage.adjDescrptnRequiredMsg().should('be.visible')
    periodManagementPage.adjFeeRequiredMsg().should('be.visible')
    
    periodManagementPage.addNewRecordButton().click()
    periodManagementPage.feeTypeDD().click()
    periodManagementPage.adFeeType().click()
    periodManagementPage.saveButton().click()
    periodManagementPage.adjFeeZeroAmountMsg().should('be.visible')
    periodManagementPage.feeAdjustmentValue('AdFee').click().focused().clear().type('100')

    periodManagementPage.addNewRecordButton().click()
    periodManagementPage.feeTypeDD().click()
    periodManagementPage.adFeeType().click()
    periodManagementPage.saveButton().click()
    periodManagementPage.feeTypeUniqueMsg().should('be.visible')

    periodManagementPage.deleteButton().click({force:true})
    periodManagementPage.addNewRecordButton().click()
    periodManagementPage.feeTypeDD().click()
    periodManagementPage.royaltyFeeType().click()
    periodManagementPage.saveButton().click()
  
    periodManagementPage.feeAdjustmentValue('RoyaltyFee').click().clear().type('-400000')
    periodManagementPage.saveButton().click()
    periodManagementPage.feeAmountMinMaxRangeMsg().should('be.visible')
    periodManagementPage.feeAdjustmentValue('RoyaltyFee').click().focused().clear().type('500001')
    periodManagementPage.saveButton().click()
    periodManagementPage.feeAmountMinMaxRangeMsg().should('be.visible')
    periodManagementPage.feeAdjustmentValue('RoyaltyFee').click().focused().clear().type('10')
    

    periodManagementPage.addNewRecordButton().click()
    periodManagementPage.feeTypeDD().click()
    periodManagementPage.tafsFeeType().click()
    periodManagementPage.saveButton().click()
    periodManagementPage.feeAdjustmentValue('TAFSFee').click().focused().clear().type('200')

    periodManagementPage.addNewRecordButton().click()
    periodManagementPage.feeTypeDD().click()
    periodManagementPage.technologyFeeType().click()
    periodManagementPage.saveButton().click()
    periodManagementPage.feeAdjustmentValue('TechnologyFee').click().focused().clear().type('300') 
    
    periodManagementPage.addDescription().type('Automation test description for adjustment')
    periodManagementPage.saveButton().click({force:true})
    cy.wait('@PeriodReportAdjustment').its('response.statusCode').should('eq', 200);
})

And('Verify Details saved in the Adjustment grid',()=> {
    periodManagementPage.newAdjustmentButton().should('be.visible')
    cy.xpath('//*[@data-role="pager"]//a[@aria-label="Go to the last page"]').click({force:true}).wait(2000)
    cy.xpath('//*[@id="adj-table"]//tr').then(rows=>{
        const index=rows.length
        cy.log(index)

    cy.VerifyAdjustmentDetails(index,3,'$10.00')
    cy.VerifyAdjustmentDetails(index,4,'$100.00')
    cy.VerifyAdjustmentDetails(index,5,'$300.00')
    cy.VerifyAdjustmentDetails(index,6,'$200.00')
        /* cy.get('#adj-table > div.k-grid-content.k-auto-scrollable > table > tbody > tr:nth-child('+index+')')
        .find('td').eq(3)
        .should('have.text','$10.00')  */
})
})

And('Verify page number is displayed',()=>{
    cy.xpath('//*[@id="adj-table"]//tr').then(rows=>{
        const index=rows.length
        cy.log(index)
        const pageNum = index-1

    cy.get('[data-role="pager"]>span').should('not.include.text','NaN')
    cy.get('[data-role="pager"]>span').contains('items')
   // cy.get('[data-role="pager"]>span').should('have.text','1 - '+pageNum+' of '+pageNum+' items')
    
})
})

