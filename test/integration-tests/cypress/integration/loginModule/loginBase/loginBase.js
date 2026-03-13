/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import LoginPage from '../../../support/page-objects/loginPage';

const loginPage = new LoginPage();

let data = {};

before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL'))
    cy.fixture('loginModuleData').then(function(jsonData)
    {
        data = jsonData
    })
});

Then('I should see the Title of the Page', () => {
    cy.title().should('eq', data.loginTitle)
});

Then('All fields should be visible', () => {
    cy.waitUntil(() =>loginPage.getLogo().should('be.visible')) //check for element visibility
    cy.waitUntil(() =>loginPage.getUsernameTxtBox().should('be.visible'))   
    cy.waitUntil(() =>loginPage.getPasswordTxtBox().should('be.visible'))
    cy.waitUntil(() =>loginPage.getLoginButton().should('be.visible'))
    cy.waitUntil(() =>loginPage.getForgotPasswordLink().should('be.visible'))
    cy.waitUntil(() =>loginPage.getHelpDeskLink().should('be.visible'))
});