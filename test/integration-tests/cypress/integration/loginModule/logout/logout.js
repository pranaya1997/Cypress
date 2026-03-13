/// <reference types="Cypress" />

import { When, Then, Given } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';

const homePage = new HomePage();

let data = {};

before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('loginModuleData').then(function(jsonData)
    {
        data = jsonData
    })
});

When('I click on Logout', () => {
    cy.waitUntil(() =>homePage.getUserID().click())
    cy.waitUntil(() =>homePage.getLogoutButton().click({ force: true}))
});

Then('I should land on Login Page', () => {
    cy.title().should('eq', data.loginTitle)
});