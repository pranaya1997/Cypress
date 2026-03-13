/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import FranchiseProfileLeadsState from '../../../support/page-objects/franchiseProfileLeadState';

const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const verifyTabs = new VerifyTabs();
const franchiseProfileLeadState = new FranchiseProfileLeadsState();

let data = {}

beforeEach(() => {
    cy.fixture('franchiseProfileLeadStateData').then(function (jsonData) {
        data = jsonData
    })
});

Given('User login to CES as any random user role', () => {
    const userList = ['ck-automationtest-user@nbly.com','callcenteradmin.testuser@nbly.com'];
    const randomIndex = Math.floor(Math.random() * userList.length);
    const specificUserName = userList[randomIndex];

    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(specificUserName, Cypress.env('PASSWORD'))
    })
})

And('User navigates to Lead State tab of Web Location Franchise Profile page', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))

    // Select Franchise Profile by filtering License
    const locations = ["ASV20266"]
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
    verifyTabs.selectLeadState().should('be.visible').click({ force: true })
    cy.wait(5000)
})

Then('Verify user can see Select Calendar Type dropdown exist',()=> {
    franchiseProfileLeadState.selectCalendarTypeDropdownInputBox().should('exist')
})

Then('Verify user can see Select Calendar Type with Select Campaign Type dropdown exist',()=> {
    franchiseProfileLeadState.selectCampaignTypeDropdownInputBox().should('exist')
    franchiseProfileLeadState.selectCalendarTypeDropdownInputBox().should('exist')
})

Given('User login to CES as Admin user', () => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
})

When('User edit Select Calendar Type dropdown options',()=> {
    franchiseProfileLeadState.selectCalendarTypeDropdownInputBox().click()
    franchiseProfileLeadState.calendarTypeDropdownOptionList().each(($el, index) => {
        const calendarType = $el.text()
        expect(calendarType).to.include(data.CalendarTypeData[index]);
    })
    franchiseProfileLeadState.calendarTypeDropdownOptionList().eq(1).click()
    franchiseProfileLeadState.selectCalendarTypeDropdownInputBox().click()
    franchiseProfileLeadState.calendarTypeDropdownOptionList().eq(0).click()
})

Then('Verify a successful toaster message should display',()=> {
    franchiseProfileLeadState.toasterMessage().should('be.visible')
})

When('User edit Select Campaign Type dropdown options',()=> {
    franchiseProfileLeadState.selectCampaignTypeDropdownInputBox().click()
    franchiseProfileLeadState.campaignTypeDropdownOptionList().eq(1).click()
    franchiseProfileLeadState.selectCampaignTypeDropdownInputBox().click()
    franchiseProfileLeadState.campaignTypeDropdownOptionList().eq(0).click()
})

Given('User login to CES as CallCenterAdmin user',()=> {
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

And('User navigates to Web Location Franchise Profile page',()=> {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))

    // Select Franchise Profile by filtering License
    const locations = ["DVW99999","MRR99999"]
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
})

Then('Verify LeadState tab is not exist for the selected user',()=> {
    verifyTabs.selectLeadState().should('not.exist')
})

And('User navigates to Lead State tab having franchise Location either MOJ or GUY or LAP',()=> {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))

    // Select Franchise Profile by filtering License
    const locations = ["MOJNY037A","GUY20110","LAPIN001"]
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

    // Select Franchise Web Location
    verifyTabs.selectFranchiseWeblocation().click({ force: true })
    cy.wait(3000)
    cy.waitUntil(() => verifyTabs.selectOption().click({ force: true })
        .then(option => {
            option[0].click({ force: true });
        })
    )
    
    cy.wait(20000)
    verifyTabs.selectLeadState().should('be.visible').click({ force: true })
    cy.wait(5000)
})

Then('Verify user can see Marketing Start Date section on the page',()=> {
    franchiseProfileLeadState.marketingStartDateEditor().should('exist')
})
