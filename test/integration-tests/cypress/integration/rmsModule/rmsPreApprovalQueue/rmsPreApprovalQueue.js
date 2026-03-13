/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import SideBar from '../../../support/page-objects/sideBar';
import RmsDashBoardPage from '../../../support/page-objects/rmsDashBoardPage';
import RmsPreApprovalPage from '../../../support/page-objects/rmsPreApprovalPage';
import HomePage from '../../../support/page-objects/homePage';
const sideBar = new SideBar();
const rmsDashBoardPage = new RmsDashBoardPage();
const rmsPreApprovalPage = new RmsPreApprovalPage();
const homePage = new HomePage();
let data = {};

// Login to each scenario
before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
    cy.fixture('rmsPreApprovalQueueData').then(function (jsonData) {
        data = jsonData
    })
});

// Verify all the headers present in the Pre-approval queue tab
Given('Click on RMS Approvals from the menu', () => {
    sideBar.getMenuButton().click() 
    
});

When('User is on the Pre-Approval Queue tab', () => {
    sideBar.getRMSApprovalsMenu().click({ force: true })

});

Then('User should able to see elements on the page', () => {
    cy.waitUntil(() =>rmsPreApprovalPage.getSelectConcept().should('be.visible'))
    cy.waitUntil(() =>rmsPreApprovalPage.getSelectFranchisor().should('be.visible'))
    cy.waitUntil(() =>rmsPreApprovalPage.getSelectPriodEndDate().should('be.visible'))
    cy.waitUntil(() =>rmsPreApprovalPage.getSelectBatchId().should('be.visible'))
    cy.waitUntil(() =>rmsPreApprovalPage.getRejectInvoices().should('be.visible'))
    cy.waitUntil(() =>rmsPreApprovalPage.getRejectBatch().should('be.visible'))
    cy.waitUntil(() =>rmsPreApprovalPage.getApproveBatch().should('be.visible'))
   
});

