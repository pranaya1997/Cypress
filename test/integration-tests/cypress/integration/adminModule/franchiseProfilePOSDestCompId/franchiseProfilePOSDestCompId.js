/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import { generateRandomString } from '../../../support/generic-library/commonGenericFunctions';

import SideBar from '../../../support/page-objects/sideBar';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import FranchiseProfilePOSDestCompIdPage from '../../../support/page-objects/franchiseProfilePOSDestCompIdPage';

const sideBar = new SideBar();
const verifyTabs = new VerifyTabs();
const franchiseProfilePage = new FranchiseProfilePage();
const franchiseProfilePOSDestCompIdPage = new FranchiseProfilePOSDestCompIdPage();

let destCompId = generateRandomString(6)
let updatedDestCompId = generateRandomString(6)

Given('User login to CES with Admin role access', () => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
})

When('User clicks on Franchsie Profile menu present under Administartion', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.wait(2000)
    cy.get('body').then((body) => {
        if (body.find('i.expansion-link-state-icon.fa.fa-angle-down').length > 0) {
            cy.get('i.expansion-link-state-icon.fa.fa-angle-down').each(($el) => {
                cy.wrap($el).click()
            })
            cy.waitUntil(() => sideBar.getAdministrationMenu().should('be.visible').click())
        }
        else {
            cy.waitUntil(() => sideBar.getAdministrationMenu().should('be.visible').click())
        }
    })
    // Select Franchise Profile menu
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().should('be.visible').click({ force: true }))
})

Then('User select a Franchsie for concept either MDG or PLG in CES Franchise Profile page', () => {
    // Select Franchise Profile by filtering License Number
    const locations = ["16136", "15973"]   // Here 16136,15973 - Licence Numbers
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
})

When('User select a Franchise Web location from dropdown in Web Location Franchise Profile page', () => {
    // Select Franchise Web Location
    verifyTabs.selectFranchiseWeblocation().click({ force: true })
    cy.wait(3000)
    cy.waitUntil(() => verifyTabs.selectOption().click({ force: true })
        .then(option => {
            option[0].click({ force: true });
        })
    )
})

Then('Verify User can see POS Dest CompId tab exist on Web Location Franchise Profile page', () => {
    cy.waitUntil(() => verifyTabs.selectPOSDestCompId().should('be.visible'))
})

When('User clicks on POS Dest CompId tab', () => {
    cy.waitUntil(() => verifyTabs.selectPOSDestCompId().click())
})

Then('Verify DeskCompId textbox should display', () => {
    cy.waitUntil(() => franchiseProfilePOSDestCompIdPage.deskCompIdTextBox().should('be.visible'))
})

When('User add some random value in DeskCompId textbox', () => {
    cy.waitUntil(() => franchiseProfilePOSDestCompIdPage.deskCompIdTextBox().clear().type(destCompId))
    cy.get('body').click();
})

And('User clicks on Update button', () => {
    cy.waitUntil(() => franchiseProfilePOSDestCompIdPage.updateBtn().click())
})

Then('Verify a successful toaster message should display', () => {
    franchiseProfilePOSDestCompIdPage.toasterMsg().should('be.visible')
})

When('User add updated DeskCompId in DeskCompId textbox', () => {
    cy.waitUntil(() => franchiseProfilePOSDestCompIdPage.deskCompIdTextBox().clear().type(updatedDestCompId))
    cy.get('body').click();
})

Given('User login to CES with ConceptManager role access', () => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('ConceptManagerUser'), Cypress.env('PASSWORD'))
    })
})

Given('User login to CES with FranchiseConsultant role access', () => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('FranchiseConsultant'), Cypress.env('PASSWORD'))
    })
})

Given('User login to CES with either Admin or ConceptManager or FranchiseConsultant role access', () => {
    const userList = ['ck-automationtest-user@nbly.com', 'conceptmanager.testuser@nbly.com', 'franchiseconsultant.testuser@nbly.com'];
    const randomIndex = Math.floor(Math.random() * userList.length);
    const specificUserName = userList[randomIndex];

    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(specificUserName, Cypress.env('PASSWORD'))
    })
})

Then('User select a Franchsie for concept other than MDG or PLG in CES Franchise Profile page',()=> {
    // Select Franchise Profile by filtering License Number
    const locations = ["15770"]   // Here 15770 - one of the Licence Number for ASV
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
})

Then('Verify User can not see POS Dest CompId tab exist on Web Location Franchise Profile page',()=> {
    verifyTabs.selectPOSDestCompId().should('not.exist')
})