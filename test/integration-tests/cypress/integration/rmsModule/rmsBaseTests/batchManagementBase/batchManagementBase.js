/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../../support/page-objects/homePage';
import SideBar from '../../../../support/page-objects/sideBar';
import BatchManagementPage from '../../../../support/page-objects/batchManagementPage';

const homePage = new HomePage();
const sideBar = new SideBar();
const batchManagementPage = new BatchManagementPage();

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
  
When('I click on Batch Management Option', () => {
    sideBar.getBatchMMenu().click({ force: true})
});

Then('I should see the Batch Management Page Header', () => {
    batchManagementPage.getHeader().should('be.visible').should('contain',data.batchManagementHeader)
});

Then('All fields should be visible', () => {
    batchManagementPage.getSearchByDropdown().should('be.visible')
    batchManagementPage.getSearchByLabel().should('be.visible')
    batchManagementPage.getInvoiceAdjustmentsButton().should('be.visible').contains('Invoice Adjustments...')
});

after(() => {
    homePage.getUserID().click({ force: true})
    homePage.getLogoutButton().click({ force: true})
})