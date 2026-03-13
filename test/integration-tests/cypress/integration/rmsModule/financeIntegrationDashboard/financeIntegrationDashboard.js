/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import SideBar from '../../../support/page-objects/sideBar';
import HomePage from '../../../support/page-objects/homePage';
import FinanceIntegrationDashboardPage from '../../../support/page-objects/financeIntegrationDashboardPage';
import FinanceIntegrationImportsPage from '../../../support/page-objects/financeIntegrationImportsPage';

const sideBar = new SideBar();
const financeIntegrationDashboardPage = new FinanceIntegrationDashboardPage();
const homePage = new HomePage();
const financeIntegrationImportsPage = new FinanceIntegrationImportsPage();
let data = {};

let today = new Date();
let endDay = today.getFullYear() + '/' + today.getMonth() + '/' + today.getDate();


// Login to each scenario
before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
    cy.fixture('financeIntegrationDashboard').then(function (jsonData) {
        data = jsonData
    })
});

// Verify all the headers present in the Finance Integration DashBoard page
Given('Click on Finance Integration DashBoard from the menu', () => {
    sideBar.getMenuButton().click() 
    
});

When('User is on the Finance Integration DashBoard', () => {
    sideBar.getFinanceIntegrationDashboardMenu().click({ force: true })

});

Then('User should able to see all elements on the page', () => {
    cy.waitUntil(() =>financeIntegrationDashboardPage.getHeader().should('be.visible').should('have.text', data.pageTitle))
    cy.waitUntil(() =>financeIntegrationDashboardPage.getUserDropdown().should('be.visible'))
    cy.waitUntil(() =>financeIntegrationDashboardPage.getSourceDropdown().should('be.visible'))
    cy.waitUntil(() =>financeIntegrationDashboardPage.getCompanyDropdown().should('be.visible'))
    cy.waitUntil(() =>financeIntegrationDashboardPage.getFromDate().should('be.visible'))
    cy.waitUntil(() =>financeIntegrationDashboardPage.getTODate().should('be.visible'))
    cy.waitUntil(() =>financeIntegrationDashboardPage.getSubmitButton().should('be.visible'))
    cy.waitUntil(() =>financeIntegrationDashboardPage.getHeaders().should('be.visible'))
    cy.waitUntil(() =>financeIntegrationDashboardPage.getProcessStatus().should('be.visible'))
    cy.waitUntil(() =>financeIntegrationDashboardPage.getProcessedDateTIme().should('be.visible'))
    cy.waitUntil(() =>financeIntegrationDashboardPage.getCreatedDatetime().should('be.visible'))
    cy.waitUntil(() =>financeIntegrationDashboardPage.getCreateUser().should('be.visible'))
    cy.waitUntil(() =>financeIntegrationDashboardPage.getResendBatchButton().should('be.visible'))
    cy.waitUntil(() =>financeIntegrationDashboardPage.getResendButton().should('be.visible'))
    });


    Then('User should able see "Import Files" option on "Application Source" drop-down', () => {
        financeIntegrationDashboardPage.getSourceDropdown().click()
        financeIntegrationDashboardPage.getApplicationSourceList().eq(2).should('have.text','Import Files - RMS')
        financeIntegrationDashboardPage.getApplicationSourceList().eq(3).should('have.text','Import Files - Zorware Billing')
        financeIntegrationDashboardPage.getApplicationSourceList().eq(4).should('have.text','Import Files - RBW Fusion')
        financeIntegrationDashboardPage.getApplicationSourceList().eq(5).should('have.text','Import Files - NSS')
    });    

    
    And('User clicks on Refresh button on Dashboard', () => {
        financeIntegrationDashboardPage.getRefreshButton().click()
    });

    Then('Verify Finance Integration Dashboard page is not loaded', () => {
        financeIntegrationImportsPage.getFinanceIntegrationImportsTab().click()
        financeIntegrationImportsPage.getPageLoadingImg().should("not.be.visible")
    });

    Given('User navigated to Finance Integration DashBoard tab', () => {
        financeIntegrationDashboardPage.getFinanceIntegrationDashboardTab().click()
        financeIntegrationDashboardPage.getUserDropdown().click()
        financeIntegrationDashboardPage.getCreatedByUserDDTextbox().type(data.username, {force: true}).wait(1000).type('{enter}', {force: true})
        financeIntegrationDashboardPage.getFromDateCalenderIcon().click()
        financeIntegrationDashboardPage.selectCurrentmonth().click({force:true})
        financeIntegrationDashboardPage.selectRequiredmonth('Jan').click()
        financeIntegrationDashboardPage.selectFromDate().first().click({ force: true })
        financeIntegrationDashboardPage.getToDateCalenderIcon().click()
        financeIntegrationDashboardPage.selectToDate('2025/4/22').click({ force: true })
        
    });
    
    When('User clicks on Submit button on Dashboard', () => {
        financeIntegrationDashboardPage.getSubmitButtton().click()
    });

    And('User clicks on expand button for a batch', () => {
        financeIntegrationDashboardPage.getExpandBatchResults().click()
    });

    Then('Verify the column names and make sure Sales Order Number column is added', () => {
        financeIntegrationDashboardPage.getResultsGridColumnNames().find('th').each(($column,index)=>{
            const columnName=$column.text();
            expect(columnName).to.equal(data.resultsGridColumnNames[index]);
        })
    });
