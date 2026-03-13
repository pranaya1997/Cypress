/// <reference types="Cypress" />

import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";
import SideBar from "../../../support/page-objects/sideBar";
import BatchManagementPage from "../../../support/page-objects/batchManagementPage";


const sideBar = new SideBar();
const batchManagementPage = new BatchManagementPage();
let data = {};


beforeEach(()=>{
    //Launch CES Application
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(()=>{
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })

    //Get the data from fixture folder
    cy.fixture('batchManagement').then(function(jsonData){
        data=jsonData
    })
});


Given('Navigates to Batch Management page and filter by a batch id',()=>{
    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getRMSMenu().click())
    cy.waitUntil(() =>sideBar.getBatchMMenu().click({ force: true})).wait(2000)

    //Search by Batch ID
    cy.searchByBatchId(data.batchID)
    
});


When('Reset the batch Status to Void', () => {
    cy.resetBatchStatusToVoid()

})

And('Cancel Void by Cancel button',()=>{

    batchManagementPage.getReportBatchInvoiceReversal_Cancel().click({force:true})
})

Then('Verify the Status is not changed',()=>{
    batchManagementPage.getRefresh().click({force:true})
    batchManagementPage.getStatusOfBatch().eq(0).should('have.text','Posted')
})


And('Cancel Void by Close button',()=>{

    batchManagementPage.getReportBatchInvoiceReversal_Close().click({force:true})
    
})

When('Reset the Report Status to Void', () => {
    //select a batch
    batchManagementPage.getStatusOfBatch().eq(0).should('have.text','Posted')
    batchManagementPage.getBatchIdButtonInGrid().click()
    batchManagementPage.getPeriodReportgrid().should('be.visible')

    //Select a Report and click Reset Reports
    batchManagementPage.getStatusOfPeriodReport().eq(0).should('have.text','Posted')
    batchManagementPage.getPeriodreportBatchIDButtonInGrid().click({force:true})
    batchManagementPage.getResetReportsButton().click()

    //set the status to Void
    batchManagementPage.getResetPeriodReportPopupTitle().should('be.visible').and('have.text','Reset Period Report')
    batchManagementPage.getsetPeriodStatustoDropDown().click({force: true})
    batchManagementPage.getVoidlist().click({force: true}).wait(2000)
    batchManagementPage.getResetReasonForRepot().type("Test Period Report")    
    batchManagementPage.getReportResetButton().click({force:true})
    batchManagementPage.getPeriodReportInvoiceReversalTitle().should('be.visible').and('have.text','Period Report Invoice Reversal')

})


And('Cancel Void by Cancel button on PeriodReport Invoice Reversal',()=>{

    batchManagementPage.getPerioReportInvoiceReversal_Cancel().click({force:true})
})

And('Cancel Void by Close button on PeriodReport Invoice Reversal',()=>{
    cy.wait(5000)
    batchManagementPage.getPeriodReportInvoiceReversal_Close().click({force: true})
    cy.get('.k-widget.k-state-focused > .k-window-titlebar > .k-window-actions > .k-button').click()
})

Then('Verify the Report Status is not changed',()=>{
    
    batchManagementPage.getRefresh().click({force:true}).wait(2000)
    //verify batch status
    batchManagementPage.getStatusOfBatch().eq(0).should('have.text','Posted')

    batchManagementPage.getBatchIdButtonInGrid().click({force:true})
    batchManagementPage.getPeriodReportgrid().should('be.visible')
    //Verify report status
    batchManagementPage.getStatusOfPeriodReport().eq(0).should('have.text','Posted')
})
