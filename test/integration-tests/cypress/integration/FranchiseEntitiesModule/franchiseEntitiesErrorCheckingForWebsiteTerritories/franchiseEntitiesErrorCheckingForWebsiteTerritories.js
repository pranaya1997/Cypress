/// <reference types="Cypress" />

import { When, Then, Given, And, After } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import FranchiseEntitiesPage from '../../../support/page-objects/franchiseEntitiesPage';

const sideBar = new SideBar();
const franchiseEntitiesPage = new FranchiseEntitiesPage();

let data = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('franchiseEntitiesErrorCheckingDataForWebsiteTerritories').then(function(jsonData)
    {
        data = jsonData
    })
});

//--------------------------------------------

Given('Entity Details for Franchise Entities', () => {
    var conceptOption1 = data.concept1
    var entityOption1 = data.entity1

    cy.waitUntil(() =>sideBar.getMenuButton().click())
   // cy.waitUntil(() =>sideBar.getRMSMenu().click())
    cy.waitUntil(() =>sideBar.getFranchiseEntitiesMenu().click({ force: true}))

    cy.selectFranchiseEntitiesOptionsForWebsiteTerritories(conceptOption1,entityOption1)
});

//--------------------------------------------

When('Entity Relationship is created by selecting more then one Primary Key', () => {
    var entityRowCount = 0
    var applicationTypeOption1 = data.applicationType1
    var relationshipTypeOption1 = data.relationshipType1
    var licenseNo1 = data.licenseNo1
    var licenseNo2 = data.licenseNo2
    
    cy.get('rms-franchises-in-entity-grid.ng-isolate-scope > :nth-child(2) > .k-grid').find('[data-field="franchiseId"]').each(($item, index, $list) =>
    {
        entityRowCount++
    }).then(function()
    {
        if(entityRowCount>=2)
        {
            cy.waitUntil(() =>franchiseEntitiesPage.getAddButton().click())

            cy.waitUntil(() =>franchiseEntitiesPage.getApplicationDD().click()).then(function()
            {
                cy.waitUntil(() =>franchiseEntitiesPage.getliItem(applicationTypeOption1).click({ force: true}))
            })
            var currentDate = Cypress.moment().format('MM/DD/YYYY')
            var dateArray = currentDate.split("/")
            var expYear = Number(dateArray[2]) + 1

            cy.waitUntil(() =>franchiseEntitiesPage.getEffectiveDateSelector().click().type(currentDate))
            cy.waitUntil(() =>franchiseEntitiesPage.getExpirationDateSelector().click().type(dateArray[0]+"/"+dateArray[1]+"/"+expYear))
            cy.waitUntil(() =>franchiseEntitiesPage.getRelationshipTypeDD().click()).then(function()
            {
                cy.waitUntil(() =>franchiseEntitiesPage.getliItemWebTerritory(relationshipTypeOption1).click({ force: true}))
            })

            var rowCount = 0
            cy.get('rms-franchise-entity-relationship-details-grid.ng-isolate-scope > .k-grid').find('[data-field="LicenseNumber"]').each(($item, index, $list) =>
            {
                rowCount++
            }).then(function()
            {
                if(rowCount>0)
                {
                    cy.get('rms-franchise-entity-relationship-details-grid.ng-isolate-scope > .k-grid').find('tr[role="row"]').each(($item, index, $list) =>
                    {
                        if($item.find('[data-field="LicenseNumber"]').text()==licenseNo1)
                        {
                            $item.find('[data-field="Selected"] > .pure-button').click()
                        }
                        if($item.find('[data-field="LicenseNumber"]').text()==licenseNo2)
                        {
                            $item.find('[data-field="Selected"] > .pure-button').click()
                        }
                    }).then(function()
                    {
                        franchiseEntitiesPage.getCreateButton().click().then(function()
                        {
                            cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible'))
                        })
                    })
                }
                else
                {
                    cy.log("No Data Present")
                }
            })
        }
        else
        {
            cy.log("Atleast 2 Entity Franchises Needed")
        }
    })
});

