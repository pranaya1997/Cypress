/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
import SideBar from '../../../support/page-objects/sideBar';
import MyAccountPage from '../../../support/page-objects/myAccountPage';

const homePage = new HomePage();
const sideBar = new SideBar();
const myAccountPage = new MyAccountPage();

let data = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('myAccountData').then(function(jsonData)
    {
        data = jsonData
    })
});

Given('Visible Menu Items', () => {
    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getAdministrationMenu().click())
});
  
When('I click on My Account Option', () => {
    cy.waitUntil(() =>sideBar.getMyAccountMenu().click({ force: true}))
});

Then('Header of the Page should be Valid', () => {
    cy.waitUntil(() =>myAccountPage.getHeader().should('be.visible').should('have.text', data.pageTitle))
});

Then('I should see the Title of the Page', () => {
    cy.waitUntil(() =>cy.title().should('eq', data.pageTitle))
});

Then('All the elements of the page should be visible', () => {
    cy.waitUntil(() =>myAccountPage.getAccountLinksTitle().should('be.visible').contains(data.myAccountElements[0]))
    cy.waitUntil(() =>myAccountPage.getMapIcon().should('be.visible'))
    cy.waitUntil(() =>myAccountPage.getFindMapLink().should('be.visible').contains(data.myAccountElements[1]))
    cy.waitUntil(() =>myAccountPage.getChangePasswordLink().should('be.visible').contains(data.myAccountElements[2]))
    cy.waitUntil(() =>myAccountPage.getImgUploadTitle().should('be.visible').contains(data.myAccountElements[3]))
});

//-------------------------------------------------------------------

after(() => {
    homePage.getUserID().click({ force: true})
    homePage.getLogoutButton().click({ force: true})
})