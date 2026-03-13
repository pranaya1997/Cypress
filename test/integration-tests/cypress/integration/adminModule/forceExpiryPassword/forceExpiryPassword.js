import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
import SideBar from '../../../support/page-objects/sideBar';
import ForceExpiryPasswordPage from '../../../support/page-objects/forceExpiryPasswordPage';
const homePage = new HomePage();
const sideBar = new SideBar();
const forceExpiryPasswordPage = new ForceExpiryPasswordPage();

let data = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
    cy.fixture('forceExpiryPasswordData').then(function (jsonData) {
        data = jsonData
    })
});

Given('Click user profile at the top left', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.wait(3000)
});

When('Click on "Administration"', () => {
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
});

And('Click Managed user and apply filter', () => {
    cy.waitUntil(() => forceExpiryPasswordPage.managedUser().click({ force: true }))
    cy.wait(25000)
});

And('Select particular Vendor profile', () => {
    cy.waitUntil(() => forceExpiryPasswordPage.emailFilter().focus().click())
    cy.waitUntil(() => forceExpiryPasswordPage.filterTextBox().type(data.vendoremail))
    cy.waitUntil(() => forceExpiryPasswordPage.clickFilter().focus().click())
    cy.wait(3000)
});

And('Click on "Edit"', () => {
    cy.waitUntil(() => forceExpiryPasswordPage.vendorEditoption().first().click())
});

Then('I should be able to see the "Force Expire Password" button', () => {
    cy.waitUntil(() => forceExpiryPasswordPage.forcePasswordButton().should('have.text', data.forcebutton))
});

And('Click on "Force Expire Password"', () => {
    cy.waitUntil(() => forceExpiryPasswordPage.forcePasswordButton().click())
});

Then('Check I will received message of "User Password has expired"', () => {
    cy.waitUntil(() => forceExpiryPasswordPage.getMassage().contains('User Password has expired').should('be.visible'))
});

And('Check I will received warning message of Are you sure you want to force expire password for this user?', () => {
    cy.on('window:alert', (PasswwordAlertMsg) => {
        expect(PasswwordAlertMsg).to.equal('Are you sure you want to force expire password for this user?')
    })
});

Then('Check I will received warning message of Success', () => {
    cy.on('window:alert', (PasswwordAlertMsg) => {
        expect(PasswwordAlertMsg).to.equal('Success')
    })
});

And('Select particular CallCenterVendor profile', () => {
    cy.waitUntil(() => forceExpiryPasswordPage.emailFilter().focus().click())
    cy.waitUntil(() => forceExpiryPasswordPage.filterTextBox().type(data.callcentervendoremail))
    cy.waitUntil(() => forceExpiryPasswordPage.clickFilter().click())
    cy.wait(3000)
});

And('Click on "Edit"', () => {
    cy.waitUntil(() => forceExpiryPasswordPage.callcentrevendorEditoption().click())
});

Then('I should be able to see the "Force Expire Password" button', () => {
    cy.waitUntil(() => forceExpiryPasswordPage.forcePasswordButton().should('have.text', data.forcebutton))
});

And('Select particular SyncVendor profile', () => {
    cy.waitUntil(() => forceExpiryPasswordPage.emailFilter().focus().click())
    cy.waitUntil(() => forceExpiryPasswordPage.filterTextBox().type(data.syncvendor))
    cy.waitUntil(() => forceExpiryPasswordPage.clickFilter().focus().click())
    cy.wait(3000)
});

And('Click on "Edit"', () => {
    cy.waitUntil(() => forceExpiryPasswordPage.syncvendorEditoption().click())
});

Then('I should be able to see the "Force Expire Password" button', () => {
    cy.waitUntil(() => forceExpiryPasswordPage.forcePasswordButton().should('have.text', data.forcebutton))
});

And('Select particular SyncVendor profile', () => {
    cy.waitUntil(() => forceExpiryPasswordPage.emailFilter().focus().click())
    cy.waitUntil(() => forceExpiryPasswordPage.filterTextBox().type(data.syncvendor))
    cy.waitUntil(() => forceExpiryPasswordPage.clickFilter().focus().click())
    cy.wait(3000)
});

And('Select particular SyncVendor profile', () => {
    cy.waitUntil(() => forceExpiryPasswordPage.emailFilter().focus().click())
    cy.waitUntil(() => forceExpiryPasswordPage.filterTextBox().type(data.syncvendor))
    cy.waitUntil(() => forceExpiryPasswordPage.clickFilter().focus().click())
    cy.wait(3000)
});