When('Entity Relationship is created by not selecting any field', () => {
    var entityRowCount = 0

    cy.get('rms-franchises-in-entity-grid.ng-isolate-scope > :nth-child(2) > .k-grid').find('[data-field="franchiseId"]').each(($item, index, $list) =>
    {
        entityRowCount++
    }).then(function()
    {
         if(entityRowCount>=2)
        {
            cy.waitUntil(() =>franchiseEntitiesPage.getAddButton().click())

            franchiseEntitiesPage.getCreateButton().click().then(function()
            {
                cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible'))
            })
        }
    })
});

When('Entity Relationship is created by selecting only Application Type Value', () => {
    var entityRowCount = 0
    var applicationTypeOption1 = data.applicationType1

    cy.get('rms-franchises-in-entity-grid.ng-isolate-scope > :nth-child(2) > .k-grid').find('[data-field="franchiseId"]').each(($item, index, $list) =>
    {
        entityRowCount++
    }).then(function()
    {
        if(entityRowCount>=2)
        {
            cy.waitUntil(() =>franchiseEntitiesPage.getAddButton().click())

            cy.waitUntil(() =>franchiseEntitiesPage.getApplicationDD().click()).then(function()
            {
                cy.waitUntil(() =>franchiseEntitiesPage.getliItem(applicationTypeOption1).click({ force: true}))
            })

            franchiseEntitiesPage.getCreateButton().click().then(function()
            {
                cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible'))
            })
        }
    })
});

When('Entity Relationship is created by selecting only Relationship Type Value', () => {
    var entityRowCount = 0
    var relationshipTypeOption1 = data.relationshipType1

    cy.get('rms-franchises-in-entity-grid.ng-isolate-scope > :nth-child(2) > .k-grid').find('[data-field="franchiseId"]').each(($item, index, $list) =>
    {
        entityRowCount++
    }).then(function()
    {
        if(entityRowCount>=2)
        {
            cy.waitUntil(() =>franchiseEntitiesPage.getAddButton().click())

            cy.waitUntil(() =>franchiseEntitiesPage.getRelationshipTypeDD().click()).then(function()
            {
                cy.waitUntil(() =>franchiseEntitiesPage.getliItemWebTerritory(relationshipTypeOption1).click({ force: true}))
            })

            franchiseEntitiesPage.getCreateButton().click().then(function()
            {
                cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible'))
            })
        }
    })
});

When('Entity Relationship is created by selecting only Application Type and Relationship Type Value', () => {
    var entityRowCount = 0
    var applicationTypeOption1 = data.applicationType1
    var relationshipTypeOption1 = data.relationshipType1
    
    cy.get('rms-franchises-in-entity-grid.ng-isolate-scope > :nth-child(2) > .k-grid').find('[data-field="franchiseId"]').each(($item, index, $list) =>
    {
        entityRowCount++
    }).then(function()
    {
        if(entityRowCount>=2)
        {
            franchiseEntitiesPage.getAddButton().click().wait(2000)

            franchiseEntitiesPage.getApplicationDD().click().then(function()
            {
                franchiseEntitiesPage.getliItem(applicationTypeOption1).click({ force: true})
                cy.wait(2000)
            })
            franchiseEntitiesPage.getRelationshipTypeDD().click().then(function()
            {
                franchiseEntitiesPage.getliItemWebTerritory(relationshipTypeOption1).click({ force: true})
                cy.wait(2000)
            })

            franchiseEntitiesPage.getCreateButton().click().then(function()
            {
                cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible'))
            })
        }
    })
});

When('Entity Relationship is created by selecting only Effective Date Value', () => {
    var entityRowCount = 0

    cy.get('rms-franchises-in-entity-grid.ng-isolate-scope > :nth-child(2) > .k-grid').find('[data-field="franchiseId"]').each(($item, index, $list) =>
    {
        entityRowCount++
    }).then(function()
    {
        if(entityRowCount>=2)
        {
            franchiseEntitiesPage.getAddButton().click().wait(2000)

            var effectiveDate = Cypress.moment().format('MM/DD/YYYY')

            franchiseEntitiesPage.getEffectiveDateSelector().click().type(effectiveDate)

            franchiseEntitiesPage.getCreateButton().click().then(function()
            {
                cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible'))
            })
        }
    })
});

