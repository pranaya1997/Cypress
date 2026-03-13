// / <reference types="Cypress" />
import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import CESServicesPage from '../../../support/page-objects/cesServicesPage';

const sideBar = new SideBar();
const cesServicesPage = new CESServicesPage();

let data = {};
var deafultProtypeName;
var defaultServiceName;
var defaultCatagoryName;
var defaultServiceNameInBrandAssignment;
var defaultWebCatagoryName;
var defaultSearchTermName;

before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
});

beforeEach(() => {
    cy.fixture('cesServicesData').then(function (jsonData) {
        data = jsonData
    })
})

Given('User can see Services tab in left menu bar under Administration menu', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.wait(2000)
    cy.get('body').then((body) => {
        if (body.find('i.expansion-link-state-icon.fa.fa-angle-down').length > 0) {
            cy.get('i.expansion-link-state-icon.fa.fa-angle-down').each(($el) => {
                cy.wrap($el).click()
            })
            cy.waitUntil(() => sideBar.getAdministrationMenu().should('be.visible').click())
            sideBar.getServicesMenu().should('be.visible')
        }
        else {
            cy.waitUntil(() => sideBar.getAdministrationMenu().should('be.visible').click())
            sideBar.getServicesMenu().should('be.visible')
        }
    })
})

When('User clicks on Services tab', () => {
    sideBar.getServicesMenu().click()
})

Then('User can see CES Services screen along with available tabs', () => {
    cesServicesPage.pageName().should('have.text', data.pageName)
    cesServicesPage.availableTabs().each(($el, index) => {
        cy.wrap($el).invoke('text').then((text) => {
            const tabs = text.trim()
            expect(tabs).to.equal(data.tabNames[index]);
        })
    })
})

Given('User select a ProtypeName and update with some name', () => {
    cesServicesPage.selectProtypeName().then((name) => {
        deafultProtypeName = name.text()
        cy.log(deafultProtypeName) // Appliance Repair
    })
    cesServicesPage.selectProtypeName().dblclick()
    cy.wait(3000)
    cesServicesPage.getTextOfSelectedProtypeName().then(($el) => {
        cy.wrap($el).clear().type(data.updatedProTypeName)
    })
})

When('User clicks on Protype Save button', () => {
    cesServicesPage.proTypeSaveBtn().click()
})

Then('Verify a successful toaster message should display', () => {
    cesServicesPage.toasterMessage().should('be.visible')
    cy.wait(2000)
})

And('User can see the last Updated time and the User who updated Protypes', () => {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are zero-based, so we add 1
    const day = String(today.getDate());

    const todayDate = `${year}-${month}-${day}`

    cesServicesPage.lastUpdatedInProtypes().then((lastUpdated) => {
        expect(lastUpdated.text()).to.eq(todayDate);
    });

    cesServicesPage.userInProtypes().then((user) => {
        expect(user.text()).to.eq(Cypress.env('USER_ID'));
    });
})

Then('User reset the selected Protype Name to its default name', () => {
    cesServicesPage.selectProtypeName().dblclick()
    cy.wait(3000)
    cesServicesPage.getTextOfSelectedProtypeName().then(($el) => {
        cy.wrap($el).clear().type(deafultProtypeName)
    })
    cesServicesPage.proTypeSaveBtn().click()
})

// ===================================================================================

Given('User navigates to Services tab', () => {
    cesServicesPage.availableTabs().each(($el) => {
        cy.wrap($el).invoke('text').then((text) => {
            const tabs = text.trim()
            if (tabs == data.tabNames[1]) {
                cy.wrap($el).click()
            }
        })
    })
})

When('User select a service and clicks on Edit button', () => {
    cesServicesPage.getTextOfSelectedServiceName().then((name) => {
        defaultServiceName = name.text()
        cy.log(defaultServiceName) // Residential Appliance Parts
    })
    cesServicesPage.servicesHorizontalScrollBar().scrollTo('right')
    cesServicesPage.serviceEditButton().click()
    cy.wait(2000)
})

