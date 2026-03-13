import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import '../../../support/commands'

import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import LeadStatePage from '../../../support/page-objects/leadStatePage.js';

const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const verifyTabs = new VerifyTabs();
const leadStatePage = new LeadStatePage();

before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })

    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))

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

    // Select Franchise Web Location
    verifyTabs.selectFranchiseWeblocation().click({ force: true })
    cy.wait(3000)
    cy.waitUntil(() => verifyTabs.selectOption().click({ force: true })
        .then(option => {
            option[0].click({ force: true });
        })
    )
})

Given('User can see Lead State tab on Web Location Franchise Profile page',()=> {
    cy.waitUntil(() => verifyTabs.selectLeadState().should('be.visible'))
})

And('User clicks on Lead State tab',()=> {
    cy.waitUntil(() => verifyTabs.selectLeadState().click({ force: true }))
})

When('User change Lead State to Yellow',()=> {
    cy.waitUntil(() => leadStatePage.yellowRadioBtn().click())
})

And('User update End Date',()=> {
    var currentDate = new Date();
    var startTime = currentDate.toISOString().slice(0, 16);
    cy.wait(3000)
    var originalDate = new Date(startTime);
    originalDate.setHours(originalDate.getHours() + 96);
    var endTime = originalDate.toISOString().slice(0, 16);
    cy.waitUntil(() => leadStatePage.endDate().type(endTime))
    cy.wait(3000)
})

And('User clicks on Save Lead state button',()=> {
    cy.waitUntil(() => leadStatePage.saveLeadStateBtn().click())
})

Then('Verify a successful toaster message should display',()=> {
    cy.waitUntil(() => leadStatePage.toasterMessage().should('be.visible'))
})

When('User change Lead State to Green',()=> {
    cy.waitUntil(() => leadStatePage.greenRadioBtn().click())
})

Then('Verify Start and End date should be in disable state',()=> {
    cy.waitUntil(() => leadStatePage.startDate().should('have.attr', 'disabled'))
})

When('User change Lead State to Red',()=> {
    cy.waitUntil(() => leadStatePage.redRadioBtn().click())
})

Given('User set blackout start date and End date',()=> {
    var currentDate = new Date();
    var startTime = currentDate.toISOString().slice(0, 10);
    cy.waitUntil(() => leadStatePage.blackoutStartDate().type(startTime))
    cy.wait(3000)
    var originalDate = new Date(startTime);
    originalDate.setHours(originalDate.getHours() + 48);
    var endTime = originalDate.toISOString().slice(0, 10);
    cy.waitUntil(() => leadStatePage.blackoutEndDate().type(endTime))
})

And('User makes sure High Priority Service Override toggle is not checked',()=> {
    leadStatePage.highPriorityServiceOverrideToggle().should('not.have.attr','checked')
})

And('User clicks on blackout save button',()=> {
    cy.waitUntil(() => leadStatePage.blackoutDateSaveBtn().click())
    cy.wait(2000)
})

And('User makes sure High Priority Service Override toggle is checked',()=> {
    leadStatePage.highPriorityServiceOverrideToggle().click().should('have.attr','checked')
})

When('User clicks on delete blackout date button',()=> {
    cy.waitUntil(() => leadStatePage.deleteBlackoutDate().click({multiple:true}))
})

Then('User handles the alert popup and clicks on Ok',()=> {
    cy.on('window:confirm', () => true);
})