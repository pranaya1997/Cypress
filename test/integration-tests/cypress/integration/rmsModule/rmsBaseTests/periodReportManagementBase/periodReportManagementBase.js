/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../../support/page-objects/homePage';
import SideBar from '../../../../support/page-objects/sideBar';
import PeriodReportManagementPage from '../../../../support/page-objects/periodReportManagementPage';

const homePage = new HomePage();
const sideBar = new SideBar();
const periodReportManagementPage = new PeriodReportManagementPage();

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
  
When('I click on Period Report Management Option', () => {
    sideBar.getPeriodReportManagementMenu().click({ force: true})
});

Then('I should see the Period Report Management Page Header', () => {
    periodReportManagementPage.getHeader().should('be.visible').should('contain',data.periodReportManagementHeader)
});

Then('All fields should be visible', () => {
    periodReportManagementPage.getConceptDropdown().should('be.visible')
    periodReportManagementPage.getFranchisorDropdown().should('be.visible')
    periodReportManagementPage.getFranchiseDropdown().should('be.visible')
});

after(() => {
    homePage.getUserID().click({ force: true})
    homePage.getLogoutButton().click({ force: true})
})