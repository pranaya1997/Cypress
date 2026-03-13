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

When('User import the file with incorrect amount for a Finance Invoice Source Type', () =>{
    

    var fileName = data.templateFile[0]
    cy.newUploadBlobFile(fileName,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    cy.waitUntil(() =>financeIntegrationImportsPage.getFileName().should('contain',fileName))
    financeIntegrationImportsPage.getUploadBtn().click()
});

When('User import the file with already existing invoices', () =>{

    var fileName = data.templateFile[1]
    cy.newUploadBlobFile(fileName,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    cy.waitUntil(() =>financeIntegrationImportsPage.getFileName().should('contain',fileName))
    financeIntegrationImportsPage.getUploadBtn().click()
});

When('User import the file with invalid customerID', () =>{

    var fileName = data.templateFile[2]
    cy.newUploadBlobFile(fileName,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    cy.waitUntil(() =>financeIntegrationImportsPage.getFileName().should('contain',fileName))
    financeIntegrationImportsPage.getUploadBtn().click()
});

Then('Verify error message table column names', () =>{
    financeIntegrationImportsPage.getErrorMessageHeader1().should('have.text',data.errorMessageHeader1)
    financeIntegrationImportsPage.getErrorMessageHeader2().should('have.text',data.errorMessageHeader2)
    financeIntegrationImportsPage.getErrorMessageHeader3().should('have.text',data.errorMessageHeader3)
});

And('Verify error message for incorrect amounts should be displayed', () =>{
    financeIntegrationImportsPage.getErrorMessageRNoValue().should('have.text',data.ErrorMessageRNoValue[0])
    financeIntegrationImportsPage.getErrorMessageColumnNameValue().should('have.text',data.ErrorMessageColumnNameValue[0])
    financeIntegrationImportsPage.getErrorMessageValue().should('have.text',data.ErrorMessageValue[0])
});

Then('Verify error message for Existing invoices should be displayed', () =>{
    financeIntegrationImportsPage.getErrorMessageRNoValue().should('have.text',data.ErrorMessageRNoValue[1])
    financeIntegrationImportsPage.getErrorMessageColumnNameValue().should('have.text',data.ErrorMessageColumnNameValue[1])
    financeIntegrationImportsPage.getErrorMessageValue().should('have.text',data.ErrorMessageValue[1])
});

Then('Verify error message for invalid customerID should be displayed', () =>{
    financeIntegrationImportsPage.getErrorMessageRNoValue().should('have.text',data.ErrorMessageRNoValue[2])
    financeIntegrationImportsPage.getErrorMessageColumnNameValue().should('have.text',data.ErrorMessageColumnNameValue[2])
    financeIntegrationImportsPage.getErrorMessageValue().should('have.text',data.ErrorMessageValue[2])
});

When('User import the file with existing Invoice Number', () =>{

    var fileName = data.templateFile[3]
    cy.newUploadBlobFile(fileName,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    cy.waitUntil(() =>financeIntegrationImportsPage.getFileName().should('contain',fileName))
    financeIntegrationImportsPage.getUploadBtn().click()
});

Then('Verify error message displayed for existing invoicenumber', () =>{
    financeIntegrationImportsPage.getErrorMessageRNoValue().should('have.text',data.ErrorMessageRNoValue[3])
    financeIntegrationImportsPage.getErrorMessageColumnNameValue().should('have.text',data.ErrorMessageColumnNameValue[3])
    financeIntegrationImportsPage.getErrorMessageValue().should('have.text',data.ErrorMessageValue[3])
});

When('User import the file with Negative amounts', () =>{

    var fileName = data.templateFile[4]
    cy.newUploadBlobFile(fileName,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    cy.waitUntil(() =>financeIntegrationImportsPage.getFileName().should('contain',fileName))
    financeIntegrationImportsPage.getUploadBtn().click()
});

Then('Verify error message displayed for Negative amounts', () =>{
    financeIntegrationImportsPage.getErrorMessageRNoValue().should('contain',data.ErrorMessageRNoValue[4])
    financeIntegrationImportsPage.getErrorMessageColumnNameValue().should('contain',data.ErrorMessageColumnNameValue[4])
    financeIntegrationImportsPage.getErrorMessageValue().should('contain',data.ErrorMessageValue[4])
});

When('User import the file with Invalid data', () =>{

    var fileName = data.templateFile[5]
    cy.newUploadBlobFile(fileName,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    cy.waitUntil(() =>financeIntegrationImportsPage.getFileName().should('contain',fileName))
    financeIntegrationImportsPage.getUploadBtn().click()
});

Then('Verify error message displayed for invalid data', () =>{
    financeIntegrationImportsPage.getErrorMessageRNoValue().should('have.text',data.ErrorMessageRNoValue[5])
    financeIntegrationImportsPage.getErrorMessageColumnNameValue().should('have.text',data.ErrorMessageColumnNameValue[5])
    financeIntegrationImportsPage.getErrorMessageValue().should('have.text',data.ErrorMessageValue[5])
});

When('User import the file with Invalid Date', () =>{

    var fileName = data.templateFile[6]
    cy.newUploadBlobFile(fileName,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    cy.waitUntil(() =>financeIntegrationImportsPage.getFileName().should('contain',fileName))
    financeIntegrationImportsPage.getUploadBtn().click()
});

Then('Verify error message displayed for invalid Date', () =>{
    financeIntegrationImportsPage.getErrorMessageRNoValue().should('have.text',data.ErrorMessageRNoValue[6])
    financeIntegrationImportsPage.getErrorMessageColumnNameValue().should('have.text',data.ErrorMessageColumnNameValue[6])
    financeIntegrationImportsPage.getErrorMessageValue().should('have.text',data.ErrorMessageValue[6])
});

When('User import the file with Invalid Column Name', () =>{

    var fileName = data.templateFile[7]
    cy.newUploadBlobFile(fileName,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    cy.waitUntil(() =>financeIntegrationImportsPage.getFileName().should('contain',fileName))
    financeIntegrationImportsPage.getUploadBtn().click()
});

Then('Verify error message displayed for invalid Column Name', () =>{
    financeIntegrationImportsPage.getErrorMessageRNoValue().should('have.text',data.ErrorMessageRNoValue[7])
    financeIntegrationImportsPage.getErrorMessageColumnNameValue().should('have.text',data.ErrorMessageColumnNameValue[7])
    financeIntegrationImportsPage.getErrorMessageValue().should('have.text',data.ErrorMessageValue[7])
});