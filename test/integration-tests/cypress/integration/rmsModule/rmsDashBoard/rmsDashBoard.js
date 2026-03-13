/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import SideBar from '../../../support/page-objects/sideBar';
import RmsDashBoardPage from '../../../support/page-objects/rmsDashBoardPage';
import HomePage from '../../../support/page-objects/homePage';
const sideBar = new SideBar();
const rmsDashBoardPage = new RmsDashBoardPage();
const homePage = new HomePage();
let data = {};
var PeriodRange = 3;

// Login to each scenario
before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
    cy.fixture('rmsDashBoardData').then(function (jsonData) {
        data = jsonData
    })
});

// Verify overview information in the sales variance tab when no of periods is default
Given('Select concept,date and number of periods as default', () => {
    sideBar.getMenuButton().click()
    sideBar.getRMSDashBaordMenu().click({ force: true })
    rmsDashBoardPage.getConceptSelection().type(data.concept)
    cy.wait(3000)
    rmsDashBoardPage.clickConcept().click({ force: true })
    rmsDashBoardPage.getDate().type(data.date)
});

When('Click on Submit', () => {
    rmsDashBoardPage.getSubmit().click({ force: true })
});

Then('user should able to see high level overview of that information when no of periods is default', () => {
    rmsDashBoardPage.clickExpand().click()
    rmsDashBoardPage.totalCount().contains(data.count)
    rmsDashBoardPage.getLicenseNumber().should('be.visible')
    rmsDashBoardPage.getFranchiseeName().should('be.visible')
    rmsDashBoardPage.getDBA().should('be.visible')
    rmsDashBoardPage.getPeriod().should('be.visible')
    rmsDashBoardPage.getPeriod1().should('be.visible')
    rmsDashBoardPage.getFeeVariance().should('be.visible')
    rmsDashBoardPage.getPage().should('be.visible')
    rmsDashBoardPage.getItems().should('be.visible')
});

Given('User enter period report range as {string}', () => {
    rmsDashBoardPage.enterNumbersOfPeriods().type('{selectAll}').type(PeriodRange)
    PeriodRange = PeriodRange + 1;
})

Then('User verify period, period 1 and period 2 are displayed', ()=> {
    rmsDashBoardPage.clickExpand().click()
    rmsDashBoardPage.getPeriod().should('be.visible')
    rmsDashBoardPage.getPeriod1().should('be.visible')
    rmsDashBoardPage.getPeriod2().should('be.visible')
})

Then('User verify period, period 1, period 2 and period 3 are displayed', ()=> {
    rmsDashBoardPage.clickExpand().click()
    rmsDashBoardPage.getPeriod().should('be.visible')
    rmsDashBoardPage.getPeriod1().should('be.visible')
    rmsDashBoardPage.getPeriod2().should('be.visible')
    rmsDashBoardPage.getPeriod3().should('be.visible')
})

Then('User verify period, period 1, period 2, period 3 and period 4 are displayed', ()=> {
    rmsDashBoardPage.clickExpand().click()
    rmsDashBoardPage.getPeriod().should('be.visible')
    rmsDashBoardPage.getPeriod1().should('be.visible')
    rmsDashBoardPage.getPeriod2().should('be.visible')
    rmsDashBoardPage.getPeriod3().should('be.visible')
    rmsDashBoardPage.getPeriod4().should('be.visible')
})

Then('User verify period, period 1, period 2, period 3, period 4 and period 5 are displayed', ()=> {
    rmsDashBoardPage.clickExpand().click()
    rmsDashBoardPage.getPeriod().should('be.visible')
    rmsDashBoardPage.getPeriod1().should('be.visible')
    rmsDashBoardPage.getPeriod2().should('be.visible')
    rmsDashBoardPage.getPeriod3().should('be.visible')
    rmsDashBoardPage.getPeriod4().should('be.visible')
    rmsDashBoardPage.getPeriod5().should('be.visible')
})


// Verify the data on the Sales variance tab
Then('User should see the data for respective fields', () => {
    rmsDashBoardPage.licenseNumberData().contains(data.licenseNumber)
    rmsDashBoardPage.franchiseeNameData().contains(data.franchiseeName)
    rmsDashBoardPage.DBAData().contains(data.DBA)
    rmsDashBoardPage.period1Data().contains(data.period)
    rmsDashBoardPage.varianceData().contains(data.variance)
    rmsDashBoardPage.period2Data().contains(data.period)
});

// Verify error message when tries to submit without selecting period
Given('When no periods is selected', () => {
    sideBar.getMenuButton().click()
    sideBar.getRMSDashBaordMenu().click({ force: true })
    rmsDashBoardPage.getReset().click({force:true})
    rmsDashBoardPage.getConceptSelection().type(data.concept)
    cy.wait(3000)
    rmsDashBoardPage.clickConcept().click({ force: true })
    cy.get('.k-formatted-value').clear()
});

When('Click on Submit', () => {
    rmsDashBoardPage.getSubmit().click({ force: true })
});

Then('User should able to see periods error message', () => {
    rmsDashBoardPage.periodsErrorMsg().contains(data.PeriodErrorMsg).should('be.visible')
});

//Verify RMS DashBoard header on the RMS DashBoard page
Given('Visible Menu Items', () => {
    sideBar.getMenuButton().click()
});

When('Click on RMS DashBoard Option', () => {
    sideBar.getRMSDashBaordMenu().click({ force: true })
});
Then('User should see RMS DashBoard header', () => {
    rmsDashBoardPage.getHeader().should('be.visible').should('contain', data.pageTitle)
});

// Verify All the fields on the RMS DashBoard Page should be visible
Then('All headers should be visible', () => {
    rmsDashBoardPage.getConceptSelection().should('be.visible')
    rmsDashBoardPage.getDate().should('be.visible')
    rmsDashBoardPage.getNumberOfPeriods().should('be.visible')
    rmsDashBoardPage.getSalesVariance().should('be.visible')
    rmsDashBoardPage.getMissingReports().should('be.visible')
    rmsDashBoardPage.getFeeVariance().should('be.visible')
    rmsDashBoardPage.getAdfeeCaps().should('be.visible')
    rmsDashBoardPage.getFranchisorId().should('be.visible')
    rmsDashBoardPage.getFranchisorName().should('be.visible')
    rmsDashBoardPage.getCount().should('be.visible')
    rmsDashBoardPage.getSubmit().should('be.visible')
    rmsDashBoardPage.getReset().should('be.visible')
});

// Verify error message when tries to submit without selecting concept
Given('Concept is not selected', () => {
    sideBar.getMenuButton().click()
    sideBar.getRMSDashBaordMenu().click({ force: true })
    rmsDashBoardPage.getReset().click({force:true})
})
When('Click on Submit', () => {
    rmsDashBoardPage.getSubmit().click({ force: true })

});
Then('Error message should be displayed', () => {
    rmsDashBoardPage.conceptErrorMsg().contains(data.conceptErrorMsg)
})

after(() => {
    homePage.getUserID().click({ force: true })
    homePage.getLogoutButton().click({ force: true })
})
