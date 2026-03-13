/// <reference types="Cypress" />


import { When, Then, Given, And, After } from 'cypress-cucumber-preprocessor/steps';
import SideBar from '../../../support/page-objects/sideBar';
import FinanceIntegrationImportsPage from '../../../support/page-objects/financeIntegrationImportsPage';


const sideBar = new SideBar();
const financeIntegrationImportsPage = new FinanceIntegrationImportsPage();


let data = {};

beforeEach(() => {

    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('financeIntegrationImportsData').then(function(jsonData)
    {
        data = jsonData
    })
});

Given('User navigates to Finance Integration Import', () => {
    sideBar.getMenuButton().click() 
    sideBar.getFinanceIntegrationDashboardMenu().click({ force: true })
    financeIntegrationImportsPage.getFinanceIntegrationImportsTab().click()
    
    //Select the SourceType
    financeIntegrationImportsPage.getFinanceInvoiceSourceTypeDD().click().then(function(){
        var sourceType=data.financeInvoiceSourceType
        financeIntegrationImportsPage.getFinanceInvoiceSourceTypeList().contains(sourceType).click()
    })
});

When('User import the file with valid data', () =>{
    

    var fileName = data.ValidTemplateFile
    cy.newUploadBlobFile(fileName,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    cy.waitUntil(() =>financeIntegrationImportsPage.getFileName().should('contain',fileName))
    cy.wait(5000)
    financeIntegrationImportsPage.getUploadBtn().click()
    cy.wait(2000)
});

Then('Verify column names of staging table', () =>{
    financeIntegrationImportsPage.getStatgingTableHeaderRow().find('th').each(($column,index)=>{
        const columnName=$column.text();
        expect(columnName).to.equal(data.stagingTAbleColumnNames[index]);
    })
});