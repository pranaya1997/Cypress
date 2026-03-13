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

Then('Header of the Page should be Valid', () => {
    cy.waitUntil(() =>franchiseProfilePage.getHeader().should('be.visible').should('have.text', data.pageTitle))
});

Then('I should see the Title of the Page', () => {
    cy.waitUntil(() =>cy.title().should('eq', data.pageTitle))
});

Then('All the elements of the page should be visible', () => {
    cy.waitUntil(() =>franchiseProfilePage.getSubTitle().should('be.visible').should('contain',data.subTitle))
    cy.waitUntil(() =>franchiseProfilePage.getInfoLink().should('be.visible').should('contain',data.linkText))
    cy.waitUntil(() =>franchiseProfilePage.getFranchiseProfileTable().should('be.visible'))
});

Then('Edit Profile should be clickable', () => {
    cy.wait(3000)
    franchiseProfilePage.licenceNumberFilter().click().wait(2000)
    franchiseProfilePage.applyFilter().type(data.accountCodes[0])
    franchiseProfilePage.apply().click();
    cy.wait(3000)
    franchiseProfilePage.editProfile().click({force:true})

    Cypress.on('uncaught:exception', (err, runnable) => { //used to handle exception arising after the click
        return false
    })
});

//-------------------------------------------------------------------

after(() => {
    homePage.getUserID().click({ force: true})
    homePage.getLogoutButton().click({ force: true})
})