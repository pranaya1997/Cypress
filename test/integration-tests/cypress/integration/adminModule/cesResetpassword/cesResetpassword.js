// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import CesResetPasswordPage from '../../../support/page-objects/cesResetPasswordPage';
const cesResetPasswordPage = new CesResetPasswordPage();

let data = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL'))
    cy.fixture('cesResetPasswordData').then(function (jsonData) {
        data = jsonData
    })
})

Given('User is Login to CES Page', () => {
    cesResetPasswordPage.verifyUrl().should('eq', 'Neighborly Login')
});

And('User able to see the Forget-Reset password option', () => {
    cy.waitUntil(() => cesResetPasswordPage.clickResetPasswordLink().should('be.visible'))
    cy.wait(2000)
})

Given('User clicks on Forget-Reset password button', () => {
    cesResetPasswordPage.clickResetPasswordLink().click()
})

Then('User Redirect to Neighborly password reset page', () => {
    cesResetPasswordPage.verifyUrl().should('eq', 'Neighborly Password Reset')
})

When('User enter EmailId', () => {
    cesResetPasswordPage.getUserEmail().type(data.Email)
})

And('User click on Reset Password', () => {
    cesResetPasswordPage.clickResetpassword().click()
})

Then('user should able to see the message like An email has been sent to this account', () => {
    cesResetPasswordPage.getmessage().contains('An email has been sent to this account. Please click the confirmation link within it to proceed')
})