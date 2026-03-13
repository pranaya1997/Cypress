/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../../support/page-objects/homePage';
import SideBar from '../../../../support/page-objects/sideBar';
import ManualSalesEntryPage from '../../../../support/page-objects/manualSalesEntryPage';

const homePage = new HomePage();
const sideBar = new SideBar();
const manualSalesEntryPage = new ManualSalesEntryPage();

let data = {};

before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('data').then(function(jsonData)
    {
        data = jsonData
    })
});

Given('Visible Menu Items', () => {
    sideBar.getMenuButton().click()   
});
  
When('I click on Manual Sales Entry Option', () => {
    sideBar.getManualSalesEntryMenu().click({ force: true})
});

Then('I should see the Manual Sales Entry Selected Tab', () => {
    manualSalesEntryPage.getSelectedTab().should('be.visible').should('contain',"Manual Sales Entry")
});

Then('All fields should be visible', () => {
    manualSalesEntryPage.getFranchisorDropdown().should('be.visible')
    manualSalesEntryPage.getFranchiseDropdown().should('be.visible')
    manualSalesEntryPage.getProccessButton().should('be.visible').should('contain',"Process Reports...")
    manualSalesEntryPage.getReviewLink().should('be.visible')
    manualSalesEntryPage.getManualSalesImportTab().should('be.visible').click().then(function()
    {
        manualSalesEntryPage.getFranchisorDropdown().should('be.visible')
    })
    // manualSalesEntryPage.getTerminatedReportEntryTab().should('be.visible').click().then(function()
    // {
    //     manualSalesEntryPage.getFranchisorDropdown().should('be.visible')
    //     manualSalesEntryPage.getFranchiseDropdown().should('be.visible')
    // })
});

after(() => {
    homePage.getUserID().click({ force: true})
    homePage.getLogoutButton().click({ force: true})
})