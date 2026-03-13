import { When, Then, Given, And, After } from 'cypress-cucumber-preprocessor/steps';
import SideBar from '../../../support/page-objects/sideBar';
import FranchiseeManagementPage from '../../../support/page-objects/franchiseeManagementPage';
import ContractManagementPage from '../../../support/page-objects/contractManagementPage';

const sideBar = new SideBar();
const franchiseeManagementPage = new FranchiseeManagementPage();
const contractManagementPage = new ContractManagementPage();

let data = {};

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

Given('User click on Conctracts tab',()=>{
    cy.wait(3000)
    franchiseeManagementPage.selectContractsMenu().click()
})

And('User click on Create Contract button',()=>{
    cy.wait(3000)
    franchiseeManagementPage.createContractLink().click()
})

And('User verify Do Not Copy Rate Plan Items check box visible on the page',()=> {
    franchiseeManagementPage.doNotCopyRatePlanCheckbox({timeout:10000}).should('be.visible')
})

And('User fill all details on new contract page',()=> {
    var fdd = data.fdd
    var ratePlan = data.ratePlan
    var contractSource = data.contractSource
    var contractTerritorType = data.contractTerritorType
    var thvThh = data.thvThh
    var totalTargetedValue = data.totalTargetedValue
    var description = data.description
    var annual = data.annual
    var monthly = data.monthly
    var weekly = data.weekly
    cy.wait(2000)
    franchiseeManagementPage.getFDDropdown().click()
    franchiseeManagementPage.selectFDDOption(fdd).click()
    //franchiseeManagementPage.getContractSourceDropdown().click()
    //cy.get('span.k-select').eq(3).click()
    //franchiseeManagementPage.selectFDDOption('2023 Standard FDD')
    //cy.xpath('//li[text()="2023 Standard FDD"]').click()
    franchiseeManagementPage.getRatePlanDropdown().click({force:true})
    franchiseeManagementPage.selectRatePlanOption(ratePlan).click({force:true})
    franchiseeManagementPage.getContractSourceDropdown().click({force:true})
    franchiseeManagementPage.selectContractSourceOption(contractSource).click({force:true})
    franchiseeManagementPage.contractSignedDate().click({force:true})
    franchiseeManagementPage.dateClick().click({force:true})
    franchiseeManagementPage.datePreviousIcon().click({force:true}).click({force:true})
    franchiseeManagementPage.selectCurrentCalendarDate().click({force:true})
    cy.wait(1000)
    franchiseeManagementPage.selectCurrentCalendarDate().click({force:true})

    franchiseeManagementPage.contractBeginDate().click({force:true})
    cy.wait(1000)
    franchiseeManagementPage.dateClick().last().click({force:true})
    franchiseeManagementPage.datePreviousIcon().last().click({force:true}).click({force:true})
    franchiseeManagementPage.selectCurrentCalendarDate().last().click({force:true})
    cy.wait(1000)
    franchiseeManagementPage.selectCurrentCalendarDate().last().click({force:true})
    franchiseeManagementPage.contractSignedDate().click().click({force:true})

    franchiseeManagementPage.contractEndDate().click({force:true})
    cy.wait(1000)
    franchiseeManagementPage.dateClick().last().click({force:true})
    franchiseeManagementPage.dateNextIcon().last().click({force: true}).click({force:true})
    franchiseeManagementPage.selectCurrentCalendarDate().last().click({force:true})
    cy.wait(1000)
    franchiseeManagementPage.selectCurrentCalendarDate().last().click({force:true})

    franchiseeManagementPage.royaltyBeginDate().click({force:true})
    cy.wait(1000)
    franchiseeManagementPage.dateClick().last().click({force:true})
    franchiseeManagementPage.datePreviousIcon().last().click().click({force:true})
    franchiseeManagementPage.selectCurrentCalendarDate().last().click({force:true})
    cy.wait(1000)
    franchiseeManagementPage.selectCurrentCalendarDate().last().click({force:true})

    franchiseeManagementPage.royaltyEndDate().click({force:true})
    cy.wait(1000)
    franchiseeManagementPage.dateClick().last().click({force:true})
    franchiseeManagementPage.dateNextIcon().last().click({force:true}).click({force:true})
    franchiseeManagementPage.selectCurrentCalendarDate().last().click({force:true})
    cy.wait(1000)
    franchiseeManagementPage.selectCurrentCalendarDate().last().click({force:true})

    franchiseeManagementPage.annualRoleInAmount().type(annual)
    franchiseeManagementPage.monthlyRoleInAmount().type(monthly)
    franchiseeManagementPage.weeklyRoleInAmount().type(weekly)
    franchiseeManagementPage.getContractTerritoryTypeDropdown().click({force:true})
    franchiseeManagementPage.selectContractTerritoryTypeOption(contractTerritorType).click({force:true})
    franchiseeManagementPage.thvThh().type(thvThh)
    franchiseeManagementPage.totalTargetedValue().type(totalTargetedValue)
    franchiseeManagementPage.addDescription().type(description)
})

When('User click on Create New Contract button',()=> {
    franchiseeManagementPage.saveNewContract().click()
    cy.wait(5000)
})

Then('User click on Edit button',()=> {
    franchiseeManagementPage.contractViewEditButton().last().scrollIntoView().click()
    cy.wait(3000)
})

And('User click on Royalties tab',()=> {
    franchiseeManagementPage.royaltyTab().click()
})

And('User click on Royalties Rate Plan id',()=> {
    franchiseeManagementPage.royaltyRatePlanId().click()
})

And('User verify minimum sales is displayed',()=> {
    franchiseeManagementPage.minimumSales().scrollIntoView().should('be.visible')
})

And('Royalty Scale Calculation Type Dropdown should contain default value as Normal', () => {
    contractManagementPage.getRoyaltyScaleCalTypeLabel().should('be.visible')
    contractManagementPage.getRoyaltyScaleCalType().should('contain','Normal')
})