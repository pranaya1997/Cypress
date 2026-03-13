/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import FranchiseprofileFeesPage from '../../../support/page-objects/franchiseProfileFeesPage';

const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const verifyTabs = new VerifyTabs();
const feesPage = new FranchiseprofileFeesPage();

let data = {}

beforeEach(() => {
    cy.fixture('franchiseProfileFeesData').then(function (jsonData) {
        data = jsonData
    })
});

Given('User login to CES as any random user role', () => {
    const userList = ['ck-automationtest-user@nbly.com', 'conceptmanager.testuser@nbly.com', 'franchiseconsultant.testuser@nbly.com', 'callcenteradmin.testuser@nbly.com'];
    const randomIndex = Math.floor(Math.random() * userList.length);
    const specificUserName = userList[randomIndex];

    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(specificUserName, Cypress.env('PASSWORD'))
    })
})

And('User navigates to Fees tab of Web Location Franchise Profile page', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))

    // Select Franchise Profile by filtering License
    const locations = ["DVW99999"]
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
    verifyTabs.selectFees().should('be.visible').click({ force: true })
})

Then('Verify user can see Managed by NCS Team toggle button is displaying', () => {
    feesPage.managedByNCSTeamToggleBtn().should('have.css', 'visibility', 'hidden')
})

Given('User login to CES as Admin user', () => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
})

When('User clicks on Managed by NCS Team toggle button', () => {
    feesPage.managedByNCSTeamToggleBtn().click({ force: true })
    cy.wait(2000)
})

Then('Verify once the toggle button is enabled user still have access to create any Fee type or postal Code Fee', () => {
    feesPage.feeTypeCreateBtn().should('not.have.attr', 'disabled')
    cy.wait(3000)
    cy.scrollTo('bottom')
    feesPage.postalCodeFeeCreateBtn().should('not.have.attr', 'disabled')
})

And('User disable Managed by NCS Team toggle button', () => {
    feesPage.managedByNCSTeamToggleBtn().click({ force: true })
    cy.wait(2000)
    feesPage.feeTypeCreateBtn().should('not.have.attr', 'disabled')
    feesPage.postalCodeFeeCreateBtn().should('not.have.attr', 'disabled')
})

Given('User login to CES as CallCenterAdmin with Concept Manager user', () => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('CallCenterAdminUser'), Cypress.env('PASSWORD'))
    })
})

Given('User login to CES other than Admin or CallCenterAdmin user', () => {
    const userList = ['conceptmanager.testuser@nbly.com', 'franchiseconsultant.testuser@nbly.com'];
    const randomIndex = Math.floor(Math.random() * userList.length);
    const specificUserName = userList[randomIndex];
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(specificUserName, Cypress.env('PASSWORD'))
    })
})

Then('Verify Managed by NCS Team toggle button is disabled for the user', () => {
    cy.wait(5000)
    feesPage.managedByNCSTeamToggleBtn().should('have.attr', 'disabled')
})

Given('User login to CES either Admin or CallCenterAdmin user', () => {
    const userList = ['ck-automationtest-user@nbly.com', 'callcenteradmin.testuser@nbly.com'];
    const randomIndex = Math.floor(Math.random() * userList.length);
    const specificUserName = userList[randomIndex];
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(specificUserName, Cypress.env('PASSWORD'))
    })
})

And('User select a Franchise and navigates to Fees tab of Web Location Franchise Profile page', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))

    // Select Franchise Profile by filtering License
    const locations = ["00201102001"] // This is one WebLocation for MRR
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
    verifyTabs.selectFees().should('be.visible').click({ force: true })
    cy.wait(2000)
})

And('User makes sure Managed by NCS Team toggle button is disabled', () => {
    feesPage.managedByNCSTeamToggleIcon().then(($element) => {
        if ($element.attr('checked')) {
            feesPage.managedByNCSTeamToggleBtn().click({force:true})
            cy.wait(2000)
            cy.wrap($element).should('not.have.attr', 'checked')
        } else {
            feesPage.managedByNCSTeamToggleIcon().should('not.have.attr', 'checked')
        }
    })
})

Then('Verify user have access to edit the brand defaulted fees',()=> {
    cy.scrollTo('center')
    cy.wait(2000)
    feesPage.feeTypeScrollbar().scrollTo('right', { ensureScrollable: false })
    feesPage.feeTypeSaveBtn().should('not.have.attr','disabled')
    feesPage.deleteFeeTypeBtn().should('not.have.attr','disabled')
})

And('User makes sure Managed by NCS Team toggle button is enabled', () => {
    feesPage.managedByNCSTeamToggleIcon().then(($element) => {
        if (!$element.attr('checked')) {
            feesPage.managedByNCSTeamToggleBtn().click({force:true})
            cy.wait(2000)
            cy.wrap($element).should('have.attr', 'checked')
        } else {
            feesPage.managedByNCSTeamToggleIcon().should('have.attr', 'checked')
        }
    })
})

Given('User login to CES as CallCenterAdmin user',()=> {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('CallCenterAdminUser'), Cypress.env('PASSWORD'))
    })
})