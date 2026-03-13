/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';

const verifyTabs = new VerifyTabs();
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
    // Select Franchise Profile by filtering License
    const locations = ["MRR99999"]
    function getRandomLocation() {
        const randomIndex = Math.floor(Math.random() * locations.length);
        return locations[randomIndex];
    }
    const randomLocation = getRandomLocation();
    cy.wait(3000)
    franchiseProfilePage.licenceNumberFilter().click().wait(2000)
    franchiseProfilePage.applyFilter().type(randomLocation)
    franchiseProfilePage.apply().click();
    cy.wait(3000)
    franchiseProfilePage.editProfile().click({ force: true })
    Cypress.on('uncaught:exception', (err, runnable) => { //used to handle exception arising after the click
        return false
    })
    cy.wait(20000)
    verifyTabs.selectZeeMail().should('be.visible').click({ force: true })
});

Then('Emails Label should be present', () => {
    cy.wait(5000)
    cy.waitUntil(() =>cy.get('.wide-content > .hydrated').should('be.visible')).then(function()
    {
        cy.get('.wide-content > .hydrated > :nth-child(2)').then(function($text)
        {
            var text = $text.text()
            expect(text).contain("Included Emails:")
        })
    })
});

Then('Emails Purchased Label should be present', () => {
    cy.wait(2000)
    cy.waitUntil(() =>cy.get('.wide-content > .hydrated').should('be.visible')).then(function()
    {
        cy.get('.wide-content > .hydrated > :nth-child(2)').then(function($text)
        {
            var text = $text.text()
            expect(text).contain("Emails Purchased:")
        })
    })
});

Then('Emails DBA Label should be present', () => {
    cy.wait(2000)
    cy.waitUntil(() =>cy.get('.wide-content > .hydrated').should('be.visible')).then(function()
    {
        cy.get('.wide-content > .hydrated > :nth-child(2)').then(function($text)
        {
            var text = $text.text()
            expect(text).contain("Email DBA:")
        })
    })
});

Then('Emails Grid Table should be present', () => {
    cy.wait(2000)
    cy.waitUntil(() =>cy.get('.wide-content > .hydrated').should('be.visible')).then(function()
    {
        cy.get('.wide-content > .hydrated > :nth-child(2)').then(function($text)
        {
            var text = $text.text()
            expect(text).contain("Description")
            expect(text).contain("Email")
            expect(text).contain("Reply To")
            expect(text).contain("Type")
            expect(text).contain("Status")
            expect(text).contain("Activation Date")
        })
    })
});