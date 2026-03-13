/// <reference types="Cypress" />

import dayjs from 'dayjs';

import { When, Then, Given, And, After } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import FranchisorRoyaltyManagementPage from '../../../support/page-objects/franchisorRoyaltyManagementPage';

const sideBar = new SideBar();
const franchisorRoyaltyManagementPage = new FranchisorRoyaltyManagementPage();

let data = {};

var frequency
var historicalYearDay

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
    var year = data.historicalYear[0]
    historicalYearDay = ""
    
    cy.addReportingPeriod(frequency,year,historicalYearDay)
})

When('Reporting Period is Added for Weekly Frequency', () => {
    frequency = data.frequency[1]
    var year = data.historicalYear[1]
    historicalYearDay = data.historicalYearDay

    cy.addReportingPeriod(frequency,year,historicalYearDay)
    var currentDate = dayjs().format('MM/DD/YYYY');
    var dateArray = currentDate.split("/")
    var expYear = Number(dateArray[2]) + 1;
    cy.get('#beginningReportingPeriodDate').click().type(currentDate)
    cy.get('#endReportingPeriodDate').click().type(dateArray[0]+"/"+dateArray[1]+"/"+expYear)
    franchisorRoyaltyManagementPage.getLoadPeriodBtn().click()
})

When('Reporting Period is Added for Annual Frequency', () => {
    frequency = data.frequency[2]
    var year = data.historicalYear[2]
    historicalYearDay = ""

    cy.addReportingPeriod(frequency,year,historicalYearDay)
})

When('Reporting Period is Added for Twice Monthly Frequency', () => {
    frequency = data.frequency[3]
    var year = data.historicalYear[3]
    historicalYearDay = "" 

    cy.addReportingPeriod(frequency,year,historicalYearDay)

   
})

Then('Error Message should be displayed', () => {
    var alertMsg = data.alertMsg

    cy.on('window:alert',(str)=> 
    { 
        expect(str).to.equal(alertMsg) //validate alert
    }).then(function()
    {
        cy.wait(2000)
        franchisorRoyaltyManagementPage.getLoadedPeriodTable().should('be.visible')
        cy.wait(2000)
    })

   
})