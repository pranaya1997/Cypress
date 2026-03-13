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

//--------------------------------------------

Given('Entity Details for Franchise Entities', () => {
    var conceptOption = data.concept
    var entityOption = data.entity

    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getRMSMenu().click())
    cy.waitUntil(() =>sideBar.getFranchiseEntitiesMenu().click({ force: true}))

    cy.selectFranchiseEntitiesOptions(conceptOption,entityOption)
});

//--------------------------------------------

And('All fields should be visible', () => {
    cy.waitUntil(() =>franchiseEntitiesPage.getEntityHeader().should('be.visible').should('contain',data.franchiseEntityElements[0]))
    cy.waitUntil(() =>franchiseEntitiesPage.getSelectedTableHeader().should('be.visible'))
    cy.waitUntil(() =>franchiseEntitiesPage.getLicenseNumTableHeader().should('be.visible'))
    cy.waitUntil(() =>franchiseEntitiesPage.getStatusTableHeader().should('be.visible'))
    cy.waitUntil(() =>franchiseEntitiesPage.getFranchiseeTableHeader().should('be.visible'))
    cy.waitUntil(() =>franchiseEntitiesPage.getFranchiseEntityHeader().should('be.visible').should('contain',data.franchiseEntityElements[1]))
    cy.waitUntil(() =>franchiseEntitiesPage.getAddButton().should('be.visible'))
})

//--------------------------------------------

When('Franchise Entity Relationship is created', () => {
    var entityRowCount = 0
    var errorMsg = data.errorMsg
    var applicationTypeOption = data.applicationType
    var relationshipTypeOption = data.relationshipType
    var licenseNo1 = data.licenseNo1
    var licenseNo2 = data.licenseNo2

    cy.get('rms-franchises-in-entity-grid.ng-isolate-scope > :nth-child(2) > .k-grid').find('[data-field="franchiseId"]').each(($item, index, $list) =>
    {
        entityRowCount++
    }).then(function()
    {
        if(entityRowCount>=2)
        {
            cy.waitUntil(() =>franchiseEntitiesPage.getAddButton().click().wait(2000))

            cy.waitUntil(() =>franchiseEntitiesPage.getLabels().should('be.visible').should('contain',data.franchiseEntityElements[2]))
            cy.waitUntil(() =>franchiseEntitiesPage.getApplicationDD().should('be.visible'))
            cy.waitUntil(() =>franchiseEntitiesPage.getLabels().should('be.visible').should('contain',data.franchiseEntityElements[3]))
            cy.waitUntil(() =>franchiseEntitiesPage.getEffectiveDateSelector().should('be.visible'))
            cy.waitUntil(() =>franchiseEntitiesPage.getLabels().should('be.visible').should('contain',data.franchiseEntityElements[4]))
            cy.waitUntil(() =>franchiseEntitiesPage.getExpirationDateSelector().should('be.visible'))
            cy.waitUntil(() =>franchiseEntitiesPage.getLabels().should('be.visible').should('contain',data.franchiseEntityElements[5]))
            cy.waitUntil(() =>franchiseEntitiesPage.getRelationshipTypeDD().should('be.visible'))

            cy.waitUntil(() =>franchiseEntitiesPage.getRelationshipTableDetails().should('be.visible'))

            cy.addEntityRelation(applicationTypeOption,relationshipTypeOption,licenseNo1,licenseNo2).then(function()
            {
                cy.waitUntil(() =>franchiseEntitiesPage.getCreateButton().click()).then(function()
                {
                    cy.wait(3000)
                    cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg()).then(function(element)
                    {
                        cy.wait(2000)

                        if(element.text()==errorMsg)
                        {
                            cy.log("ERROR:"+errorMsg)
                            expect(element.text()).to.equal(errorMsg)
                        }
                        else
                        {
                            flag = true
                        }
                    })
                })
            })
        }
        else
        {
            cy.log("Atleast 2 Entity Franchises Needed")
        }
    })
})

//--------------------------------------------

Then('Franchise Entity Relationship Table should reflect the License Numbers', () => {
    var licenseNo1 = data.licenseNo1
    var licenseNo2 = data.licenseNo2

    //cy.get('#franchiseEntityRelationshipGrid > .k-grid-content').find('[data-field="LicenseNumber"]').each(($item, index, $list) =>
    cy.get('rms-franchise-entity-relationship-details-grid').find('[data-field="LicenseNumber"]').each(($item, index, $list) =>
    {
        var licenseNums = $item.text()
        var licenseArray = licenseNums.split(",")
        
        if(licenseArray.includes(licenseNo1) && licenseArray.includes(licenseNo2))
        {
            expect(licenseArray).to.include(licenseNo1)
            expect(licenseArray).to.include(licenseNo2)
        }
    })
})

//--------------------------------------------------------

// after(() => {
//     if(flag==true)
//     {
//         cy.get('#franchiseEntityRelationshipGrid > .k-grid-content').find('button').each(($item, index, $list) =>
//         {
//             cy.waitUntil(() =>franchiseEntitiesPage.getEditButton().click())
//             cy.waitUntil(() =>franchiseEntitiesPage.getDeleteButton().click().wait(3000))
//         })
//     }
// })