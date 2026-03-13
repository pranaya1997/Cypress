/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../../support/page-objects/homePage';
import SideBar from '../../../../support/page-objects/sideBar';
import FranchisorRoyaltyManagementPage from '../../../../support/page-objects/franchisorRoyaltyManagementPage';

const homePage = new HomePage();
const sideBar = new SideBar();
const franchisorRoyaltyManagementPage = new FranchisorRoyaltyManagementPage();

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
  
When('I click on Franchisor Royalty Management Option', () => {
    sideBar.getFranchisorRMMenu().click({ force: true})
});

Then('I should see the Franchisor Royalty Management Page Header', () => {
    franchisorRoyaltyManagementPage.getHeader().should('be.visible').should('contain',data.franchisorRoyaltyManagementHeader)
});

Then('All fields should be visible', () => {
    franchisorRoyaltyManagementPage.getConceptDropdown().should('be.visible')
    franchisorRoyaltyManagementPage.getFranchisorDropdown().should('be.visible')
});

after(() => {
    homePage.getUserID().click({ force: true})
    homePage.getLogoutButton().click({ force: true})
})