Then('User can see a popup window will display to edit selected service', () => {
    cesServicesPage.selectedServicePopupWindow().should('be.visible').and('contain.text', defaultServiceName);
})

When("User update Service Name, Service Types, Protype and Country", () => {
    cesServicesPage.serviceNameTextbox().clear().type(data.updatedServiceName)
})

And('User clicks on apply button', () => {
    cesServicesPage.applyBtn().click()
})

And('User can see the last Updated time and the User who updated Services', () => {
    cesServicesPage.popupWindowCloseBtn().click()

    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are zero-based, so we add 1
    const day = String(today.getDate());

    const todayDate = `${year}-${month}-${day}`

    cesServicesPage.lastUpdatedInServices().then((lastUpdated) => {
        expect(lastUpdated.text()).to.eq(todayDate);
    });

    cesServicesPage.userInServices().then((user) => {
        expect(user.text()).to.eq(Cypress.env('USER_ID'));
    });
})

Then('User reset the selected Service name to its default name', () => {
    cesServicesPage.serviceEditButton().click()
    cy.wait(2000)
    cesServicesPage.serviceNameTextbox().clear().type(defaultServiceName)
    cesServicesPage.applyBtn().click()
    cesServicesPage.popupWindowCloseBtn().click()
})

// ===================================================================================

Given('User navigates to Catagories tab', () => {
    cesServicesPage.availableTabs().each(($el) => {
        cy.wrap($el).invoke('text').then((text) => {
            const tabs = text.trim()
            if (tabs == data.tabNames[2]) {
                cy.wrap($el).click()
            }
        })
    })
})

Then('User select a Catagory Name and update with some name', () => {
    cesServicesPage.selectCatagoryName().then((name) => {
        defaultCatagoryName = name.text()
        cy.log(defaultCatagoryName) // Accent Lighting Services
    })
    cesServicesPage.selectCatagoryName().dblclick()
    cy.wait(3000)
    cesServicesPage.getTextOfSelectedCatagoryName().then(($el) => {
        cy.wrap($el).clear().type(data.updatedCatagoryName)
    })
})

When('User clicks on Catagory Save button', () => {
    cesServicesPage.catagorySaveBtn().click()
})

And('User can see the last Updated time and the User who updated Catagories', () => {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are zero-based, so we add 1
    const day = String(today.getDate());

    const todayDate = `${year}-${month}-${day}`

    cesServicesPage.lastUpdatedInCatagories().then((lastUpdated) => {
        expect(lastUpdated.text()).to.eq(todayDate);
    });

    cesServicesPage.userInCatagories().then((user) => {
        expect(user.text()).to.eq(Cypress.env('USER_ID'));
    });
})

Then('User reset the selected Catagory Name to its default name', () => {
    cesServicesPage.selectCatagoryName().dblclick()
    cy.wait(3000)
    cesServicesPage.getTextOfSelectedCatagoryName().then(($el) => {
        cy.wrap($el).clear().type(defaultCatagoryName)
    })
    cesServicesPage.catagorySaveBtn().click()
})

// ===================================================================================

Given('User navigates to Brand Assignments tab', () => {
    cesServicesPage.availableTabs().each(($el) => {
        cy.wrap($el).invoke('text').then((text) => {
            const tabs = text.trim()
            if (tabs == data.tabNames[3]) {
                cy.wrap($el).click()
            }
        })
    })
})

Then('User select a concept from dropdown', () => {
    // cesServicesPage.selectConceptDropdown().then(($el) => {
    //     cy.wrap($el).find('option').then((options) => {
    //         const randomIndex = Math.floor(Math.random() * options.length);
    //         const randomValue = options[randomIndex].value;
    //         cy.wrap($el).select(randomValue)
    //     })
    // })
    cesServicesPage.selectConceptDropdown().select(1)
})

