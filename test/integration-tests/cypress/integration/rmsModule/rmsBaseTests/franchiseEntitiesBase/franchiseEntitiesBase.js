/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../../support/page-objects/homePage';
import SideBar from '../../../../support/page-objects/sideBar';
import FranchiseEntitiesPage from '../../../../support/page-objects/franchiseEntitiesPage';

const homePage = new HomePage();
const sideBar = new SideBar();
const franchiseEntitiesPage = new FranchiseEntitiesPage();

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
  
When('I click on Franchise Entities Option', () => {
    sideBar.getFranchiseEntitiesMenu().click({ force: true})
});

Then('All fields should be visible', () => {
    franchiseEntitiesPage.getConceptDropdown().should('be.visible')
    franchiseEntitiesPage.getEntityDropdown().should('be.visible')
});

after(() => {
    homePage.getUserID().click({ force: true})
    homePage.getLogoutButton().click({ force: true})
})