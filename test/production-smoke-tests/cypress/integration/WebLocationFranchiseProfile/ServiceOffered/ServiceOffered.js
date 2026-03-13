import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import '../../../support/commands'

import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import ServiceOfferedPage from '../../../support/page-objects/serviceOfferedPage';

const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const verifyTabs = new VerifyTabs();
const serviceOfferedPage = new ServiceOfferedPage();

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

Given('User can see Service Offered tab on Web Location Franchise Profile page and clicks on Service Offered tab', () => {
    cy.waitUntil(() => verifyTabs.selectServicesOffered().should('be.visible').click({ force: true }))
})

And('User can see Service, Residential, Commercial and Auto tab present', () => {
    cy.waitUntil(() => serviceOfferedPage.service().should('be.visible'))
    cy.waitUntil(() => serviceOfferedPage.residential().should('be.visible'))
    cy.waitUntil(() => serviceOfferedPage.commercial().should('be.visible'))
    cy.waitUntil(() => serviceOfferedPage.serviceTitanMapping().should('be.visible'))
})

And('Verify user can change service type to High Priority for Residential', () => {
    serviceOfferedPage.residentialDropdown().eq(0).select(0)
})

And('Verify user can change service type to High Priority for Commercial', () => {
    serviceOfferedPage.commercialDropdown().eq(1).select(0)
})

And('Verify user can change service type to Normal Service for Residential', () => {
    serviceOfferedPage.residentialDropdown().eq(2).select(1)
})

And('Verify user can change service type to Normal Service for Commercial', () => {
    serviceOfferedPage.residentialDropdown().eq(3).select(1)
})

And('Verify user can change service type to Unavilable for Residential', () => {
    serviceOfferedPage.residentialDropdown().eq(4).select(2)
})

And('Verify user can change service type to Unavilable for Commercial', () => {
    serviceOfferedPage.residentialDropdown().eq(5).select(2)
})