import { When, Then, Given, And, After } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import FranchiseeManagementPage from '../../../support/page-objects/franchiseeManagementPage';
import ContractManagementPage from '../../../support/page-objects/contractManagementPage';

const sideBar = new SideBar();
const franchiseeManagementPage = new FranchiseeManagementPage();
const contractManagementPage = new ContractManagementPage();

let data = {};

var rowCount = 0
var contractId

before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('franchiseeManagementAddRoyaltyScaleCalculationData').then(function(jsonData)
    {
        data = jsonData
    })
});

//--------------------------------------------

Given('User navigates to RMS Franchisee Management Page', () => {

    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getRMSMenu().click())
    cy.waitUntil(() =>sideBar.getFranchiseeMMenu().click({ force: true})).wait(2000)

    cy.waitUntil(() =>franchiseeManagementPage.getConceptDropdown().should('be.visible'))
    cy.waitUntil(() =>franchiseeManagementPage.getFranchisorDropdown().should('be.visible'))
    cy.waitUntil(() =>franchiseeManagementPage.getFranchiseDropdown().should('be.visible'))
});

When('User select Franchisee Management Concept, Franchisor and Franchise from Dropdown', ()=> {
    var concept = data.concept
    var franchisor = data.franchisor
    var franchise = data.franchise
    cy.selectFranchiseeManagementDropDowns(concept,franchisor,franchise)
})

And('User select any other value than the default value from Royalty System Dropdown',()=> {
    cy.wait(2000)
    franchiseeManagementPage.royaltySystemDropdown().select('Converted From Pivotal')
})

And('User click on Contracts tab and Cancel alert window',()=> {
    franchiseeManagementPage.selectContractsMenu().click()
    cy.on('window:confirm',(message)=> {
        expect(message).to.be.equal("Are you sure you want to proceed without saving the changes?")
   })
   cy.on('window:confirm',() => false)
    
})

And('User click on Save button',()=> {
    franchiseeManagementPage.saveButton().click()
    cy.wait(3000)
    franchiseeManagementPage.royaltySystemDropdown().contains('Converted From Pivotal')
})

And('User set back Royalty system as {string}',()=> {
    
    franchiseeManagementPage.royaltySystemDropdown().select('Royalty Management System')
    franchiseeManagementPage.saveButton().click()
    cy.wait(3000)
    franchiseeManagementPage.royaltySystemDropdown().contains('Royalty Management System')
})

When('User select {string}, {string} and {string} from Dropdown', (concept,franchisor,franchise) => {
    cy.selectFranchiseeManagementDropDowns(concept,franchisor,franchise)
})

And('User navigates to the POS tab',()=> {
    cy.get('a').contains('POS').click() 
})

Then('Verify POS Tenant Id field is displayed with value',()=> {
    var posTenantId = data.posTenantId
    franchiseeManagementPage.getPOSTenantIdReadOnlyField().should('have.value',posTenantId)
})

Then('Verify POS Tenant Id field is not displaying',()=> {
    franchiseeManagementPage.getPOSTenantIdReadOnlyField().should('not.exist')
})