When('Entity Relationship is created by selecting only Expiration Date Value', () => {
    var entityRowCount = 0

    cy.get('rms-franchises-in-entity-grid.ng-isolate-scope > :nth-child(2) > .k-grid').find('[data-field="franchiseId"]').each(($item, index, $list) =>
    {
        entityRowCount++
    }).then(function()
    {
        if(entityRowCount>=2)
        {
            franchiseEntitiesPage.getAddButton().click().wait(2000)

            var expiryDate = Cypress.moment().format('MM/DD/YYYY')

            franchiseEntitiesPage.getExpirationDateSelector().click().type(expiryDate)

            franchiseEntitiesPage.getCreateButton().click().then(function()
            {
                cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible'))
            })
        }
    })
});

When('Entity Relationship is created by selecting equal Effective Date and Expiration Date Value', () => {
var entityRowCount = 0
    var applicationTypeOption1 = data.applicationType1
    var relationshipTypeOption1 = data.relationshipType1

    cy.get('rms-franchises-in-entity-grid.ng-isolate-scope > :nth-child(2) > .k-grid').find('[data-field="franchiseId"]').each(($item, index, $list) =>
    {
        entityRowCount++
    }).then(function()
    {
        if(entityRowCount>=2)
        {
            franchiseEntitiesPage.getAddButton().click().wait(2000)

            franchiseEntitiesPage.getApplicationDD().click().wait(2000).then(function()
            {
                franchiseEntitiesPage.getliItem(applicationTypeOption1).click({ force: true})
                cy.wait(2000)
            })

            var equalDate = Cypress.moment().format('MM/DD/YYYY')

            franchiseEntitiesPage.getEffectiveDateSelector().click().type(equalDate)
            franchiseEntitiesPage.getExpirationDateSelector().click().type(equalDate)

            franchiseEntitiesPage.getRelationshipTypeDD().click().wait(2000).then(function()
            {
                franchiseEntitiesPage.getliItemWebTerritory(relationshipTypeOption1).click({ force: true})
                cy.wait(2000)
            })

            franchiseEntitiesPage.getCreateButton().click().then(function()
            {
                cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible'))
            })
        }
    })
});

