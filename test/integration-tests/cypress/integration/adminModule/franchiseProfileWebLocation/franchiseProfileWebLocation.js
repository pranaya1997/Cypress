// / <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import WebLocationInfo from '../../../support/page-objects/webLocationInfo';
import LicensePage from '../../../support/page-objects/licensesPage';
import CustomPropertiesPage from '../../../support/page-objects/customPropertiesPage'; 
import SocialMediaPage from '../../../support/page-objects/socialMediaPage';
import RegionsPage from '../../../support/page-objects/regionsPage';
import CallTrackingPage from '../../../support/page-objects/callTrackingPage';

const homePage = new HomePage();
const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const verifyTabs = new VerifyTabs();
const webLocationInfoPage = new WebLocationInfo();
const licensePage = new LicensePage();
const customPropertiesPage = new CustomPropertiesPage();
const callTrackingPage = new CallTrackingPage();
const socialMediaPage = new SocialMediaPage();
const regionsPage = new RegionsPage();

let data = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function() {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('franchiseProfileData').then(function(jsonData) {
        data = jsonData
    })
});

Given('Visible Menu Items', () => {
    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getAdministrationMenu().click())
});
  
When('I click on Franchise Profiles Option', () => {
    cy.waitUntil(() =>sideBar.getFranchiseProfileMenu().click({ force: true}))
});

And('I select a Franchise',()=> {
    // Select Franchise Profile by filtering License
    const locations = ["MRR99999","DVW99999"] 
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

Then('Verify Web Location Franchise Profile should display',()=> {
    verifyTabs.pageTitle().should('have.text' , 'Web Location Franchise Profile')
})

And('Verify i can see Fransconnect data website URL',()=> {
    verifyTabs.franconnectdataWebsiteURL().should('be.visible')
})

Then('Verify I can see list of available franchise web locations under the dropdown options',()=> {
    // Print all availbale Web Locations
    verifyTabs.selectFranchiseWeblocation().click({ force: true });
    cy.wait(3000); // Wait for the dropdown to appear
    verifyTabs.selectOption().then(options => {
        // Iterate through each option and print its text
        options.each((index, option) => {
            cy.log(`Option ${index + 1}: ${option.textContent}`);
        });
    })
})

Given('I login with DigitalReadOnly access',()=> {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('DigitalReadOnlyUser'),Cypress.env('PASSWORD'))
    })
})

Then('Verify i can not access Web Location Info tab',()=> {
    webLocationInfoPage.toggleBtn().should('have.attr', 'disabled');
    webLocationInfoPage.FirstNameInputField().should('have.attr', 'disabled');
    webLocationInfoPage.LastNameInputField().should('have.attr', 'disabled');
    webLocationInfoPage.LocationNameInputField().should('have.attr', 'disabled');
    webLocationInfoPage.DBAShortNameInputField().should('have.attr', 'disabled');
    webLocationInfoPage.WebsiteUrlInputField().should('have.attr', 'disabled');
    webLocationInfoPage.MarketingIdInputField().should('have.attr', 'disabled');
    webLocationInfoPage.MainPhoneInputField().should('have.attr', 'disabled');
    webLocationInfoPage.MainEmailInputField().should('have.attr', 'disabled');
    webLocationInfoPage.CountryInputField().should('have.attr', 'disabled');
    webLocationInfoPage.Address1InputField().should('have.attr', 'disabled');
    webLocationInfoPage.Address2InputField().should('have.attr', 'disabled');
    webLocationInfoPage.CityInputField().should('have.attr', 'disabled');
    webLocationInfoPage.StateInputField().should('have.attr', 'disabled');
    webLocationInfoPage.PostalCodeInputField().should('have.attr', 'disabled');
    webLocationInfoPage.SaveButton().should('have.attr', 'disabled');
})

And('I navigate to License tab',()=> {
    licensePage.licensesTab().should('have.text','Licenses').click()
    cy.wait(1000)
})

Then('Verify i can not access License tab',()=> {
    licensePage.addNewLicenseBtn().should('have.attr', 'disabled')
})

And('I navigate to Custom Properties tab',()=> {
    customPropertiesPage.customPropertiesTab().should('have.text','Custom Properties').click()
    cy.wait(1000)
})

Then('Verify i can not access Custom Properties tab',()=> {
    customPropertiesPage.addBtn().should('have.attr', 'disabled')
})

And('I navigate to Call Tracking tab',()=> {
    callTrackingPage.callTrackingTab().should('have.text','Call Tracking').click()
    cy.wait(1000)
})

Then('Verify i can not access Call Tracking tab',()=> {
    callTrackingPage.customPropertyTypeAddBtn().should('have.attr', 'disabled')
})

And('I navigate to Social Media tab',()=> {
    socialMediaPage.socialMediaTab().should('have.text','Social Media').click()
    cy.wait(1000)
})

Then('Verify i can not access Social Media tab',()=> {
    socialMediaPage.GBMURLUpdateBtn().should('have.attr', 'disabled')
    socialMediaPage.enterURL().should('have.attr', 'disabled')
    socialMediaPage.postalCodeTextbox().should('have.attr', 'disabled')
})

And('I navigate to Regions tab',()=> {
    regionsPage.regionsTab().should('have.text','Regions').click()
    cy.wait(1000)
})

Then('Verify i can not access Regions tab',()=> {
    regionsPage.regionAddBtn().should('have.attr', 'disabled')
})