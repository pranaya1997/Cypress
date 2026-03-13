/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import { generateRandomString } from '../../../support/generic-library/commonGenericFunctions';
import HomePage from '../../../support/page-objects/homePage';
import SideBar from '../../../support/page-objects/sideBar';
import MarketingAdminPage from '../../../support/page-objects/marketingAdminPage';

const homePage = new HomePage();
const sideBar = new SideBar();
const marketingAdminPage = new MarketingAdminPage();

var latitude;
var longitude;

var contactAssignmentName = generateRandomString(5);

before(()=> {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
})

Given('User can see Adminstration tab in left menu bar', () => {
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

When('User clicks on Marketing Admin Option', () => {
    cy.waitUntil(() => sideBar.getMarketingMenu().click())
    cy.wait(10000)
});

Then('User clicks on Photo Categories', () => {
    cy.waitUntil(() => marketingAdminPage.clickPhotoCategories())
});

And('User should be able to see Category Name', () => {
    cy.waitUntil(() => marketingAdminPage.categoryNameTitle().should('be.visible'))
});

Then('User navigates to Contact Assignments tab',()=> {
    cy.waitUntil(() => marketingAdminPage.contactAssignmentsTab().click())
})

And('User enters Contact Assignment Name',()=> {
    cy.waitUntil(() => marketingAdminPage.contactAssignmentNameTextBox().type(contactAssignmentName +' Test'))
})

And('User select a brand from dropdown options',()=> {
    cy.waitUntil(() => marketingAdminPage.brandTextBox().type('MLY'))
    cy.waitUntil(() => marketingAdminPage.BrandsFromDropdown().eq(0).click())
    cy.waitUntil(() => marketingAdminPage.brandTextBox().type('{esc}')) // Just to click outside of dropdown
})

Then('User fills Email Subject and Email Body',()=> {
    cy.waitUntil(() => marketingAdminPage.emailSubjectTextBox().type('Email Subject Test'))
    cy.waitUntil(() => marketingAdminPage.emailBodyTextBox().type('Email Body Test'))
    cy.wait(3000)
})

And('User clicks on Create New button',()=> {
    cy.waitUntil(() => marketingAdminPage.createNewBtn().click())
})

Given('User select a contact assgnment type from dropdown options',()=> {
    cy.waitUntil(() => marketingAdminPage.selectContactAssignmentType().select(0))
})

Then('User update Email Subject and Email Body',()=> {
    cy.waitUntil(() => marketingAdminPage.emailSubjectTextBox().clear().type('Email Subject Updated'))
    cy.waitUntil(() => marketingAdminPage.emailBodyTextBox().clear().type('Email Body Updated'))
    cy.wait(3000)
})

And('User clicks on Update button',()=> {
    cy.waitUntil(() => marketingAdminPage.updateBtn().click())
})

Then('User clicks on Web Location Push Pin tab',()=> {
    cy.waitUntil(() => marketingAdminPage.webLocationPushPinTab().click())
})

And('User can see select concept and select weblocation dropdown options',()=> {
    cy.waitUntil(() => marketingAdminPage.selectConceptInputBox().should('be.visible'))
    cy.waitUntil(() => marketingAdminPage.selectWebLocationInputBox().should('be.visible'))
})

Given('User select concept form select concept dropdown options',()=> {
    cy.waitUntil(() => marketingAdminPage.selectConceptToggleBtn().trigger('mouseover').click({force:true}))
    cy.wait(5000)
    cy.waitUntil(() => marketingAdminPage.selectConceptFromDropdownOptions().first().click())
    cy.wait(5000)
})

And('User select web location from select web location dropdown options',()=> {
    cy.waitUntil(() => marketingAdminPage.selectWebLocationToggleBtn().trigger('mouseover').click({force:true}))
    cy.wait(2000)
    cy.waitUntil(() => marketingAdminPage.selectWebLocationFromDropdownOptions().first().click())
    cy.wait(2000)
})

And('User update latitude and longitude of selected weblocation',()=> {
    cy.waitUntil(() => marketingAdminPage.latitudeTextbox().then((value)=> {
        latitude = value.text()
    }))
    cy.waitUntil(() => marketingAdminPage.longitudeTextBox().then((value)=> {
        longitude = value.text()
    }))
    const randomFourDigitNumber = Math.floor(Math.random() * 9000) + 1000;
    const randomDecimal = randomFourDigitNumber / 100;
    cy.waitUntil(() => marketingAdminPage.latitudeTextbox().clear().type(randomDecimal))
    cy.waitUntil(() => marketingAdminPage.longitudeTextBox().clear().type(randomDecimal))
    cy.waitUntil(() => marketingAdminPage.updateBtn().click())
})

When('User clicks on update button',()=> {
    cy.waitUntil(() => marketingAdminPage.updateBtn().click())
})

Then('Verify a successfull toaster message should display',()=> {
    cy.waitUntil(() => marketingAdminPage.toasterMsg().should('contain','Operation Successful'))
})

And('User reset those latitude and longitude to previous value',()=> {
    cy.waitUntil(() => marketingAdminPage.latitudeTextbox().clear().type(latitude))
    cy.waitUntil(() => marketingAdminPage.longitudeTextBox().clear().type(longitude))
    cy.waitUntil(() => marketingAdminPage.updateBtn().click())
})

after(() => {
    homePage.getUserID().click({ force: true })
    homePage.getLogoutButton().click({ force: true })
})