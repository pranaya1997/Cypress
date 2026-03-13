/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import { generateRandomString } from '../../../support/generic-library/commonGenericFunctions';

import SideBar from '../../../support/page-objects/sideBar';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import FranchiseProfilePOSAuthPage from '../../../support/page-objects/franchiseProfilePOSAuthPage';

const sideBar = new SideBar();
const verifyTabs = new VerifyTabs();
const franchiseProfilePage = new FranchiseProfilePage();
const franchiseProfilePOSAuthPage = new FranchiseProfilePOSAuthPage();

let clientId = generateRandomString(5)
let clientSecret = generateRandomString(5)

Given('User login to CES with either Admin or ConceptManager or FranchiseConsultant role access', () => {
    const userList = ['ck-automationtest-user@nbly.com', 'conceptmanager.testuser@nbly.com', 'franchiseconsultant.testuser@nbly.com'];
    const randomIndex = Math.floor(Math.random() * userList.length);
    const specificUserName = userList[randomIndex];

    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(specificUserName, Cypress.env('PASSWORD'))
    })
})

When('User clicks on Franchise Profile menu present under Administration', () => {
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

And('User select a Franchise for concept WDG in CES Franchise Profile page',()=> {
    // Select Franchise Profile by filtering License Number
    const locations = ["WDG1011"]   // Here WDG1011 - one of the Licence Number for concept WDG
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

Then('Verify User can see POS Auth tab should exist on Web Location Franchise Profile page',()=> {
    verifyTabs.selectPosAuth().should('exist')
})

And('User select a Franchise for concept other than WDG in CES Franchise Profile page',()=> {
    // Select Franchise Profile by filtering License Number
    const locations = ["15770","MDG20344","15973"]   // These are the licenceNumbers for Concepts ASV/MDG/PLG (Taken sample)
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

Then('Verify User can not see POS Auth tab should exist on Web Location Franchise Profile page',()=> {
    verifyTabs.selectPosAuth().should('not.exist')
})

And('User clicks on POS Auth tab',()=> {
    verifyTabs.selectPosAuth().click()
})

When('User enters ClientId and ClientSecret',()=> {
    franchiseProfilePOSAuthPage.clientIdTextBox().clear().type(clientId)
    franchiseProfilePOSAuthPage.clientSecretTextBox().clear().type(clientSecret)
})

And('User clicks on update button',()=> {
    franchiseProfilePOSAuthPage.updateBtn().click().should('not.have.attr', 'disabled')
})

Then('Verify a successful toaster message should display', () => {
    franchiseProfilePOSAuthPage.toasterMsg().should('be.visible')
})