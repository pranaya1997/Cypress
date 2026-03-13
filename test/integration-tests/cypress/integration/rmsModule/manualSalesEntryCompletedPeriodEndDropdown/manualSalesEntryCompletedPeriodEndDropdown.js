/// <reference types="Cypress" />

import { When, Then, Given, And, After } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import ManualSalesEntryPage from '../../../support/page-objects/manualSalesEntryPage';
import BatchManagementPage from '../../../support/page-objects/batchManagementPage';

const sideBar = new SideBar();
const manualSalesEntryPage = new ManualSalesEntryPage();
const batchManagementPage = new BatchManagementPage();

let data = {};
var periodEndDate
var batchValue

before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('manualSalesEntryCompletedPeriodEndDropdownData').then(function(jsonData)
    {
        data = jsonData
    })
});

//--------------------------------------------

Given('Franchise Details for Sales Data', () => {
    var franchisor = data.franchisor
    var franchiseCode = data.franchiseCode

    cy.waitUntil(() =>sideBar.getMenuButton().should('be.visible').click())
    cy.waitUntil(() =>sideBar.getManualSalesEntryMenu().click({ force: true}))
    cy.selectManualFranchise(franchisor,franchiseCode)
    cy.wait(5000)
});
  
When('Period End Date Dropdown is clicked', () => {
    cy.waitUntil(() =>cy.get(':nth-child(3) > div > .k-widget > .k-dropdown-wrap > .k-select > .k-icon').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible')).then(function()
    {
        manualSalesEntryPage.getPeriodEndDD().click()
    })
});

Then('Completed Date Options should be disabled', () => {
    let count = 0

    cy.get('ul:visible').find('li').each(($item, index, $list) =>
    {
        count++
        if($item.find('span').hasClass('has-report-true'))
        {
            cy.log("count>>>"+count)
            cy.get('ul:visible>li:nth-child('+count+')>span>span').should('have.attr','ng-show','true')
            cy.log("date>>>"+$item.text())
        }
    })
})

Given('User select date from period end report',()=> {
    var periodEndYear = data.periodEndYear
    cy.wait(10000)
   // manualSalesEntryPage.getPeriodEndDD().click()
   // manualSalesEntryPage.selectFocusedDate().click()
   cy.selectPeriodEndDateByYear(periodEndYear)
})

And('User add new sales Data',()=>{
    cy.wait(1000)
    manualSalesEntryPage.getAddNewBtn().click({ force: true})
    cy.wait(1000)
    manualSalesEntryPage.getDeleteButton().should('be.visible').click({ force: true})
    manualSalesEntryPage.getAddNewBtn().click({ force: true})
    manualSalesEntryPage.getGrossResCell().click({ force: true}).type('100')
    manualSalesEntryPage.getGrossComCell().click({ force: true}).type('300')
    manualSalesEntryPage.getTotalSales().click({ force: true}).type('500')
})

When('User click on save and Process button',()=> {
    manualSalesEntryPage.getSaveButton().click()
    //manualSalesEntryPage.getProcessReportsButton().click({force: true})
    cy.wait(1000)
    cy.get(':nth-child(3) > div > .k-widget > .k-dropdown-wrap > .k-input').then(function($option)
    {
        periodEndDate = $option.text()
    }).then(function()
    {
        cy.log("periodEndDate>>>"+periodEndDate)
    }).then(function()
    {
    cy.processReports(periodEndDate).then(function()
    {
        cy.wait(1000)
        cy.get('.k-master-row > [data-field="RoyaltyReportBatchId"]') //parent
        //cy.wait(3000)

        // cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').then(function($batchValue)
        // {
        //     batchValue = $batchValue.text()
        //     cy.log("batchValue>>>>>"+batchValue)
        //     batchManagementPage.getBatchReportStatus().should('not.have.text', errorMsg)
        // })
    })
})
})


Then('User is able to see the reports in Batch management',()=> {
    var errorMsg = data.errorMessage
    cy.wait(3000)
    cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').then(function($batchValue)
        {
            batchValue = $batchValue.text()
            cy.log("batchValue>>>>>"+batchValue)
            batchManagementPage.getBatchReportStatus().should('not.have.text', errorMsg)
        })
    //manualSalesEntryPage.aireServProcessButton().click({force: true})
   // manualSalesEntryPage.viewBatchReport().should('be.visible')
   // manualSalesEntryPage.viewBatchReport().invoke('removeAttr','target').click();
})

And('Reset Batch ID', () => {
    cy.wait(3000)
    cy.deleteMonthRecord(batchValue)
});