import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import '../../../support/commands'

import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import HoursOfOperationPage from '../../../support/page-objects/hoursOfOperationpage';


const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const verifyTabs = new VerifyTabs();
const hoursOfOperationPage = new HoursOfOperationPage();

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
    cy.wait(5000)
})

beforeEach(() => {
    cy.fixture('websiteMessageData').then(function (jsonData) {
        data = jsonData
    })
});

Given('User can see Hours of Operation tab on Web Location Franchise Profile page', () => {
    cy.waitUntil(() => verifyTabs.selectHoursofOperation().should('be.visible'))
})

When('User clicks on Hours of Operation tab', () => {
    cy.waitUntil(() => verifyTabs.selectHoursofOperation().click({ force: true }))
})

Then('Verify user can see time slot', () => {
    cy.waitUntil(() => hoursOfOperationPage.weekTimeSlot().should('be.visible'))
    cy.waitUntil(() => hoursOfOperationPage.saveHoursOfOperationbtn().should('be.visible'))
})

Given('User can see After hours button with start and end time', () => {
    cy.waitUntil(() => hoursOfOperationPage.hoursBtn().should('be.visible'))
    cy.waitUntil(() => hoursOfOperationPage.selectStartTime().should('be.visible'))
    cy.waitUntil(() => hoursOfOperationPage.selectEndTime().should('be.visible'))
})

And('User makes sure all After hours button should be in open state', () => {
    hoursOfOperationPage.hoursBtn().invoke('text').then((text) => {
        if (text.includes('Closed')) {
            // Click all elements matching the selector
            hoursOfOperationPage.hoursBtn().click({ multiple: true });
        } else {
            cy.log('All after hours button are already in open state');
        }
    })
})

When('User change start and end time for After Hours-AM, Normal Hours, After Hours-PM under Sunday slot', () => {
    // hoursOfOperationPage.selectStartTime().eq(0).select(1)
    // hoursOfOperationPage.selectEndTime().eq(0).select(45)
    // hoursOfOperationPage.selectStartTime().eq(1).select(49)
    // hoursOfOperationPage.selectEndTime().eq(1).select(69)
    // hoursOfOperationPage.selectStartTime().eq(2).select(73)
    // hoursOfOperationPage.selectEndTime().eq(2).select(93)
})

When('User change start and end time for After Hours-AM, Normal Hours, After Hours-PM under Monday slot',()=> {
    // hoursOfOperationPage.selectStartTime().eq(3).select(1)
    // hoursOfOperationPage.selectEndTime().eq(3).select(45)
    // hoursOfOperationPage.selectStartTime().eq(4).select(49)
    // hoursOfOperationPage.selectEndTime().eq(4).select(69)
    // hoursOfOperationPage.selectStartTime().eq(5).select(73)
    // hoursOfOperationPage.selectEndTime().eq(5).select(93)
})

When('User change start and end time for After Hours-AM, Normal Hours, After Hours-PM under Tuesday slot', () => {
    // hoursOfOperationPage.selectStartTime().eq(6).select(1)
    // hoursOfOperationPage.selectEndTime().eq(6).select(45)
    // hoursOfOperationPage.selectStartTime().eq(7).select(49)
    // hoursOfOperationPage.selectEndTime().eq(7).select(69)
    // hoursOfOperationPage.selectStartTime().eq(8).select(73)
    // hoursOfOperationPage.selectEndTime().eq(8).select(93)
})

When('User change start and end time for After Hours-AM, Normal Hours, After Hours-PM under Wednesday slot',()=> {
    // hoursOfOperationPage.selectStartTime().eq(9).select(1)
    // hoursOfOperationPage.selectEndTime().eq(9).select(45)
    // hoursOfOperationPage.selectStartTime().eq(10).select(49)
    // hoursOfOperationPage.selectEndTime().eq(10).select(69)
    // hoursOfOperationPage.selectStartTime().eq(11).select(73)
    // hoursOfOperationPage.selectEndTime().eq(11).select(93)
})

When('User change start and end time for After Hours-AM, Normal Hours, After Hours-PM under Thursday slot', () => {
    // hoursOfOperationPage.selectStartTime().eq(12).select(1)
    // hoursOfOperationPage.selectEndTime().eq(12).select(45)
    // hoursOfOperationPage.selectStartTime().eq(13).select(49)
    // hoursOfOperationPage.selectEndTime().eq(13).select(69)
    // hoursOfOperationPage.selectStartTime().eq(14).select(73)
    // hoursOfOperationPage.selectEndTime().eq(14).select(93)
})

When('User change start and end time for After Hours-AM, Normal Hours, After Hours-PM under Friday slot',()=> {
    // hoursOfOperationPage.selectStartTime().eq(15).select(1)
    // hoursOfOperationPage.selectEndTime().eq(15).select(45)
    // hoursOfOperationPage.selectStartTime().eq(16).select(49)
    // hoursOfOperationPage.selectEndTime().eq(16).select(69)
    // hoursOfOperationPage.selectStartTime().eq(17).select(73)
    // hoursOfOperationPage.selectEndTime().eq(17).select(93)
})

When('User change start and end time for After Hours-AM, Normal Hours, After Hours-PM under Saturday slot',()=> {
    // hoursOfOperationPage.selectStartTime().eq(18).select(1)
    // hoursOfOperationPage.selectEndTime().eq(18).select(45)
    // hoursOfOperationPage.selectStartTime().eq(19).select(49)
    // hoursOfOperationPage.selectEndTime().eq(19).select(69)
    // hoursOfOperationPage.selectStartTime().eq(20).select(73)
    // hoursOfOperationPage.selectEndTime().eq(20).select(93)
})

And('User clicks on Save Hours of Operation button',()=> {
    // cy.waitUntil(() => hoursOfOperationPage.saveHoursOfOperationbtn().click())
})

Then('Verify a successful toaster message should display',()=> {
    // cy.waitUntil(() => hoursOfOperationPage.toasterMessage().should('be.visible'))
})