/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
import SideBar from '../../../support/page-objects/sideBar';
import PostalCodeSearchPage from '../../../support/page-objects/postalCodeSearchPage';

const homePage = new HomePage();
const sideBar = new SideBar();
const postalCodeSearchPage = new PostalCodeSearchPage();

let data = {};
var conceptList = []

before(()=> {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
})

beforeEach(() => {
    cy.fixture('postalCodeSearchData').then(function (jsonData) {
        data = jsonData
    })
});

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

When('User select Postal Code Search tab present under Adminstration',()=> {
    cy.waitUntil(() => sideBar.getPostalCodesMenu().click({ force: true }))
    cy.wait(5000)
})

Then('User can see Franchise Postal Code page should display',()=> {
    cy.waitUntil(() => postalCodeSearchPage.getHeader().should('be.visible').should('have.text', data.pageTitle))
})

Given('User select any concept from dropdown list',()=> {
    cy.waitUntil(() => postalCodeSearchPage.selectConcept().click())
    cy.waitUntil(() => postalCodeSearchPage.conceptList().each(($el,index)=> {
       var conceptName= $el.text()
        if(conceptName.includes(data.concept)) {
            cy.wrap($el).eq(index).click()
        }
    }))
    cy.wait(10000)
})

And('User select any franchise for selected concept',()=> {
    const randomNumber = Math.floor(Math.random() * 10) + 1;
    cy.waitUntil(() => postalCodeSearchPage.selectFranchise().should('be.visible').click())
    cy.waitUntil(() => postalCodeSearchPage.FranchiseList().eq(randomNumber).click({force: true}))
})

When('User clicks on Search Franchise zipcodes button',()=> {
    cy.waitUntil(() => postalCodeSearchPage.searchFranchiseZipCodesBtn().click())
    cy.wait(3000)
})

Then('User can see a grid table with available headers that match to the data list',()=> {
    cy.waitUntil(() => postalCodeSearchPage.tableHeadersName().each((header,index)=> {
       var actualHeadersName= header.text()
       expect(actualHeadersName).to.equal(data.tableHeadersName[index])
    }))
})

And('User can see all available zipcodes relevent to that selected franchise',()=> {
    cy.waitUntil(() => postalCodeSearchPage.postalCodes().each(($el)=> {
       var postalCodes = $el.text()
       cy.log(postalCodes)
       expect(postalCodes).to.have.length.greaterThan(1);
    }))
})

Given('User enter a postal code',()=> {
    cy.waitUntil(() => postalCodeSearchPage.franchisesByPostalCodeInputBox().type(data.postalCode))
})

When('User clicks on Find Matching Zipcodes button',()=> {
    cy.waitUntil(() => postalCodeSearchPage.findMatchingZipcodesBtn().click())
})

And('User can see all available Franchises relevent to that selected zipcode',()=> {
    cy.waitUntil(() => postalCodeSearchPage.franchises().each(($el)=> {
        var franchises = $el.text()
        cy.log(franchises)
        expect(franchises).to.have.length.greaterThan(1);
     }))
})