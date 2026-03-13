/// <reference types="Cypress" />

import { When, Then, Given, And, After } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import ManualSalesEntryPage from '../../../support/page-objects/manualSalesEntryPage';

const sideBar = new SideBar();
const manualSalesEntryPage = new ManualSalesEntryPage();

let data = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('manualSalesEntryUploadingTemplatesData').then(function(jsonData)
    {
        data = jsonData
    })
});

//------------------------------------------------------------

Given('Franchisor Details for Uploading wrong file for Sales Template', () => {
    var franchisor = data.scenario1["franchisor"]

    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getRMSMenu().click())
    cy.waitUntil(() =>sideBar.getManualSalesEntryMenu().click({ force: true}).wait(2000))
    
    cy.waitUntil(() =>manualSalesEntryPage.getManualSalesImportTab().click({ force: true}).wait(1000)).then(function()
    {
        cy.selectFranchisorManualSalesImport(franchisor)
    })
});
  
Given('Franchisor Details for Uploading wrong file for Period Report Template', () => {
    var franchisor = data.scenario2["franchisor"]

    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getRMSMenu().click())
    cy.waitUntil(() =>sideBar.getManualSalesEntryMenu().click({ force: true}).wait(2000))
    
    cy.waitUntil(() =>manualSalesEntryPage.getManualSalesImportTab().click({ force: true}).wait(1000)).then(function()
    {
        cy.selectFranchisorManualSalesImport(franchisor)
    })
});

Given('Franchisor Details for Uploading valid file for Sales Template', () => {
    var franchisor = data.scenario3["franchisor"]

    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getRMSMenu().click())
    cy.waitUntil(() =>sideBar.getManualSalesEntryMenu().click({ force: true}).wait(2000))
    
    cy.waitUntil(() =>manualSalesEntryPage.getManualSalesImportTab().click({ force: true}).wait(1000)).then(function()
    {
        cy.selectFranchisorManualSalesImport(franchisor)
    })
});

Given('Franchisor Details for Uploading valid file for Period Report Template', () => {
    var franchisor = data.scenario4["franchisor"]

    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getRMSMenu().click())
    cy.waitUntil(() =>sideBar.getManualSalesEntryMenu().click({ force: true}).wait(2000))
    
    cy.waitUntil(() =>manualSalesEntryPage.getManualSalesImportTab().click({ force: true}).wait(1000)).then(function()
    {
        cy.selectFranchisorManualSalesImport(franchisor)
    })
});

//------------------------------------------------------------

And('Template Details for Sales', () => {
    var templateOption = data.salesTemplateOption

    cy.waitUntil(() =>manualSalesEntryPage.getTemplateDD().click().wait(1000))
    cy.selectOption(templateOption).click({ force: true})
});

And('Template Details for Period Report', () => {
    var templateOption = data.periodTemplateOption

    cy.waitUntil(() =>manualSalesEntryPage.getTemplateDD().click({ force: true}).wait(1000))
    cy.selectOption(templateOption).click({ force: true})
});

//------------------------------------------------------------

When('The Wrong Sales Template File is uploaded', () => {
    var fileName = data.scenario1["templateFile"]
        
    cy.newUploadBlobFile(fileName,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    manualSalesEntryPage.getUploadButton().wait(2000).click().then(function()
    {
        cy.waitUntil(() =>manualSalesEntryPage.getFileNameOnSelect().should('contain',fileName))
        cy.waitUntil(() =>manualSalesEntryPage.getFileNameTableRow().should('contain',fileName))
    })
});

When('The Wrong Period Report Template File is uploaded', () => {
    var fileName = data.scenario2["templateFile"]
        
    cy.newUploadBlobFile(fileName,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    manualSalesEntryPage.getUploadButton().wait(2000).click().then(function()
    {
        cy.waitUntil(() =>manualSalesEntryPage.getFileNameOnSelect().should('contain',fileName))
        cy.waitUntil(() =>manualSalesEntryPage.getFileNameTableRow().should('contain',fileName))
    })
});

When('The Valid Sales Template File is uploaded', () => {
    var fileName = data.scenario3["templateFile"]
        
    cy.newUploadBlobFile(fileName,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    manualSalesEntryPage.getUploadButton().wait(2000).click().then(function()
    {
        cy.waitUntil(() =>manualSalesEntryPage.getFileNameOnSelect().should('contain',fileName))
    })
});

When('The Valid Period Report Template File is uploaded', () => {
    var fileName = data.scenario4["templateFile"]
        
    cy.newUploadBlobFile(fileName,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    manualSalesEntryPage.getUploadButton().wait(2000).click().then(function()
    {
        cy.waitUntil(() =>manualSalesEntryPage.getFileNameOnSelect().should('contain',fileName))
    })
});

//------------------------------------------------------------

Then('Error message should be displayed', () => {
    var uploadErrorMsg = data.uploadErrorMsg

    cy.waitUntil(() =>manualSalesEntryPage.getUploadErrorMsg().should('contain',uploadErrorMsg))
})

Then('Success message should be displayed', () => {
    var uploadSuccessfullMsg = data.uploadSuccessfullMsg

    cy.waitUntil(() =>manualSalesEntryPage.getuploadSuccessfullMsg().should('contain',uploadSuccessfullMsg))
})