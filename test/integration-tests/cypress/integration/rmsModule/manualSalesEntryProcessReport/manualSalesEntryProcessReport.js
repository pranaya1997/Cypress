/// <reference types="Cypress" />

import { When, Then, Given, And, After } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import ManualSalesEntryPage from '../../../support/page-objects/manualSalesEntryPage';
import BatchManagementPage from '../../../support/page-objects/batchManagementPage';

const sideBar = new SideBar();
const manualSalesEntryPage = new ManualSalesEntryPage();
const batchManagementPage = new BatchManagementPage();

let data = {};

var viewLinkFlag = false

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('manualSalesEntryProcessReportData').then(function(jsonData)
    {
        data = jsonData
    })
});

//------------------------------------------------------------

Given('Franchisor Details', () => {
    var franchisor = data.franchisor

    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getRMSMenu().click())
    cy.waitUntil(() =>sideBar.getManualSalesEntryMenu().click({ force: true}).wait(2000))
    
    cy.waitUntil(() =>manualSalesEntryPage.getManualSalesImportTab().click().wait(1000))

    cy.waitUntil(() =>manualSalesEntryPage.getManualSalesImportTab().click().wait(1000)).then(function()
    {
        cy.selectFranchisorManualSalesImport(franchisor)
    })
});
  
And('Template Details', () => {
    var templateOption = data.templateOption

    cy.waitUntil(() =>manualSalesEntryPage.getTemplateDD().click().wait(1000))
    cy.selectOption(templateOption).click({ force: true})
});

When('The Template File is uploaded', () => {
    var fileName = data.templateFile
    var uploadSuccessfullMsg = data.uploadSuccessfullMsg
        
    cy.newUploadBlobFile(fileName,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    manualSalesEntryPage.getUploadButton().wait(2000).click().then(function()
    {
        cy.waitUntil(() => manualSalesEntryPage.getFileNameOnSelect().should('contain',fileName))
        cy.waitUntil(() =>manualSalesEntryPage.getuploadSuccessfullMsg().should('contain',uploadSuccessfullMsg))
    })
});

And('Report is Processed', () => {
    var franchisor = data.franchisor
    var processWindowElements0 = data.processWindowElements[0]
    var processWindowElements1 = data.processWindowElements[1]

    cy.waitUntil(() =>manualSalesEntryPage.getProcessReportsBtn().click().wait(2000))
    cy.waitUntil(() =>manualSalesEntryPage.getProcessWindowTitle().should('contain',processWindowElements0))
    
    manualSalesEntryPage.getProcessDialog().then(function(element)
    {
        var dialogText = element.text()
        var trimmedText = dialogText.trim()
        var result = processWindowElements1.includes(trimmedText)
        if(result==true)
        {
            cy.log(trimmedText)
        }
        else
        {
            viewLinkFlag = true
            cy.waitUntil(() =>manualSalesEntryPage.getFranchisorHeader().should('be.visible'))
            cy.waitUntil(() =>manualSalesEntryPage.getFrequencyHeader().should('be.visible'))
            cy.waitUntil(() =>manualSalesEntryPage.getPeriodHeader().should('be.visible'))
            cy.waitUntil(() =>manualSalesEntryPage.getEntriesHeader().should('be.visible'))
            cy.waitUntil(() =>manualSalesEntryPage.getTableProcessBtn().should('be.visible'))

            cy.waitUntil(() =>manualSalesEntryPage.getFranchisorDataField().should('contain',franchisor))
            manualSalesEntryPage.getTableProcessBtn().click({ force: true})
        }
    })
});

Then('Batch Report should be visible', () => {
    var franchisor = data.franchisor
    var processWindowElements3 = data.processWindowElements[3]
    var tabTitle = data.tabTitle
    
    if(viewLinkFlag==true)
    {
        cy.waitUntil(() =>manualSalesEntryPage.getViewLink().should('contain',processWindowElements3).invoke('removeAttr','target').click()).then(function()
        {
            cy.waitUntil(() =>cy.get('bm-batches.ng-isolate-scope > .ng-isolate-scope > .wrapper > img').should('not.be.visible')).then(function()
            {
                cy.waitUntil(() =>batchManagementPage.getHeader().should('contain',tabTitle))
                cy.waitUntil(() =>batchManagementPage.getSearchDropdown().should('be.visible'))

                cy.waitUntil(() =>batchManagementPage.getTableGrid().should('be.visible')).then(function()
                {
                    cy.waitUntil(() =>batchManagementPage.getBatchIDHeader().should('be.visible'))
                    cy.waitUntil(() =>batchManagementPage.getConceptHeader().should('be.visible'))
                    cy.waitUntil(() =>batchManagementPage.getFranchisorNameHeader().should('be.visible'))
                    cy.waitUntil(() =>batchManagementPage.getWeekHeader().should('be.visible'))
                    cy.waitUntil(() =>batchManagementPage.getPeriodEndDateHeader().should('be.visible'))
                    cy.waitUntil(() =>batchManagementPage.getStatusHeader().should('be.visible'))
                    cy.waitUntil(() =>batchManagementPage.getFrequencyHeader().should('be.visible'))
                    cy.waitUntil(() =>batchManagementPage.getReportCountHeader().should('be.visible'))
                    cy.waitUntil(() =>batchManagementPage.getTotalFeesHeader().should('be.visible'))
                    cy.waitUntil(() =>batchManagementPage.getTotalSalesHeader().should('be.visible'))
                    cy.waitUntil(() =>batchManagementPage.getLastAttemptedDateHeader().should('be.visible'))
                    cy.waitUntil(() =>batchManagementPage.getErrorDescriptionHeader().should('be.visible'))
                    cy.waitUntil(() =>batchManagementPage.getFranchisorName().should('contain',franchisor))
                })    
            })
        })
    }
})

//------------------------------------------------------------

after(() => {
    var batchValue

    if(viewLinkFlag==true)
    {
        cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').then(function($batchValue)
        {
            batchValue = $batchValue.text()
        }).then(function()
        {
            cy.deleteMonthRecord(batchValue)
        })
    }    
})