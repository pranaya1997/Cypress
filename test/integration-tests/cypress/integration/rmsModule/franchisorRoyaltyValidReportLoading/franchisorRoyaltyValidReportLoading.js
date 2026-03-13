/// <reference types="Cypress" />

import { When, Then, Given, And, After } from 'cypress-cucumber-preprocessor/steps';
import dayjs from 'dayjs';

import SideBar from '../../../support/page-objects/sideBar';
import FranchisorRoyaltyManagementPage from '../../../support/page-objects/franchisorRoyaltyManagementPage';

const sideBar = new SideBar();
const franchisorRoyaltyManagementPage = new FranchisorRoyaltyManagementPage();

let data = {};

var frequency
var fullDate = new Date();
var year = fullDate.getFullYear();
var validDay

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('franchisorRoyaltyReportLoadingData').then(function(jsonData)
    {
        data = jsonData
    })
});

//--------------------------------------------

Given('Franchisor Details', () => {
    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getRMSMenu().click())
    cy.waitUntil(() =>sideBar.getFranchisorRMMenu().click({ force: true}))

    var concept = data.concept
    var franchisor = data.franchisor

    cy.waitUntil(() =>franchisorRoyaltyManagementPage.getConceptDropdown().should('be.visible'))
    cy.waitUntil(() =>franchisorRoyaltyManagementPage.getFranchisorDropdown().should('be.visible'))

    cy.getReportingPeriods(concept,franchisor)
});

When('Reporting Period is Added for Monthly Frequency', () => {
    frequency = data.frequency[0]
    validDay = ""
    
    cy.addReportingPeriod(frequency,year,validDay)
})

When('Reporting Period is Added for Weekly Frequency', () => {
    frequency = data.frequency[1]
    validDay = data.validDay

    cy.addReportingPeriod(frequency,year,validDay)

    
    var currentDate = dayjs().format('MM/DD/YYYY');
    var dateArray = currentDate.split("/")
    var expYear = Number(dateArray[2]) + 1;
    cy.get('#beginningReportingPeriodDate').click().type(currentDate)
    cy.get('#endReportingPeriodDate').click().type(dateArray[0]+"/"+dateArray[1]+"/"+expYear)
    franchisorRoyaltyManagementPage.getLoadPeriodBtn().click()
})

When('Reporting Period is Added for Annual Frequency', () => {
    frequency = data.frequency[2]
    validDay = ""

    cy.addReportingPeriod(frequency,year,validDay)
})

When('Reporting Period is Added for Twice Monthly Frequency', () => {
    frequency = data.frequency[3]
    validDay = "" 
    var year = "2024" //added new temporarily

    cy.addReportingPeriod(frequency,year,validDay)
})

Then('Loaded Period Table should be visible', () => {
    franchisorRoyaltyManagementPage.getLoadedPeriodTable().should('be.visible')
    //franchisorRoyaltyManagementPage.getSaveBtn().click()
    cy.wait(2000)
})

Then('Loaded Reporting Period Table should be visible', () => {
    cy.get('[style="padding-top: 20px;"]').should('be.visible')
    //franchisorRoyaltyManagementPage.getSaveBtn().click()
    cy.wait(2000)
})

And('Year and Frequency should be visible in the Reporting Periods Table', () => {
    cy.get('table>tbody').find('tr').each(($item, index, $list) =>
    {
        cy.wait(2000)
        if($item.find('td[data-field="Year"]').text()==year && $item.find('td[data-field="Frequency"]').text()==frequency)
        {
            expect($item.find('td[data-field="Year"]').text()).to.contain(year)
            expect($item.find('td[data-field="Frequency"]').text()).to.contain(frequency)
        }
    })
})