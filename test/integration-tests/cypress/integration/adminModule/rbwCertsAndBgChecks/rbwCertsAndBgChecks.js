/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
import SideBar from '../../../support/page-objects/sideBar';
import RBWCertsAndBGChecksPage from '../../../support/page-objects/rbwCertsAndBGChecksPage';

const homePage = new HomePage();
const sideBar = new SideBar();
const rbwCertsAndBGChecksPage = new RBWCertsAndBGChecksPage();

let data = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('rbwCertsAndBgChecksData').then(function(jsonData)
    {
        data = jsonData
    })
});

Given('Visible Menu Items', () => {
    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getAdministrationMenu().click())
});
  
When('I click on RBW Certs & BG Checks Option', () => {
    cy.waitUntil(() =>sideBar.getRBWAndBGMenu().click({ force: true}))
});

Then('Header of the Page should be Valid', () => {
    cy.waitUntil(() =>rbwCertsAndBGChecksPage.getHeader().should('be.visible').should('have.text', data.pageTitle))
});

Then('I should see the Title of the Page', () => {
    cy.waitUntil(() =>cy.title().should('eq', data.pageTitle))
});

Then('All the elements of the page should be visible', () => {
    cy.waitUntil(() =>rbwCertsAndBGChecksPage.getDropDown().should('be.visible'))
    cy.waitUntil(() =>rbwCertsAndBGChecksPage.getFranchiseCert().should('be.visible'))
    cy.waitUntil(() =>rbwCertsAndBGChecksPage.getAddCertButton().should('be.visible'))
    cy.waitUntil(() =>rbwCertsAndBGChecksPage.getCertTypeTableTitle().should('be.visible').contains(data.tableHeaders[0]))
    cy.waitUntil(() =>rbwCertsAndBGChecksPage.getCertTableTitle().should('be.visible').contains(data.tableHeaders[1]))
    cy.waitUntil(() =>rbwCertsAndBGChecksPage.getExpiresTableTitle().should('be.visible').contains(data.tableHeaders[2]))
    cy.waitUntil(() =>rbwCertsAndBGChecksPage.getStateTableTitle().should('be.visible').contains(data.tableHeaders[3]))
    cy.waitUntil(() =>rbwCertsAndBGChecksPage.getCountryTableTitle().should('be.visible').contains(data.tableHeaders[4]))
});

//-------------------------------------------------------------------

after(() => {
    homePage.getUserID().click({ force: true})
    homePage.getLogoutButton().click({ force: true})
})