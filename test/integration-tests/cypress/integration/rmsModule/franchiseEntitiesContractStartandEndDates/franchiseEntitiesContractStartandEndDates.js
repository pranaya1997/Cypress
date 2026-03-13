/// <reference types="Cypress" />

import { When, Then, Given, And, After } from 'cypress-cucumber-preprocessor/steps';
import SideBar from '../../../support/page-objects/sideBar';
import FranchiseEntitiesPage from '../../../support/page-objects/franchiseEntitiesPage';

const sideBar = new SideBar();
const franchiseEntitiesPage = new FranchiseEntitiesPage();

let data = {};

var flag = false

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('franchiseEntitiesLicenseVerificationData').then(function(jsonData)
    {
        data = jsonData
    })
});



Given('Navigate to FranchiseEntities page and Select {} and {}', (Concept,Entity) => {
    
    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getRMSMenu().click())
    cy.waitUntil(() =>sideBar.getFranchiseEntitiesMenu().click({ force: true}))
    cy.log(Concept).wait(1000)
    cy.selectFranchiseEntitiesOptions(Concept,Entity)
});

Then('Verify the Contract start date and Contract End Dates are added in the specified Position',()=>{
    franchiseEntitiesPage.getEntityFranchisesTableHeader().find('th').each(($column,index)=>{
        const columnName=$column.text();
        expect(columnName).to.equal(data.EntityFranchiseTableHeaders[index]);
    })
})

And('Verify {} and {} has valid values',(ContractStartDate,ContractEndDate)=>{
    franchiseEntitiesPage.getEntityFranchisesTableData().find('tr').eq(0).find('td').eq(4).should('contain',ContractStartDate)
    franchiseEntitiesPage.getEntityFranchisesTableData().find('tr').eq(0).find('td').eq(5).should('contain',ContractEndDate)
})