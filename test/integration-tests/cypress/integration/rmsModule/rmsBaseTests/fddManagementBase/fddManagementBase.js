/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../../support/page-objects/homePage';
import SideBar from '../../../../support/page-objects/sideBar';
import FDDManagementPage from '../../../../support/page-objects/fddManagementPage';

const homePage = new HomePage();
const sideBar = new SideBar();
const fddManagementPage = new FDDManagementPage();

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
  
When('I click on FDD Management Option', () => {
    sideBar.getFDDManagementMenu().click({ force: true})
});

Then('I should see the FDD Management Page Header', () => {
    fddManagementPage.getHeader().should('be.visible').should('contain',data.fddManagementHeader)
});

Then('All fields should be visible', () => {
    fddManagementPage.getConceptDropdown().should('be.visible')
    fddManagementPage.getFranchisorDropdown().should('be.visible')
});

after(() => {
    homePage.getUserID().click({ force: true})
    homePage.getLogoutButton().click({ force: true})
})