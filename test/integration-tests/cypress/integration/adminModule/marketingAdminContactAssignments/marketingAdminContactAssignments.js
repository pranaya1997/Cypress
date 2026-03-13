/// <reference types="Cypress" />
import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import MarketingAdminContactAssignmentPage from '../../../support/page-objects/marketingAdminContactAssignmentPage';

const sideBar = new SideBar();
const marketingAdminContactAssignmentsPage = new MarketingAdminContactAssignmentPage();

let data = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
    cy.fixture('marketingAdminContactAssignments').then(function (jsonData) {
        data = jsonData
    })
});

//scenario :1
Given('Visible Menu Items', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
});

When('I click on Marketing Admin Option', () => {
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.wait(2000)
    cy.waitUntil(() => sideBar.getMarketingMenu().click({ force: true }))
});

Then('I Click on Contact Assignment', () => {
    cy.waitUntil(() => marketingAdminContactAssignmentsPage.clickContactAssignments().click({force: true}))
});

//scenario 2

And('I Create new Contact Assignments', () => {
    cy.waitUntil(() => marketingAdminContactAssignmentsPage.contactAssginmentName().type(data.ContactAssignmentName))
    cy.wait(3000)
    cy.waitUntil(() => marketingAdminContactAssignmentsPage.contactAssginmentBrandsDropdown().click())
    cy.wait(2000)
    cy.waitUntil(() => marketingAdminContactAssignmentsPage.selectBrand().each(($el) => {
        var brandName = $el.text();
        if (brandName.includes(data.ContactAssignmentBrands[0])) {
            cy.wrap($el).click();
        }
    }))
    cy.waitUntil(() => marketingAdminContactAssignmentsPage.contactAssginmentEmail().clear({ force: true }))
    cy.waitUntil(() => marketingAdminContactAssignmentsPage.contactAssginmentEmail().click({ force: true }).type(data.EmailSubject))
    cy.waitUntil(() => marketingAdminContactAssignmentsPage.AddEmailmsg().type(data.EmailBody))
});

And('Click to Save the contact Assignment', () => {
    cy.waitUntil(() => marketingAdminContactAssignmentsPage.ClickCreateNew().click())
});

Given('Visible Menu Items', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
});

When('I click on Marketing Admin Option', () => {
    cy.waitUntil(() => sideBar.getMarketingMenu().click())
});

Then('I Click on Contact Assignment', () => {
    cy.waitUntil(() => marketingAdminContactAssignmentsPage.clickContactAssignments().click())
});

And('Select Contact Assignment Type', () => {
    cy.waitUntil(() => marketingAdminContactAssignmentsPage.SelectContactAssignmentType().select(data.ContactAssignmentName))
});

And('I Update new Contact Assignments', () => {
    cy.waitUntil(() => marketingAdminContactAssignmentsPage.updatecontactAssginmentName().clear().focus().type(data.UpdatedContactAssignmentName))
    cy.waitUntil(() => marketingAdminContactAssignmentsPage.updatecontactAssginmentEmail().clear().focus().type(data.UpdatedEmailSubject))
    cy.wait(2000)
    cy.waitUntil(() => marketingAdminContactAssignmentsPage.updateAddEmailmsg().clear().focus().type(data.UpdatedEmailBody))
});

And('Click to Update the contact Assignment', () => {
    cy.waitUntil(() => marketingAdminContactAssignmentsPage.ClickupdatecontactAssginmentName())
});
