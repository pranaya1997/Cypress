/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';

const homePage = new HomePage();
const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();

let data = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('franchiseProfileData').then(function(jsonData)
    {
        data = jsonData
    })
});

Given('Visible Menu Items', () => {
    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getAdministrationMenu().click())
});
  
When('I click on Franchise Profiles Option', () => {
    cy.waitUntil(() =>sideBar.getFranchiseProfileMenu().click({ force: true}))
});

Then('Concept Filter should work', () => {
    franchiseProfilePage.conceptFilter().click().wait(2000);
    franchiseProfilePage.applyFilter().type(data.licenseCode[0]);
    cy.wait(200)
    franchiseProfilePage.apply().click();
    cy.wait(2000)
});

Then('License Filter should work', () => {
    franchiseProfilePage.licenceNumberFilter().click().wait(2000)
    franchiseProfilePage.applyFilter().type(data.licenseCode[0]);
    cy.wait(200)
    franchiseProfilePage.apply().click();
    cy.wait(2000)
});

Then('Contract Business Name Filter should work', () => {
    franchiseProfilePage.contractBusinessNameFilter().click().wait(2000)
    franchiseProfilePage.applyFilter().type(data.licenseCode[0]);
    cy.wait(200)
    franchiseProfilePage.apply().click();
    cy.wait(2000)
});

Then('First Name Filter should work', () => {
    franchiseProfilePage.firstNameFilter().click()
    cy.wait(3000)
    franchiseProfilePage.applyFilter().type(data.filterNames[0]);
    cy.wait(2000)
    franchiseProfilePage.apply().click();
    cy.wait(2000)
});

Then('Last Name Filter should work', () => {
    franchiseProfilePage.lastNameFilter().click().wait(3000)
    franchiseProfilePage.applyFilter().type(data.filterNames[1]);
    cy.wait(200)
    franchiseProfilePage.apply().click();
    cy.wait(2000)
});