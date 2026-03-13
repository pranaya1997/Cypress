// / <reference types="Cypress" />
import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import SMSAuthorizationPage from '../../../support/page-objects/smsAuthorizationPage';

const sideBar = new SideBar();
const verifyTabs = new VerifyTabs();
const franchiseProfilePage = new FranchiseProfilePage();
const smsAuthorizationPage = new SMSAuthorizationPage();

Given('User login to CES as Admin user', () => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
})

And('User can see Adminstration tab in left menu bar and clicks on it',()=> {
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
})

When('User select the franchise from left menu bar',()=> {
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click())
})

And('User select the default Franchise Web Location from dropdown after selecting the franchise',()=> {
    const locations = ["MRR99999", "DVW99999"] 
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
})

Then('Verify user can see SMS Authorization tab',()=> {
    cy.waitUntil(() => verifyTabs.selectSMSAuthorization().should('be.visible')).click({ force: true })
})

And('User have access to concent checkbox inside that tab',()=> {
    smsAuthorizationPage.concentCheckBox().should('be.visible').then(($checkbox) => {
        if ($checkbox.is(':checked')) {
            cy.log('Checkbox is checked')
        } else {
            cy.log('Checkbox is unchecked')
        }
    })
})

Given('User login to CES as Franchisee user', () => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('FranchiseUser'), Cypress.env('PASSWORD'))
    })
})

Given('User login to CES as Concept Manager user', () => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('ConceptManagerUser'), Cypress.env('PASSWORD'))
    })
})

Given('User login to CES as Franchise Consultant user', () => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('FranchiseConsultant'), Cypress.env('PASSWORD'))
    })
})