When('Entity Relationship is created by selecting a greater Effective Date then the Expiration Date Value', () => {
var entityRowCount = 0
    var applicationTypeOption1 = data.applicationType1
    var relationshipTypeOption1 = data.relationshipType1

    cy.get('rms-franchises-in-entity-grid.ng-isolate-scope > :nth-child(2) > .k-grid').find('[data-field="franchiseId"]').each(($item, index, $list) =>
    {
        entityRowCount++
    }).then(function()
    {
        if(entityRowCount>=2)
        {
            franchiseEntitiesPage.getAddButton().click().wait(2000)

            franchiseEntitiesPage.getApplicationDD().click().wait(2000).then(function()
            {
                franchiseEntitiesPage.getliItem(applicationTypeOption1).click({ force: true})
                cy.wait(2000)
            })

            var currentDate = Cypress.moment().format('MM/DD/YYYY')
            var dateArray = currentDate.split("/")
            var expYear = Number(dateArray[2]) - 1

            franchiseEntitiesPage.getEffectiveDateSelector().click().type(currentDate)
            franchiseEntitiesPage.getExpirationDateSelector().click().type(dateArray[0]+"/"+dateArray[1]+"/"+expYear)

            franchiseEntitiesPage.getRelationshipTypeDD().click().wait(2000).then(function()
            {
                franchiseEntitiesPage.getliItemWebTerritory(relationshipTypeOption1).click({ force: true})
                cy.wait(2000)
            })

            franchiseEntitiesPage.getCreateButton().click().then(function()
            {
                cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible'))
            })
        }
    })
});
When('Entity Relationship is created by selecting a lesser Expiration Date then the Current Date', () => {
//     var entityRowCount = 0

//     cy.get('rms-franchises-in-entity-grid.ng-isolate-scope > :nth-child(2) > .k-grid').find('[data-field="franchiseId"]').each(($item, index, $list) =>
//     {
//         entityRowCount++
//     }).then(function()
//     {
//         if(entityRowCount>=2)
//         {
//             franchiseEntitiesPage.getAddButton().click().wait(2000)

//             var currentDate = Cypress.moment().format('MM/DD/YYYY')
//             var dateArray = currentDate.split("/")
//             var effMonth = Number(dateArray[0]) - 1
//             var expDay = Number(dateArray[1]) - 1

//             franchiseEntitiesPage.getEffectiveDateSelector().click().type(effMonth+"/"+dateArray[1]+"/"+dateArray[2])
//             franchiseEntitiesPage.getExpirationDateSelector().click().type(dateArray[0]+"/"+expDay+"/"+dateArray[2])

//             franchiseEntitiesPage.getCreateButton().click().then(function()
//             {
//                 cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible'))
//             })
//         }
//     })
// });
var entityRowCount = 0
    var applicationTypeOption1 = data.applicationType1
    var relationshipTypeOption1 = data.relationshipType1

    cy.get('rms-franchises-in-entity-grid.ng-isolate-scope > :nth-child(2) > .k-grid').find('[data-field="franchiseId"]').each(($item, index, $list) =>
    {
        entityRowCount++
    }).then(function()
    {
        if(entityRowCount>=2)
        {
            franchiseEntitiesPage.getAddButton().click().wait(2000)

            franchiseEntitiesPage.getApplicationDD().click().wait(2000).then(function()
            {
                franchiseEntitiesPage.getliItem(applicationTypeOption1).click({ force: true})
                cy.wait(2000)
            })

            var currentDate = Cypress.moment().format('MM/DD/YYYY')
            var dateArray = currentDate.split("/")
            var effMonth = Number(dateArray[0]) - 1
            var expDay = Number(dateArray[1]) - 1

            franchiseEntitiesPage.getEffectiveDateSelector().click().type(effMonth+"/"+dateArray[1]+"/"+dateArray[2])
            franchiseEntitiesPage.getExpirationDateSelector().click().type(dateArray[0]+"/"+expDay+"/"+dateArray[2])

            franchiseEntitiesPage.getRelationshipTypeDD().click().wait(2000).then(function()
            {
                franchiseEntitiesPage.getliItemWebTerritory(relationshipTypeOption1).click({ force: true})
                cy.wait(2000)
            })

            franchiseEntitiesPage.getCreateButton().click().then(function()
            {
                cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible'))
            })
        }
    })
});
When('Entity Relationship is created by selecting all the fields other then the Entities', () => {
    var entityRowCount = 0
    var applicationTypeOption1 = data.applicationType1
    var relationshipTypeOption1 = data.relationshipType1

    cy.get('rms-franchises-in-entity-grid.ng-isolate-scope > :nth-child(2) > .k-grid').find('[data-field="franchiseId"]').each(($item, index, $list) =>
    {
        entityRowCount++
    }).then(function()
    {
        if(entityRowCount>=2)
        {
            franchiseEntitiesPage.getAddButton().click().wait(2000)

            franchiseEntitiesPage.getApplicationDD().click().wait(2000).then(function()
            {
                franchiseEntitiesPage.getliItem(applicationTypeOption1).click({ force: true})
                cy.wait(2000)
            })

            var currentDate = Cypress.moment().format('MM/DD/YYYY')
            var dateArray = currentDate.split("/")
            var expYear = Number(dateArray[2]) + 1

            franchiseEntitiesPage.getEffectiveDateSelector().click().type(currentDate)
            franchiseEntitiesPage.getExpirationDateSelector().click().type(dateArray[0]+"/"+dateArray[1]+"/"+expYear)

            franchiseEntitiesPage.getRelationshipTypeDD().click().wait(2000).then(function()
            {
                franchiseEntitiesPage.getliItemWebTerritory(relationshipTypeOption1).click({ force: true})
                cy.wait(2000)
            })

            franchiseEntitiesPage.getCreateButton().click().then(function()
            {
                cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible'))
            })
        }
    })
});

