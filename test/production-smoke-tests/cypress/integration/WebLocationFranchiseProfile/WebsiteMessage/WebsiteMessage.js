import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import '../../../support/commands'

import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import WebsiteMessagePage from '../../../support/page-objects/websiteMessagePage';

const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const verifyTabs = new VerifyTabs();
const websiteMessagePage = new WebsiteMessagePage();

let data = {}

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
    cy.waitUntil(() => verifyTabs.selectOption().click({ force: true })
        .then(option => {
            option[0].click({ force: true });
        })
    )
})

beforeEach(() => {
    cy.fixture('websiteMessageData').then(function (jsonData) {
        data = jsonData
    })
});

Given('User can see Website Message tab on Web Location Franchise Profile page', () => {
    cy.waitUntil(() => verifyTabs.selectWebsiteMessage().should('be.visible'))
})

When('User clicks on Website Message tab', () => {
    cy.waitUntil(() => verifyTabs.selectWebsiteMessage().click({ force: true }))
})

Then('Verify user can see Save Website Message button', () => {
    cy.waitUntil(() => websiteMessagePage.saveWebsiteMessageBtn().should('be.visible'))
})

When('User clicks on Add Website Message button', () => {
    cy.waitUntil(() => websiteMessagePage.addWebsiteMessageBtn().should('be.visible').click())
})

And('User change start time and end time', () => {
    var currentDate = new Date();
    var startTime = currentDate.toISOString().slice(0, 16);
    cy.waitUntil(() => websiteMessagePage.startTime().type(startTime))

    cy.wait(3000)

    var originalDate = new Date(startTime);
    originalDate.setHours(originalDate.getHours() + 48);
    var endTime = originalDate.toISOString().slice(0, 16);
    cy.waitUntil(() => websiteMessagePage.endTime().type(endTime))
})

And('User makes sure Website Message Position Toggle is off', () => {
    websiteMessagePage.websiteMessagePositionToggle().should('not.have.attr', 'checked')
})

And('User add test message', () => {
    cy.waitUntil(() => websiteMessagePage.textEditor().type('{selectall}{backspace}').type(data.testMessage))
})

And('User clicks on Save Website Message button', () => {
    cy.waitUntil(() => websiteMessagePage.saveWebsiteMessageBtn().click())
})

Then('Verify a success toster message should display', () => {
    cy.waitUntil(() => websiteMessagePage.toasterMessage().should('have.text', data.toastermessage))
})

When('User clicks on Remove Website Message', () => {
    cy.waitUntil(() => websiteMessagePage.removeWebsiteMessageBtn().click())
})

And('User makes sure Website Message Position Toggle is on', () => {
    websiteMessagePage.websiteMessagePositionToggle().click().wait(1000).should('have.attr', 'checked')
})

When('User clicks on Website Message Position to make toggle off', () => {
    websiteMessagePage.websiteMessagePositionToggle().click().wait(1000).should('not.have.attr', 'checked')
})