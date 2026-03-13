/// <reference types="Cypress" />

import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";
import SideBar from "../../../support/page-objects/sideBar";
import RoyaltySummaryReportPage from '../../../support/page-objects/royaltySummaryReportPage';

const royaltySummaryReportPage = new RoyaltySummaryReportPage();
const sideBar = new SideBar();


let data = {};

beforeEach(() => {
    // Visit the CES portal URL and login.
    cy.visit(Cypress.env('CES_PORTAL_URL'), { timeout: 60000 }).then(function() {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'));
    });
    cy.fixture('royaltySummaryReportData').then(function(jsonData){
        data=jsonData

    // Add additional wait to ensure the page is fully loade
    cy.wait(2000);
});
});

Given('User filters the report by franchise and year', () => {
        // Get franchise code and year from fixture
        var franchiseCode = data.franchiseCode;
        var reportYear = data.reportYear;
        var fcode = data.fcode;
        
        cy.log(`Using franchise code: ${franchiseCode} and year: ${reportYear}`);
        
        // Navigate to report page
        cy.navigateToRoyaltySummaryReport();
        
        // Run the report with the data from fixture
        cy.runRoyaltySummaryReport(franchiseCode, reportYear,fcode);
});

Then('Royalty summary report for the given franchise and year should be displayed without any error', () => { 
    // Verify no error message is displayed
    royaltySummaryReportPage.getErrorMessage().should('not.exist');
    // Log success message
    cy.log('Royalty Summary Report verification completed successfully');
});
