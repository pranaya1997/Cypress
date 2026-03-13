/// <reference types="Cypress" />

import { When, Then, Given } from 'cypress-cucumber-preprocessor/steps';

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

When('I Enter Invalid Username', () => {
    cy.login(data.invalidUsername,Cypress.env('PASSWORD'))
});

When('I Enter Invalid Password', () => {
    cy.login(Cypress.env('USER_ID'),data.invalidPassword)
});

When('I Enter Invalid Username and Password', () => {
    cy.login(data.invalidUsername,data.invalidPassword)
});

Then('I should see the Error Message', () => {
    cy.waitUntil(() =>loginPage.getInvalidAlert().should('be.visible'))
    loginPage.getInvalidAlert().should('contain',data.invalidErrorMsg)
});