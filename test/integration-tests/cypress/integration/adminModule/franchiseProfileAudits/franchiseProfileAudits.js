/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import AuditsTab from '../../../support/page-objects/auditsTab';

const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const verifyTabs = new VerifyTabs();
const auditsTab = new AuditsTab();
let data = {}

Given('User login to CES with Admin role access',()=> {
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

Then('User select a Franchsie for any concept',()=> {
    // Select Franchise Profile by filtering License Number
    const locations = ["DVW99999","MRR99999"]   // Here these 2 are demo Franchsie Locations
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

Then('Verify user can see Audits tab in WLFP Page',()=> {
    verifyTabs.selectAudits().should('be.visible')
})

Given('User login to CES with other than Admin role access',()=> {
    const userList = ['conceptmanager.testuser@nbly.com', 'franchiseconsultant.testuser@nbly.com'];
    const randomIndex = Math.floor(Math.random() * userList.length);
    const specificUserName = userList[randomIndex];

    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(specificUserName, Cypress.env('PASSWORD'))
    })
})

Then('Verify user can not see Audits tab in WLFP Page',()=> {
    verifyTabs.selectAudits().should('not.exist')
})

When('User clicks on Audits tab',()=> {
    verifyTabs.selectAudits().click()
})

Then('User can see a Refresh button',()=> {
    auditsTab.refreshBtn().should('be.visible')
})

And('User can see the User name and Last Updated info for Web Location Info, License and Custom Properties tab',()=> {
    auditsTab.insideAuditTabSections().should('have.length', 5)
})