/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
import SideBar from '../../../support/page-objects/sideBar';
import FranchiseEmailsPage from '../../../support/page-objects/franchiseEmailsPage';

const homePage = new HomePage();
const sideBar = new SideBar();
const franchiseEmailsPage = new FranchiseEmailsPage();

let data = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('franchiseEmailsData').then(function(jsonData)
    {
        data = jsonData
    })
});

Given('Visible Menu Items', () => {
    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getAdministrationMenu().click())
});
  
When('I click on Franchise Emails Option', () => {
    cy.waitUntil(() =>sideBar.getFranchiseEmailsMenu().click({ force: true}))
});

Then('Header of the Page should be Valid', () => {
    cy.waitUntil(() =>franchiseEmailsPage.getHeader().should('be.visible').should('have.text', data.pageTitle))
});

Then('I should see the Title of the Page', () => {
    cy.waitUntil(() =>cy.title().should('eq', data.pageTitle))
});

Then('All the elements of the page should be visible', () => {
    cy.waitUntil(() =>franchiseEmailsPage.getCreateButton().should('be.visible'))
    cy.waitUntil(() =>franchiseEmailsPage.getTableID().should('be.visible'))
    cy.waitUntil(() =>franchiseEmailsPage.getTableType().should('be.visible'))
    cy.waitUntil(() =>franchiseEmailsPage.getTableConcept().should('be.visible'))
    cy.waitUntil(() =>franchiseEmailsPage.getTableFranchise().should('be.visible'))
    cy.waitUntil(() =>franchiseEmailsPage.getTableEmail().should('be.visible'))
    cy.waitUntil(() =>franchiseEmailsPage.getTableDescription().should('be.visible'))
    cy.waitUntil(() =>franchiseEmailsPage.getTableBCC().should('be.visible'))
});

And('Use BCC filter', () => {
    cy.waitUntil(() =>franchiseEmailsPage.getBCCFilter().click().wait(2000))
    franchiseEmailsPage.getBCCfalse().check({ force: true}).should('be.checked')
    franchiseEmailsPage.apply().click({ force: true}).wait(3000)
})

Then('BCC filter should display appropriate data', () => {
    cy.get('.k-grid-content').find('[data-field="SendAsBCC"]').each(($el, index, $list) =>
    {
        var tempText = $el.text()
        var trimmedText = tempText.trim()
        expect(trimmedText).to.equal(data.BCCFilter)
    })
})

//-------------------------------------------------------------------

after(() => {
    homePage.getUserID().click({ force: true})
    homePage.getLogoutButton().click({ force: true})
})