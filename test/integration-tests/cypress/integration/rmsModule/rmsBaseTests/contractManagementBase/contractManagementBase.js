/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../../support/page-objects/homePage';
import SideBar from '../../../../support/page-objects/sideBar';
import ContractManagementPage from '../../../../support/page-objects/contractManagementPage';

const homePage = new HomePage();
const sideBar = new SideBar();
const contractManagementPage = new ContractManagementPage();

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
  
When('I click on Contract Management Option', () => {
    sideBar.getContractMMenu().click({ force: true})
});

Then('I should see the Contract Management Page Header', () => {
    contractManagementPage.getHeader().should('be.visible').should('contain',data.contractManagementHeader)
});

Then('All fields should be visible', () => {
    contractManagementPage.getConceptDropdown().should('be.visible')
    contractManagementPage.getFranchisorDropdown().should('be.visible')
    contractManagementPage.getFranchiseDropdown().should('be.visible')
});

after(() => {
    homePage.getUserID().click({ force: true})
    homePage.getLogoutButton().click({ force: true})
})