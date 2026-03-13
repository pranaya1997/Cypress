/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
import CesUpdatePasswordScreen from '../../../support/page-objects/cesUpdatePasswordScreenPage';

const homePage = new HomePage();

const cesUpdatePasswordScreenPage = new CesUpdatePasswordScreen();

let data = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
    cy.fixture('cesUpdatePasswordScreenData').then(function (jsonData) {
        data = jsonData
    })
});

Given('Click user profile at the top right', () => {
    cy.waitUntil(() => cesUpdatePasswordScreenPage.clickUserProfile().click())
    cy.wait(2000)
});

When('Click on "update password" option', () => {
    cy.waitUntil(() => cesUpdatePasswordScreenPage.updatePasswordButton().click({ force: true }))

});
And('I should be able to see the Update Password Screen', () => {

    cy.waitUntil(() => cesUpdatePasswordScreenPage.updatePasswordScreen().should('have.text', data.updatepasswordscreen))
});


Given('Click user profile at the top right', () => {
    cy.waitUntil(() => cesUpdatePasswordScreenPage.clickUserProfile().click())
    cy.wait(2000)
});

When('Click on "update password" option', () => {
    cy.waitUntil(() => cesUpdatePasswordScreenPage.updatePasswordButton().click({ force: true }))
    cy.wait(3000)
});

And('I should be able to see the Old Password Header', () => {

    cy.waitUntil(() => cesUpdatePasswordScreenPage.oldPassword().contains(data.oldpasswordheader).should('be.visible'))
    cy.wait(3000)

});

And('I should be able to see the New Password Header', () => {

    cy.waitUntil(() => cesUpdatePasswordScreenPage.newPassword().contains(data.newpasswordheader).should('be.visible'))
    cy.wait(3000)

});

And('I should be able to see the Conform Password Header', () => {

    cy.waitUntil(() => cesUpdatePasswordScreenPage.conformPassword().contains(data.conformpasswordheader).should('be.visible'))
    cy.wait(3000)

});

And('I should be able to see the Update Password button', () => {

    // cy.waitUntil(() => cesUpdatePasswordScreenPage.updatePassword().contains(data.updatepasswordbutton).should('have.text'))
    cy.waitUntil(() => cesUpdatePasswordScreenPage.updatePassword().contains(data.updatepasswordbutton).should('be.visible'))
    cy.wait(3000)

});

And('I should be able to see the Skip for now button', () => {

    cy.waitUntil(() => cesUpdatePasswordScreenPage.skipPassword().contains(data.skipfornowbutton).should('be.visible'))
    cy.wait(3000)

});

Given('Click user profile at the top right', () => {
    cy.waitUntil(() => cesUpdatePasswordScreenPage.clickUserProfile().click())
    cy.wait(2000)
});

When('Click on "update password" option', () => {
    cy.waitUntil(() => cesUpdatePasswordScreenPage.updatePasswordButton().click({ force: true }))
    cy.wait(3000)
});


// And('I should be able to see the Update Password button', () => {

//     cy.waitUntil(() => cesUpdatePasswordScreenPage.updatePassword().contains(data.updatepasswordbutton).should('have.text'))
//     cy.wait(3000)

// });

And('I should be able to see the Skip for now button', () => {

    cy.waitUntil(() => cesUpdatePasswordScreenPage.skipPassword().contains(data.skipfornowbutton).should('be.visible'))
    cy.wait(3000)

});

Given('Click user profile at the top right', () => {
    cy.waitUntil(() => cesUpdatePasswordScreenPage.clickUserProfile().click())
    cy.wait(2000)
});

When('Click on "update password" option', () => {
    cy.waitUntil(() => cesUpdatePasswordScreenPage.updatePasswordButton().click({ force: true }))
    cy.wait(3000)
});

And('Update 12 characterstic in password fields', () => {

    cy.waitUntil(() => cesUpdatePasswordScreenPage.oldPasswordUpdate().focus().type(data.oldpasswordfields))
    cy.wait(2000)
    cy.waitUntil(() => cesUpdatePasswordScreenPage.newPasswordUpdate().type(data.newpasswordfields))
    cy.waitUntil(() => cesUpdatePasswordScreenPage.conformPasswordUpdate().type(data.conformpasswordfields))
    cy.wait(3000)

});

And('Click on update password option', () => {

    cy.waitUntil(() => cesUpdatePasswordScreenPage.updatePassword().click())



});


Given('Click user profile at the top right', () => {
    cy.waitUntil(() => cesUpdatePasswordScreenPage.clickUserProfile().click())
    cy.wait(2000)
});

When('Click on "update password" option', () => {
    cy.waitUntil(() => cesUpdatePasswordScreenPage.updatePasswordButton().click({ force: true }))
    cy.wait(3000)
});

And('Update 11 characterstic in password fields', () => {

    cy.waitUntil(() => cesUpdatePasswordScreenPage.oldPasswordUpdate().focus().type(data.oldpasswordfieldss))
    cy.wait(2000)
    cy.waitUntil(() => cesUpdatePasswordScreenPage.newPasswordUpdate().type(data.newpasswordfieldss))
    cy.waitUntil(() => cesUpdatePasswordScreenPage.conformPasswordUpdate().type(data.conformpasswordfieldss))
    cy.wait(3000)

});

And('Click on update password option', () => {
    cy.waitUntil(() => cesUpdatePasswordScreenPage.updatePassword().click())
});


