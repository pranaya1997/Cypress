/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../../support/page-objects/homePage';
import SideBar from '../../../../support/page-objects/sideBar';
import FranchiseeManagementPage from '../../../../support/page-objects/franchiseeManagementPage';

const homePage = new HomePage();
const sideBar = new SideBar();
const franchiseeManagementPage = new FranchiseeManagementPage();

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
  
When('I click on Franchisee Management Option', () => {
    sideBar.getFranchiseeMMenu().click({ force: true})
});

Then('I should see the Franchisee Management Page Header', () => {
    franchiseeManagementPage.getHeader().should('be.visible').should('contain',data.franchiseeManagementHeader)
});

Then('All fields should be visible', () => {
    franchiseeManagementPage.getConceptDropdown().should('be.visible')
    franchiseeManagementPage.getFranchisorDropdown().should('be.visible')
    franchiseeManagementPage.getFranchiseDropdown().should('be.visible')
});

after(() => {
    homePage.getUserID().click({ force: true})
    homePage.getLogoutButton().click({ force: true})
})