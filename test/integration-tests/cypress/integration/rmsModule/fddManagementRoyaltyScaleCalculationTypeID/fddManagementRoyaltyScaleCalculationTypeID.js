/// <reference types="Cypress" />

import { When, Then, Given, And, After } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import FDDManagementPage from '../../../support/page-objects/fddManagementPage';

const sideBar = new SideBar();
const fddManagementPage = new FDDManagementPage();

let data = {};

var initialOption

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('fddManagementRoyaltyScaleCalculationTypeIDData').then(function(jsonData)
    {
        data = jsonData
    })
});

//--------------------------------------------

Given('Franchisor Details for FDD', () => {
    sideBar.getMenuButton().should('be.visible').click()
    sideBar.getRMSMenu().click()
    sideBar.getFDDManagementMenu().click({ force: true })

    var concept = data.concept
    var franchisor = data.franchisor

    cy.selectFDDFranchise(concept,franchisor)
});
  
When('Year is selected', () => {
    var year = data.year

    cy.wait(2000)
    cy.waitUntil(() =>fddManagementPage.getRow(year).should('be.visible'))
    fddManagementPage.getRow(year).click().wait(2000)
});

And('Royalty Scale Calculation Type drop down value is changed', () => {
    var royaltyScaleCal = data.royaltyScaleCal

    cy.waitUntil(() =>fddManagementPage.getRoyaltyScaleCalTypeDDnew().should('be.visible'))

    fddManagementPage.getRoyaltyScaleCalTypeDDnew().then(function($element)
    {
        initialOption = $element.text()
    }).then(function()
    {
        cy.log("initialOption>>>"+initialOption)
        fddManagementPage.getRoyaltyScaleCalTypeDDnew().click().wait(1000).then(function()
        {
            cy.get('ul:visible>li').contains(royaltyScaleCal).then(option => 
            {
                cy.wrap(option).contains(royaltyScaleCal)
                option[0].click(); 
            }).then(function()
            {
                fddManagementPage.getSaveAllButton().click().wait(1000).then(function()
                {
                    cy.waitUntil(() =>cy.get('#saveAllBtn').should('not.have.attr','class','pure-button ng-isolate-scope loading'))
                    cy.waitUntil(() =>cy.get('#saveAllBtn').should('have.attr','class','pure-button ng-isolate-scope'))
                }).then(function()
                {
                    cy.reload()
                    cy.wait(2000)
                })
            })
        })    
    })
});

Then('Royalty Scale Calculation Type drop down value should reflect the newly selected option', () => {
    var royaltyScaleCal = data.royaltyScaleCal

    cy.waitUntil(() =>fddManagementPage.getDDTextnew().should('have.text',royaltyScaleCal))
});

after(() => {
    fddManagementPage.getGeneralTab().click().then(function()
    {
        fddManagementPage.getRoyaltyScaleCalTypeDDnew().click().wait(1000).then(function()
        {
            cy.get('ul:visible>li').contains(initialOption).then(option => 
            {
                cy.wrap(option).contains(initialOption)
                option[0].click(); 
            }).then(function()
            {
                fddManagementPage.getSaveAllButton().click().wait(1000).then(function()
                {
                    cy.waitUntil(() =>cy.get('#saveAllBtn').should('not.have.attr','class','pure-button ng-isolate-scope loading'))
                    cy.waitUntil(() =>cy.get('#saveAllBtn').should('have.attr','class','pure-button ng-isolate-scope'))
                }).then(function()
                {
                    cy.reload()
                    cy.wait(2000)
                })
            })
        })     
    })
})