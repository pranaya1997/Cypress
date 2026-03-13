/// <reference types="Cypress" />

import { When, Then, Given } from 'cypress-cucumber-preprocessor/steps';

import LoginPage from '../../../support/page-objects/loginPage';
import ForgotPasswordPage from '../../../support/page-objects/forgotPasswordPage';

const loginPage = new LoginPage();
const forgotPasswordPage = new ForgotPasswordPage();

let data = {};

before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL'))
    cy.wait(3000)
});

beforeEach(() => {
    cy.fixture('loginModuleData').then(function (jsonData) {
        data = jsonData
    })
})

When('I click on Forgot Password Link', () => {
    cy.waitUntil(() => loginPage.getForgotPasswordLink().click())
    Cypress.on('uncaught:exception', (err, runnable) => { //used to handle exception arising after the click
        return false
    })
});

Then('I should see the Title of the Page', () => {
    cy.title().should('eq', data.forgotPasswordTitle)
});

Then('All fields should be visible', () => {
    cy.waitUntil(() => forgotPasswordPage.getHeadingTxt().should('be.visible'))
    cy.waitUntil(() => forgotPasswordPage.getHeadingTxt().should('have.text', data.forgotPasswordTitle)) //have.text is used to check if the sub string is present in the main string
    cy.waitUntil(() => forgotPasswordPage.getEmailTxtBox().should('be.visible'))
    cy.waitUntil(() => forgotPasswordPage.getResetButton().should('be.visible'))
});

Then('I should be able to reset password', () => {
    forgotPasswordPage.getEmailTxtBox().type(Cypress.env('USER_ID'))
    forgotPasswordPage.getResetButton().click()
});

Then('I should be able to see confirmation message', () => {
    forgotPasswordPage.getConfirmMsgTxt().should('contain', data.confirmationMsg)
});