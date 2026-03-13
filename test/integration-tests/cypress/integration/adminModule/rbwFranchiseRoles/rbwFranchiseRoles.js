// / <reference types="Cypress" />
import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import WebLocationInfo from '../../../support/page-objects/webLocationInfo';
import LicensePage from '../../../support/page-objects/licensesPage';
import CallTrackingPage from '../../../support/page-objects/callTrackingPage';
import SocialMediaPage from '../../../support/page-objects/socialMediaPage';
import ServiceOfferedPage from '../../../support/page-objects/serviceOfferedPage';
import HoursOfOperationPage from '../../../support/page-objects/hoursOfOperationpage';

const sideBar = new SideBar();
const verifyTabs = new VerifyTabs();
const franchiseProfilePage = new FranchiseProfilePage();
const webLocationInfo = new WebLocationInfo(); 
const licensePage = new LicensePage();
const callTrackingPage = new CallTrackingPage();
const socialMediaPage = new SocialMediaPage(); 
const serviceOfferedPage = new ServiceOfferedPage();
const hoursOfOperationPage = new HoursOfOperationPage();

Given('User login with Franchise role access', () => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('FranchiseUser'), Cypress.env('PASSWORD'))
    })
});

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

When('User select the franchise from left menu bar and select a franchise',()=> {
    cy.waitUntil(() => sideBar.selectFranchise().click())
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
})

And('User select the default Franchise Web Location from dropdown',()=> {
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

Then('Verify user can not access Web Location Info page elements present under Website Business Info Page',()=> {
    webLocationInfo.toggleBtn().should('have.attr', 'disabled')
    webLocationInfo.FirstNameInputField().should('have.attr', 'disabled')
    webLocationInfo.LastNameInputField().should('have.attr', 'disabled')
    webLocationInfo.LocationNameInputField().should('have.attr', 'disabled')
    webLocationInfo.DBAShortNameInputField().should('have.attr', 'disabled')
    webLocationInfo.WebsiteUrlInputField().should('have.attr', 'disabled')
    webLocationInfo.MarketingIdInputField().should('have.attr', 'disabled')
    webLocationInfo.MainPhoneInputField().should('have.attr', 'disabled')
    webLocationInfo.MainEmailInputField().should('have.attr', 'disabled')
    webLocationInfo.CountryInputField().should('have.attr', 'disabled')
    webLocationInfo.Address1InputField().should('have.attr', 'disabled')
    webLocationInfo.Address2InputField().should('have.attr', 'disabled')
    webLocationInfo.CityInputField().should('have.attr', 'disabled')
    webLocationInfo.StateInputField().should('have.attr', 'disabled')
    webLocationInfo.PostalCodeInputField().should('have.attr', 'disabled')
    webLocationInfo.SaveButton().should('have.attr', 'disabled')
})

And('Verify user can not access Licence page elements present under Website Business Info Page',()=> {
    cy.waitUntil(() => licensePage.licensesTab().should('have.text','Licenses')).click()
    cy.wait(1000)
    licensePage.addNewLicenseBtn().should('have.attr', 'disabled')
})

And('Verify user can not access Call Tracking page elements present under Website Business Info Page',()=> {
    cy.waitUntil(() => callTrackingPage.callTrackingTab().should('have.text','Call Tracking')).click()
    cy.wait(1000)
    callTrackingPage.customPropertyTypeAddBtn().should('have.attr', 'disabled')
})

And('Verify user can not access Social Media page elements present under Website Business Info Page',()=> {
    cy.waitUntil(() => socialMediaPage.socialMediaTab().should('have.text','Social Media')).click()
    cy.wait(1000)
    socialMediaPage.GBMURLUpdateBtn().should('have.attr', 'disabled')
    socialMediaPage.URLAddBtn().should('have.attr', 'disabled')
    socialMediaPage.postalCodeAddBtn().should('have.attr', 'disabled')
})

And('Verify user can not access Service Offererd page elements',()=> {
    cy.waitUntil(() => verifyTabs.selectServicesOffered().should('be.visible').click({ force: true }))
    cy.wait(3000)
    serviceOfferedPage.residentialDropdown().each(($el)=> {
        cy.wrap($el).should('have.attr', 'disabled')
    })
    serviceOfferedPage.commercialDropdown().each(($el)=> {
        cy.wrap($el).should('have.attr', 'disabled')
    })
})

And('Verify user can not access Hours of Operation page elements',()=> {
    cy.waitUntil(() => verifyTabs.selectHoursofOperation().should('be.visible').click({ force: true }))
    cy.wait(2000)
    hoursOfOperationPage.selectStartTime().each(($el)=> {
        cy.wrap($el).should('have.attr', 'disabled')
    })
    hoursOfOperationPage.selectEndTime().each(($el)=> {
        cy.wrap($el).should('have.attr', 'disabled')
    })
})

Given('User login with Franchise Employee role access',()=> {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('FranchiseeEmployeeUser'), Cypress.env('PASSWORD'))
    })
})

Then('Verify user can not access Web Location Info page element present under Website Business Info Page',()=> {
    webLocationInfo.SaveButton().should('have.attr', 'disabled')
})

Given('User login with Franchisee CSR role access',()=> {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('FranchiseeCSRUser'), Cypress.env('PASSWORD'))
    })
})

// And('User navigate to Franchise Profile tab and select a Franchise',()=> {
//     cy.waitUntil(() => sideBar.getMenuButton().click())
//     cy.wait(3000)
//     cy.get('body').then((body) => {
//         if (body.find('i.expansion-link-state-icon.fa.fa-angle-down').length > 0) {
//             cy.get('i.expansion-link-state-icon.fa.fa-angle-down').each(($el) => {
//                 cy.wrap($el).click()
//             })
//             cy.waitUntil(() => sideBar.getAdministrationMenu().should('be.visible').click())
//         }
//         else {
//             cy.waitUntil(() => sideBar.getAdministrationMenu().should('be.visible').click())
//         }
//     })
//     cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))
//     cy.wait(3000)
//     franchiseProfilePage.editProfile().first().click({ force: true })
//     cy.wait(3000)
// })

