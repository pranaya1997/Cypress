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


Given('Navigates to Batch Management page and filter by a batch id with Zero Total Fee',()=>{
    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getRMSMenu().click())
    cy.waitUntil(() =>sideBar.getBatchMMenu().click({ force: true})).wait(2000)

    //Search by Batch ID
    cy.searchByBatchId(data.batchID_ZeroFee)
    
});

Given('Navigates to Batch Management page and filter by a batch id with Zero and Non Zero Total Fee',()=>{
    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getRMSMenu().click())
    cy.waitUntil(() =>sideBar.getBatchMMenu().click({ force: true})).wait(2000)

    //Search by Batch ID
    cy.searchByBatchId(data.batchID_NonZeroFee)
    
});


When('Send Email For Selected batch', () => {
    cy.sendEmailForSelectedBatch(data.draftDate)

})

When('Send Email For Selected ReportId', () => {
    cy.sendEmailForSelectedReportID(data.draftDate)

})

Then('An alert should be shown with the message {string}', (expectedMessage) => {
  cy.on('window:alert', (alertText) => {
    expect(alertText).to.include(expectedMessage);
  });
});

Then('No alert should be shown', () => {
  // Listen for window alert — fail the test if triggered
  cy.on('window:alert', (text) => {
    throw new Error(`Unexpected alert: ${text}`);
  });
});