When('User clicks on edit button to update a service', () => {
    cesServicesPage.getTextOfSelectedServiceNameInBrandAssignment().then((name) => {
        defaultServiceNameInBrandAssignment = name.text()
        cy.log(defaultServiceNameInBrandAssignment) // Special Event Cleaning
    })
    cesServicesPage.editButtonInBrandAssignments().click()
    cy.viewport(1500, 800)
    cy.wait(2000)
})

Then('User can see a popup window will display with Assignments and Search terms tab', () => {
    cesServicesPage.selectedServicePopupWindowInBrandAssignment().should('be.visible').and('contain.text', defaultServiceNameInBrandAssignment);
    cesServicesPage.tabsInsidePopupWindow().each(($el, index) => {
        cy.wrap($el).invoke('text').then((text) => {
            const tabs = text.trim()
            expect(tabs).to.equal(data.tabNamesInPopupWindowforBA[index]);
        })
    })
})

Then('User select Web Catagory Name and update', () => {
    cesServicesPage.webCatagoryNameInputBox().click()
    cesServicesPage.webCatagoryNameList().first().click()
})

And('User clicks on Update Brand Assignment button', () => {
    cesServicesPage.updateBrandAssignmentBtn().click()
})

Then('User reset the Web Catagory Name to its default name', () => {
    cesServicesPage.webCatagoryNameInputBox().clear().type(data.webCatagoryName).type('{enter}')
    cesServicesPage.updateBrandAssignmentBtn().click()
    cy.wait(3000)
})

Then('User navigates to Search Term tab',()=> {
    cesServicesPage.tabsInsidePopupWindow().each(($el) => {
        cy.wrap($el).invoke('text').then((text) => {
            const tabs = text.trim()
            if (tabs == data.tabNamesInPopupWindowforBA[1]) {
                cy.wrap($el).click()
            }
        })
    })
})

When('User select a Search Term Name and update with some name',()=> {
    cesServicesPage.selectSearchTermName().then((name) => {
        defaultSearchTermName = name.text()
        cy.log(defaultSearchTermName) // event cleaning
    })
    cesServicesPage.selectSearchTermName().dblclick()
    cy.wait(3000)
    cesServicesPage.getTextOfSelectedSearchTermName().then(($el) => {
        cy.wrap($el).clear().type(data.updatedSearchTermName)
    })
})

And('User clicks on Search Term Name Save button',()=> {
    cesServicesPage.searchTermNameSaveBtn().click()
})

And('User can see the last Updated time and the User who updated Search Term Name',()=> {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are zero-based, so we add 1
    const day = String(today.getDate());

    const todayDate = `${year}-${month}-${day}`

    cesServicesPage.lastUpdatedInSearchTerms().then((lastUpdated) => {
        expect(lastUpdated.text()).to.eq(todayDate);
    });

    cesServicesPage.userInSearchTerms().then((user) => {
        expect(user.text()).to.eq(Cypress.env('USER_ID'));
    });
})

Then('User reset the selected Search Term Name to its default name',()=> {
    cesServicesPage.selectSearchTermName().dblclick()
    cy.wait(3000)
    cesServicesPage.getTextOfSelectedSearchTermName().then(($el) => {
        cy.wrap($el).clear().type(defaultSearchTermName)
    })
    cesServicesPage.searchTermNameSaveBtn().click()
})

And('User close the popup window', () => {
    cesServicesPage.closeBtn().click()
})

And('User can see the last Updated time and the User who updated Service Name in Brand Assignment page',()=> {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are zero-based, so we add 1
    const day = String(today.getDate());

    const todayDate = `${year}-${month}-${day}`

    cesServicesPage.lastUpdatedInBrandAssignments().then((lastUpdated) => {
        expect(lastUpdated.text()).to.eq(todayDate);
    });

    cesServicesPage.userInBrandAssignments().then((user) => {
        expect(user.text()).to.eq(Cypress.env('USER_ID'));
    });
})