When('Entity Relationship is created by selecting all the fields other then the Entities and Application Type', () => {
    var entityRowCount = 0
    var relationshipTypeOption1 = data.relationshipType1

    cy.get('rms-franchises-in-entity-grid.ng-isolate-scope > :nth-child(2) > .k-grid').find('[data-field="franchiseId"]').each(($item, index, $list) =>
    {
        entityRowCount++
    }).then(function()
    {
        if(entityRowCount>=2)
        {
            franchiseEntitiesPage.getAddButton().click().wait(2000)

            var currentDate = Cypress.moment().format('MM/DD/YYYY')
            var dateArray = currentDate.split("/")
            var expYear = Number(dateArray[2]) + 1

            franchiseEntitiesPage.getEffectiveDateSelector().click().type(currentDate)
            franchiseEntitiesPage.getExpirationDateSelector().click().type(dateArray[0]+"/"+dateArray[1]+"/"+expYear)

            franchiseEntitiesPage.getRelationshipTypeDD().click().wait(2000).then(function()
            {
                franchiseEntitiesPage.getliItemWebTerritory(relationshipTypeOption1).click({ force: true})
                cy.wait(2000)
            })

            franchiseEntitiesPage.getCreateButton().click().then(function()
            {
                cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible'))
            })
        }
    })
});

//--------------------------------------------

Then('Error Message for Primary Key Should be Displayed', () => {
    var errorMsg = data.entityErrorMsg[0]

    franchiseEntitiesPage.getErrorMsg().then(function(element)
    {
        cy.log("ERROR:"+element.text())
        cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible').should('contain',errorMsg))
        franchiseEntitiesPage.getCancelButton().click()
    })
});

Then('Error Message for Effective Date Should be Displayed', () => {
    var errorMsg = data.entityErrorMsg[2]

    franchiseEntitiesPage.getErrorMsg().then(function(element)
    {
        cy.log("ERROR:"+element.text())
        cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible').should('contain',errorMsg))
        franchiseEntitiesPage.getCancelButton().click()
    })
});

Then('Error Message for Expiration Date Should be Displayed', () => {
    var errorMsg = data.entityErrorMsg[3]

    franchiseEntitiesPage.getErrorMsg().then(function(element)
    {
        cy.log("ERROR:"+element.text())
        cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible').should('contain',errorMsg))
        franchiseEntitiesPage.getCancelButton().click()
    })
});

Then('Error Message for Effective Date Should not be Greater Than Should be Displayed', () => {
    var errorMsg = data.entityErrorMsg[4]

    franchiseEntitiesPage.getErrorMsg().then(function(element)
    {
        cy.log("ERROR:"+element.text())
        cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible').should('contain',errorMsg))
        franchiseEntitiesPage.getCancelButton().click()
    })
});

Then('Error Message for Past Expiration Date Should be Displayed', () => {
    var errorMsg = data.entityErrorMsg[5]

    franchiseEntitiesPage.getErrorMsg().then(function(element)
    {
        cy.log("ERROR:"+element.text())
        cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible').should('contain',errorMsg))
        franchiseEntitiesPage.getCancelButton().click()
    })
});

Then('Error Message for Relationship Details Should be Displayed', () => {
    var errorMsg = data.entityErrorMsg[6]

    franchiseEntitiesPage.getErrorMsg().then(function(element)
    {
        cy.log("ERROR:"+element.text())
        cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible').should('contain',errorMsg))
        franchiseEntitiesPage.getCancelButton().click()
    })
});
Then('Error Message for Application Type Should be Displayed', () => {
    var errorMsg = data.entityErrorMsg[8]

    franchiseEntitiesPage.getErrorMsg().then(function(element)
    {
        cy.log("ERROR:"+element.text())
        cy.waitUntil(() =>franchiseEntitiesPage.getErrorMsg().should('be.visible').should('contain',errorMsg))
        franchiseEntitiesPage.getCancelButton().click()
    })
});
