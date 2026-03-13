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


Given('Navigates to Batch Management page and filter by a DVW Canada batch id',()=>{
    
    cy.navigateToBatchManagement()
    cy.searchByBatchId(data.DVWCanadaBatchId)
    
});


When('Reset the batch Status to Void', () => {
    cy.resetBatchStatusToVoid()
})


Then('Verify the mapping for DVW Canada',()=>{
    cy.wait(5000)
    cy.get('bm-invoice-reversal.ng-isolate-scope >  .k-grid > .k-grid-content > table').first().find('tr td:nth-child(6)').each(($row,index,$rows)=>{
        if($row.text()=='WIZFEE'){
            cy.get('bm-invoice-reversal.ng-isolate-scope >  .k-grid > .k-grid-content > table > tbody > tr:nth-child('+(index+1)+') > td:nth-child(12)').should('have.text',"DGC")
        }
    })
    batchManagementPage.getReportBatchInvoiceReversal_Cancel().click({force:true})   
})

Given('Navigates to Batch Management page and filter by a DVW USA batch id',()=>{
    
    cy.navigateToBatchManagement()
    cy.searchByBatchId(data.DVWUSABatchId)
    
});

Then('Verify the mapping for DVW USA',()=>{
    cy.wait(5000)
    cy.get('bm-finance-integration-invoice-reversal-grid > div > div.k-grid.k-widget.k-grid-display-block >div >table').find('tr td:nth-child(6)').each(($row,index,$rows)=>{
        if($row.text()=='WIZFEE'){
            cy.get('bm-finance-integration-invoice-reversal-grid > div > div.k-grid.k-widget.k-grid-display-block >div >table > tbody > tr:nth-child('+(index+1)+') > td:nth-child(12)').should('have.text',"DVW")
        }
    })
    batchManagementPage.getReportBatchInvoiceReversal_Cancel().click({force:true})   
})


Given('Navigates to Batch Management page and filter by a FSP USA batch id',()=>{
    
    cy.navigateToBatchManagement()
    cy.searchByBatchId(data.FSPUSABatchId)
    
});

Then('Verify the mapping for FSP is FSP',()=>{
    cy.wait(5000)
    cy.get('bm-finance-integration-invoice-reversal-grid > div > div.k-grid.k-widget.k-grid-display-block > div.k-grid-content.k-auto-scrollable > table').first().find('tr td:nth-child(6)').each(($row,index,$rows)=>{
        if($row.text()=='TECH'){
            cy.get('bm-finance-integration-invoice-reversal-grid > div > div.k-grid.k-widget.k-grid-display-block > div.k-grid-content.k-auto-scrollable > table > tbody > tr:nth-child('+(index+1)+') > td:nth-child(12)').should('have.text',"FSP")
        }
    })
    batchManagementPage.getReportBatchInvoiceReversal_Cancel().click({force:true})   
})

Given('Navigates to Batch Management page and filter by a MLY batch id',()=>{
    
    cy.navigateToBatchManagement()
    cy.searchByBatchId(data.MLYUSBatchId)
    
});

Then('Verify the mapping for MLY is ZOR',()=>{
    cy.wait(5000)
    cy.get('bm-invoice-reversal.ng-isolate-scope >  .k-grid > .k-grid-content > table').first().find('tr td:nth-child(6)').each(($row,index,$rows)=>{
        if($row.text()=='TECH'){
            cy.get('bm-invoice-reversal.ng-isolate-scope >  .k-grid > .k-grid-content > table > tbody > tr:nth-child('+(index+1)+') > td:nth-child(12)').should('have.text',"ZOR")
        }
    })
    batchManagementPage.getReportBatchInvoiceReversal_Cancel().click({force:true})   
})

Given('Navigates to Batch Management page and filter by a GP source type Franchisor batch id',()=>{
    
    cy.navigateToBatchManagement()
    cy.searchByBatchId(data.GPSourceBatchId)
    
});

Then('Verify the Void or Reversal functionality for GP Source Type Franchisors',()=>{
    cy.wait(5000)
    
    batchManagementPage.getReportBatchInvoiceReversal_Download().should('exist') 
    batchManagementPage.getRBIR_btnMarkInvoicesVoided().should('exist').and('have.attr','disabled')
    batchManagementPage.getReportBatchInvoiceReversal_Cancel().click({force:true})   

})

Given('Navigates to Batch Management page and filter by a D365 source type Franchisor batch id',()=>{
    
    cy.navigateToBatchManagement()
    cy.searchByBatchId(data.D365SourceBatchId)
    
});

Then('Verify download capability is removed for D365 Franchisors',()=>{
    cy.wait(5000)
    
    batchManagementPage.getReportBatchInvoiceReversal_Download().should('not.exist') 
    batchManagementPage.getRBIR_btnMarkInvoicesVoided().should('exist').and('have.attr','enabled')
    batchManagementPage.getReportBatchInvoiceReversal_Cancel().click({force:true})   

})