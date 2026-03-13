/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
import SideBar from '../../../support/page-objects/sideBar';
import FranchisePostalCodesPage from '../../../support/page-objects/franchisePostalCodesPage';

const homePage = new HomePage();
const sideBar = new SideBar();
const franchsiePostalCodesPage = new FranchisePostalCodesPage();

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
    cy.waitUntil(() => sideBar.getPostalCodeMenu().click({ force: true }))
    cy.wait(3000)
})

Then('User can see Franchise Postal Codes page',()=> {
    cy.waitUntil(() => franchsiePostalCodesPage.getHeader().should('be.visible').should('have.text', data.pageTitle))
})

And('User can see Select Concept dropdown, Address field and Search button',()=> {
    cy.waitUntil(() => franchsiePostalCodesPage.selectConceptDropdown().should('be.visible'))
    cy.waitUntil(() => franchsiePostalCodesPage.addressInputBox().should('be.visible'))
    cy.waitUntil(() => franchsiePostalCodesPage.searchBtn().should('be.visible'))
})

Then('User can see a grid table with available headers that match to the data list',()=> {
    cy.waitUntil(() => franchsiePostalCodesPage.headerNamelist().each((header,index)=> {
       var actualHeadersName= header.text()
       expect(actualHeadersName).to.equal(data.headersName[index])
    }))
})

When('User enter a valid zipcode in the address input box',()=> {
    cy.waitUntil(() => franchsiePostalCodesPage.addressInputBox().clear().type(data.postalCode))
})

And('User clicks on Search button',()=> {
    cy.waitUntil(() => franchsiePostalCodesPage.searchBtn().click())
})

Then('Verify user can see Franchise territories details present in the table',()=> {
    cy.waitUntil(() => franchsiePostalCodesPage.tableContent().should('have.descendants','tr'))
})

When('User enter an invalid zipcode in the address input box',()=> {
    cy.waitUntil(() => franchsiePostalCodesPage.addressInputBox().clear().type(data.invalidPostalCode))
})

Then('Verify user can not see Franchise territories details',()=> {
    cy.waitUntil(() => franchsiePostalCodesPage.tableContent().should('not.have.descendants','tr'))
})

When('User select a concept from dropdown',()=> {
  cy.waitUntil(() => franchsiePostalCodesPage.conceptSelector().select(data.concept, {force: true}))
})