/// <reference types="Cypress" />

import { When, Then, Given, And, After } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import FranchisorRoyaltyManagementPage from '../../../support/page-objects/franchisorRoyaltyManagementPage';

const sideBar = new SideBar();
const franchisorRoyaltyManagementPage = new FranchisorRoyaltyManagementPage();

let data = {};

var frequency
var duplicateDay

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('franchisorRoyaltyReportLoadingData').then(function(jsonData)
    {
        data = jsonData
    })
});

//--------------------------------------------

Given('Franchisor Details', () => {
    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getRMSMenu().click())
    cy.waitUntil(() =>sideBar.getFranchisorRMMenu().click({ force: true}))

    var concept = data.concept
    var franchisor = data.franchisor

    cy.waitUntil(() =>franchisorRoyaltyManagementPage.getConceptDropdown().should('be.visible'))
    cy.waitUntil(() =>franchisorRoyaltyManagementPage.getFranchisorDropdown().should('be.visible'))

    cy.getReportingPeriods(concept,franchisor)
});

When('Reporting Period is Added for Monthly Frequency', () => {
    frequency = data.frequency[0]
    var year = data.duplicateYear[0]
    duplicateDay = ""
    
    cy.addReportingPeriod(frequency,year,duplicateDay)
})

When('Reporting Period is Added for Weekly Frequency', () => {
    frequency = data.frequency[1]
    var year = data.duplicateYear[1]
    duplicateDay = data.duplicateDay
    cy.addReportingPeriod(frequency,year,duplicateDay) 
})

When('Reporting Period is Added for Annual Frequency', () => {
    frequency = data.frequency[2]
    var year = data.duplicateYear[2]
    duplicateDay = ""

    cy.addReportingPeriod(frequency,year,duplicateDay)
    
})

When('Reporting Period is Added for Twice Monthly Frequency', () => {
    frequency = data.frequency[3]
    var year = data.duplicateYear[3]
    duplicateDay = "" 

    cy.addReportingPeriod(frequency,year,duplicateDay)
})

Then('Error Message should be displayed', () => {
    var errorMsg = data.errorMsg[0]
    franchisorRoyaltyManagementPage.getErrorMsg().should('contain',errorMsg)
    cy.wait(3000)
    cy.xpath('(//*[@class="k-button k-flat k-button-icon k-window-action k-dialog-action k-dialog-close"])[3]').click({force:true}); 
})