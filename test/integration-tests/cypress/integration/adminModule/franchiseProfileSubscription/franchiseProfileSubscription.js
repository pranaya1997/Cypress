/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';

const homePage = new HomePage();
const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();

let data = {};

before(function()
{
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('franchiseProfileData').then(function(jsonData)
    {
        data = jsonData
    })
})

Given('Visible Menu Items', () => {
    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getAdministrationMenu().click())
});
  
When('I click on Franchise Profiles Option', () => {
    cy.waitUntil(() =>sideBar.getFranchiseProfileMenu().click({ force: true}))
});

And('Filter is applied', () => {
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

Then('Monthly Subscriptions Label should be present', () => {
    cy.wait(5000)
    cy.waitUntil(() =>cy.get('.wide-content > .hydrated').should('be.visible')).then(function()
    {
        cy.get('.wide-content > .hydrated > :nth-child(1)').then(function($text)
        {
            var text = $text.text()
            expect(text).contain("Monthly Subscriptions")
        })
    })
});

Then('Info Link should be present', () => {
    cy.wait(5000)
    cy.waitUntil(() =>cy.get('.wide-content > .hydrated').should('be.visible')).then(function()
    {
        cy.get('.wide-content > .hydrated > :nth-child(1)').then(function($text)
        {
            var text = $text.text()
            expect(text).contain("Tax will be added where applicable and that all fees are drafted via the ACH on file")
        })
    })
});

Then('Subscriptions Grid Table should be present', () => {
    cy.wait(5000)
    cy.waitUntil(() =>cy.get('.wide-content > .hydrated').should('be.visible')).then(function()
    {
        cy.get('.wide-content > .hydrated > :nth-child(1)').then(function($text)
        {
            var text = $text.text()
            expect(text).contain("Description")
            expect(text).contain("Quantity")
            expect(text).contain("Unit Price")
            expect(text).contain("Extended Price")
        })
    })
});