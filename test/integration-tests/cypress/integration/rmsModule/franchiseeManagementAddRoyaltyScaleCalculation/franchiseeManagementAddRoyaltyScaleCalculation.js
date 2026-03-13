/// <reference types="Cypress" />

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

beforeEach(() => {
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

Given('Franchise Details for Franchisee Management', () => {
    var concept = data.concept
    var franchisor = data.franchisor
    var franchise = data.franchise

    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getRMSMenu().click())
    cy.waitUntil(() =>sideBar.getFranchiseeMMenu().click({ force: true})).wait(2000)

    cy.waitUntil(() =>franchiseeManagementPage.getConceptDropdown().should('be.visible'))
    cy.waitUntil(() =>franchiseeManagementPage.getFranchisorDropdown().should('be.visible'))
    cy.waitUntil(() =>franchiseeManagementPage.getFranchiseDropdown().should('be.visible'))

    cy.selectFranchiseeManagementDropDowns(concept,franchisor,franchise)
});

When('Contracts Tab is selected', () => {
    cy.wait(1000)
    cy.selectContractsTab()
})

And('Create Contract is clicked', () => {
    franchiseeManagementPage.createContractLink().click().then(function()
    {
        cy.waitUntil(() => franchiseeManagementPage.getNewContractWindow().should('be.visible'))
    })
})

Then('New Contract Details should be added', () => {
    var fddValue = data.fdd
    var ratePlan = data.ratePlan
    var contractSigned = data.contractSigned
    var contractBegin = data.contractBegin
    var contractSource = data.contractSource
    var contractEndDate = data.contractEndDate
    var royaltyBegin = data.royaltyBegin
    var royaltyEnd = data.royaltyEnd
    var annual = data.annual
    var monthly = data.monthly
    var weekly = data.weekly
    var ownedTerritory = data.ownedTerritory
    var totalPopulation = data.totalPopulation
    var contractTerritorType=data.contractTerritorType
    var thvThh=data.thvThh
    var totalTargetedValue=data.totalTargetedValue

    cy.addNewContractFranchiseeManagement(fddValue,ratePlan,contractSigned,contractBegin,contractSource,contractEndDate,royaltyBegin,royaltyEnd,annual,monthly,weekly,ownedTerritory,totalPopulation,contractTerritorType,thvThh,totalTargetedValue).then(function()
    {
        franchiseeManagementPage.createNewContractButton().click()
        
    })
})

And('Contract should get reflected under Contract Management Page', () => {
    var concept = data.concept
    var franchisor = data.franchisor
    var franchise = data.franchise  

    cy.clickStatusDesc().then(function()
    {
        cy.get('#contractsGrid>table>tbody').find('tr').each(($el, index, $list) =>
        {
            rowCount++
        }).then(function()
        {
            franchiseeManagementPage.getIdValue(rowCount).then(function($value)
            {
                contractId = $value.text()
            })
        }).then(function()
        {
            cy.waitUntil(() =>sideBar.getMenuButton().click())
            cy.waitUntil(() =>sideBar.getContractMMenu().click({ force: true})).wait(2000)

            cy.waitUntil(() =>contractManagementPage.getConceptDropdown().should('be.visible'))
            cy.waitUntil(() =>contractManagementPage.getFranchisorDropdown().should('be.visible'))
            cy.waitUntil(() =>contractManagementPage.getFranchiseDropdown().should('be.visible'))

            cy.selectContract(concept,franchisor,franchise).then(function()
            {
                contractManagementPage.getContractRowID(contractId).should('contain',contractId).click({force:true})
            })
        })    
    })
})

And('Royalty Scale Calculation Type Dropdown should contain default value as Normal', () => {
    contractManagementPage.getRoyaltyScaleCalTypeLabel().should('be.visible')
    contractManagementPage.getRoyaltyScaleCalType().should('contain','Normal')
})