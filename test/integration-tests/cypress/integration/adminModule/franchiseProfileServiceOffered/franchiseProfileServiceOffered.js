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

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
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

Given('User can see Service Offered tab on Web Location Franchise Profile page', () => {
    // Select Franchise Profile by filtering License
    const locations = ["ASV20266", "MHM22457", "HMC58090", "MRR99999", "MRE20011"]   //These are some locations of Service titan Brands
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
    cy.wait(30000)
    verifyTabs.selectServicesOffered().should('be.visible')
})

When('User clicks on Service Offered tab', () => {
    verifyTabs.selectServicesOffered().click({ force: true })
    cy.wait(2000)
})

Then('Verify user can see Service Titan Mapping column', () => {
    serviceOfferedPage.serviceTitanMapping().should('be.visible')
})

And('Verify user can see list of services should disaplying in alphabetical order', () => {
    serviceOfferedPage.servicesList().then($list => {
        const items = $list.text()
        const servicesList = items.split('\n')
        cy.log(servicesList)
        // Check if the lines are sorted alphabetically
        const sortedLines = [...servicesList].sort();
        // Assert that the original lines are equal to the sorted lines
        expect(servicesList).to.deep.equal(sortedLines);
    });
})

Given('User select MDG Auto location',()=> {
    const locations = ["MDG20304", "MDG20321", "MDG20322", "MDG20325", "MDG20329"]   // Some of MDG Auto locations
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
    cy.wait(30000)
    verifyTabs.selectServicesOffered().should('be.visible')
})

Then('Verify user can see Auto in franchise-web-location-services-offered-tabs',()=> {
    serviceOfferedPage.auto().should('exist')
})

And('Verify user can not see Residential and commercial in franchise-web-location-services-offered-tabs',()=> {
    serviceOfferedPage.residential().should('not.exist')
    serviceOfferedPage.commercial().should('not.exist')
})

Given('User select MDG Home & Business location',()=> {
    const locations = ["MDG20093", "MDG20320", "MDG20326", "MDG20045", "MDG20311"]   // Some of MDG Home & Business locations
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
    cy.wait(30000)
    verifyTabs.selectServicesOffered().should('be.visible')
})

Then('Verify user can not see Auto in franchise-web-location-services-offered-tabs',()=> {
    serviceOfferedPage.auto().should('not.exist')
})

And('Verify user can see Residential and commercial in franchise-web-location-services-offered-tabs',()=> {
    serviceOfferedPage.residential().should('exist')
    serviceOfferedPage.commercial().should('exist')
})