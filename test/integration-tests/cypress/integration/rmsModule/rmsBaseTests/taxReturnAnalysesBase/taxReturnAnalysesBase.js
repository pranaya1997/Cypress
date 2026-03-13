/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../../support/page-objects/homePage';
import SideBar from '../../../../support/page-objects/sideBar';
import TaxReturnAnalysesPage from '../../../../support/page-objects/taxReturnAnalysesPage';


const homePage = new HomePage();
const sideBar = new SideBar();
const taxReturnAnalysesPage = new TaxReturnAnalysesPage();

let data = {};

before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('taxReturnAnalyses').then(function(jsonData)
    {
        data = jsonData
    })
});

Given('Visible Menu Items', () => {
    sideBar.getMenuButton().click()   
});
  
When('I click on Tax Return Analyses Option', () => {
    sideBar.getTaxReturnAnalysesMenu().click({ force: true})
});

Then('All fields should be visible', () => {
    taxReturnAnalysesPage.getConceptDropdown().should('be.visible')
    taxReturnAnalysesPage.getFranchisorDropdown().should('be.visible')
    taxReturnAnalysesPage.getFranchiseDropdown().should('be.visible')
});



Given('Franchise Details', () => {
    sideBar.getMenuButton().click()
    sideBar.getTaxReturnAnalysesMenu().click({ force: true}).wait(3000) 

    var concept = data.concept
    var franchisor = data.franchisor
    var franchise = data.franchise

cy.selectContract(concept,franchisor,franchise).then(function() 
{

    taxReturnAnalysesPage.getNewAnalysisButton().click()
    
})
 });
  
And('Click on Year DropDown', () => {
    taxReturnAnalysesPage.getYearDropdown().click()
});

Then('Verify the Year', () => {
    var year = data.year
    cy.get('li.k-item').should('contain', year);
});

after(() => {
    homePage.getUserID().click({ force: true})
    homePage.getLogoutButton().click({ force: true})
})