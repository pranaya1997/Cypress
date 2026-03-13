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
    cy.fixture('fddManagementRoyaltyScaleBasedOnDropDownData').then(function(jsonData)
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

Then('Royalty Scale Based On drop down should contain text equal to Find Scale Based On drop down', () => {
    var findScaleBasedOnTxt
    var rowCount = 0

    cy.waitUntil(() =>cy.get(':nth-child(2) > .find-scale > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-select > .k-icon').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible')).then(function()
    {
        cy.log("In General Tab")
        fddManagementPage.getFindScaleBasedOnDD().then(function($value)
        {
            findScaleBasedOnTxt = $value.text()
            cy.log("findScaleBasedOnTxt>>>>"+findScaleBasedOnTxt)
        })
        .then(function()
        {
            cy.log("findScaleBasedOnTxt>>>>"+findScaleBasedOnTxt)
            cy.log("Proceeding to Royalties Tab")
            fddManagementPage.getRoyaltiesTab().click().wait(2000).then(function()
            {   
                cy.get('#rrp-table>table>tbody').find('tr').each(($el, index, $list) =>
                {
                    rowCount++
                    cy.log("rowCount>>>>"+rowCount)
                }).then(function()
                {
                    fddManagementPage.getPlanIDCell(rowCount).click().then(function()
                    {
                        cy.wait(2000)
                        fddManagementPage.getRoyaltyScaleBasedOnDDValue().then(function($value)
                        {
                            expect(findScaleBasedOnTxt).to.eq($value.text())
                        })
                    })
                })
            })
        })
    })
});

And('Royalty Scale Based On drop down should be non editable', () => {
    fddManagementPage.getRoyaltyScaleBasedOnLabel().should('be.visible')
    fddManagementPage.getRoyaltyScaleBasedOnDD().should('be.disabled')
});

And('Find Scale Based On drop down value is changed', () => {
    var findScaleOption = data.findScaleOption

    fddManagementPage.getFindScaleBasedOnDD().then(function($element)
    {
        initialOption = $element.text()
    }).then(function()
    {
        cy.log("initial>>>>"+initialOption)
        fddManagementPage.getFindScaleBasedOnDD().click().then(function()
        {
            cy.get('ul:visible>li').contains(findScaleOption).then(option => 
            {
                cy.wrap(option).contains(findScaleOption)
                option[0].click()
            })
        }).then(function()
        {
            cy.wait(1000)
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
});

after(() => {
    fddManagementPage.getGeneralTab().click().then(function()
    {
        fddManagementPage.getFindScaleBasedOnDD().click().then(function()
        {
            cy.get('ul:visible>li').contains(initialOption).then(option => 
            {
                cy.wrap(option).contains(initialOption)
                option[0].click()
            })
        }).then(function()
        {
            cy.wait(1000)
            fddManagementPage.getSaveAllButton().click().wait(1000).then(function()
            {
                cy.waitUntil(() =>cy.get('#saveAllBtn').should('not.have.attr','class','pure-button ng-isolate-scope loading'))
                cy.waitUntil(() =>cy.get('#saveAllBtn').should('have.attr','class','pure-button ng-isolate-scope'))
            })
        })     
    })
})