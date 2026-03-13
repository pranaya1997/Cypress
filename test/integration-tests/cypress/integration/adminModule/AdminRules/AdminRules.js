// / <reference types="Cypress" />
import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import AdminSectionPage from '../../../support/page-objects/adminSectionPage';

const sideBar = new SideBar();
const adminSectionPage = new AdminSectionPage();

let data = {};
var random1;
var random2;

before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
});

beforeEach(() => {
    cy.fixture('adminRulesData').then(function (jsonData) {
        data = jsonData
    })
})

Given('User can see Adminstration tab in left menu bar', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.wait(2000)
    cy.get('body').then((body) => {
        if (body.find('i.expansion-link-state-icon.fa.fa-angle-down').length > 0) {
            cy.get('i.expansion-link-state-icon.fa.fa-angle-down').each(($el) => {
                cy.wrap($el).click()
            })
            cy.waitUntil(() => sideBar.getAdministrationMenu().should('be.visible').click())
        }
        else {
            cy.waitUntil(() => sideBar.getAdministrationMenu().should('be.visible').click())
        }
    })
})

When('User selects Admin Rules tab present under Adminstration', () => {
    cy.waitUntil(() => sideBar.getAdminRulesMenu().should('be.visible').click({ force: true }))
    cy.wait(5000)
})

Then('Verify user can see Admin Section Page on the screen with default tabs', () => {
    cy.waitUntil(() => adminSectionPage.pageTitle().should('have.text', data.PageTitle))
    cy.waitUntil(() => adminSectionPage.adminSectionTabs().should('be.visible').each(($el, index) => {
        const tabText = $el.text();
        expect(tabText).to.include(data.AdminSectionTabsName[index]);
    }))
})

Given('User is present by default in Admin Controls tab', () => {
    cy.waitUntil(() => adminSectionPage.adminControlsTab().should(($el) => {
        const attributeValue = $el.attr('aria-selected');
        expect(attributeValue).to.equal('true');
    }))
})

Then('User clicks on Broadly Config tab', () => {
    cy.waitUntil(() => adminSectionPage.broadlyConfigTab().click())
})

And('User can see all tabs present under Broadly Config tab match to our data list', () => {
    cy.waitUntil(() => adminSectionPage.broadlyConfigGridHeaders().should('be.visible').each(($el, index) => {
        const headerText = $el.text();
        expect(headerText).to.include(data.BroadlyConfigTabsName[index]);
    }))
})

And('User can see a Create New button on the Broadly Config screen', () => {
    cy.waitUntil(() => adminSectionPage.createNewBroadlyConfigBtn().should('be.visible'))
})

When('User Clicks on the Create New button present on Braodly Config screen', () => {
    cy.waitUntil(() => adminSectionPage.createNewBroadlyConfigBtn().click())
    cy.wait(2000)
    cy.scrollTo('top');
})

Then('Verify Create New Broadly Rules Popup will display', () => {
    cy.get('body').contains('Create New Broadly Rules').should('be.visible')
    cy.wait(1000)
    cy.scrollTo('top');
    cy.waitUntil(() => adminSectionPage.createNewBroadlyRulesPopupCloseBtn().click())
    cy.wait(2000)
})

Given('User choose a random concepts from the table and clicks on Edit button', () => {
    cy.waitUntil(() => adminSectionPage.conceptId().then(($el) => {
        cy.log('Total Concepts present in the table is : ' + $el.length);
        random1 = Math.floor(Math.random() * $el.length)
        if ($el.length > 1) {
            adminSectionPage.broadlyConfigEditBtn().eq(random1).click()
        }
    }))
    cy.wait(3000)
})

When('User update some details and clicks on Update Button', () => {
    cy.waitUntil(() => adminSectionPage.increaseValue().each(($el) => {
        cy.wrap($el).click()
    }))
    cy.waitUntil(() => adminSectionPage.checkbox().each(($el) => {
        cy.wrap($el).click()
    }))
    cy.waitUntil(() => adminSectionPage.broadlyConfigUpdateBtn().click())
    cy.wait(2000)
})

Then('Verify a successful toaster message should display in Broadly Config screen', () => {
    adminSectionPage.toasterMsg().should('be.visible')
})

And('User reset back all those changes did for Broadly Config updation', () => {
    cy.waitUntil(() => adminSectionPage.broadlyConfigEditBtn().eq(random1).click())
    cy.wait(3000)
    cy.waitUntil(() => adminSectionPage.decreaseValue().each(($el) => {
        cy.wrap($el).click()
    }))
    cy.waitUntil(() => adminSectionPage.checkbox().each(($el) => {
        cy.wrap($el).click()
    }))
    cy.waitUntil(() => adminSectionPage.broadlyConfigUpdateBtn().click())
    cy.wait(2000)
})

When('User clicks on Vendor Config Tab', () => {
    cy.waitUntil(() => adminSectionPage.vendorConfigTab().click())
    cy.wait(2000)
})

Then('User can see all tabs present under Vendor Config tab', () => {
    cy.waitUntil(() => adminSectionPage.vendorConfigGridHeaders().should('be.visible').each(($el, index) => {
        const headerText = $el.text();
        expect(headerText).to.include(data.VendorConfigTabsName[index]);
    }))
})

And('User can see a Create New button on the Vendor Config screen', () => {
    cy.waitUntil(() => adminSectionPage.createNewVendorConfigBtn().should('be.visible'))
})

When('User Clicks on the Create New button present on Vendor Config screen', () => {
    cy.waitUntil(() => adminSectionPage.createNewVendorConfigBtn().click())
    cy.wait(2000)
    cy.scrollTo('top');
})

Then('Verify Create new Vendor Rules Popup will display', () => {
    cy.get('body').contains('Create new Vendor Rule').should('be.visible')
    cy.wait(1000)
    cy.scrollTo('right');
    cy.waitUntil(() => adminSectionPage.createNewVendorRulesPopupCloseBtn().click())
    cy.wait(2000)
})

Given('User choose a random Vendor from the table and clicks on Edit button', () => {
    cy.waitUntil(() => adminSectionPage.vendorName().then(($el) => {
        cy.log('Total Vendors present in 1st page of table is : ' + $el.length);
        random2 = Math.floor(Math.random() * $el.length)
        if ($el.length > 1) {
            adminSectionPage.vendorConfigEditBtn().eq(random2).click()
        }
    }))
    cy.wait(3000)
})

When('User update Description, Display Name, Tag Name and clicks on Update button', () => {
    adminSectionPage.descriptionTextbox().invoke('attr', 'class').then((classValue) => {
        if (classValue.includes('ng-empty')) {
            adminSectionPage.descriptionTextbox().clear().type(data.Description)
        }
        else {
            cy.log('Description text box is prefilled with some data')
        }
    })
    adminSectionPage.displayNameTextbox().invoke('attr', 'class').then((classValue) => {
        if (classValue.includes('ng-empty')) {
            adminSectionPage.displayNameTextbox().clear().type(data.DisplayName)
        }
        else {
            cy.log('Display Name text box is prefilled with some data')
        }
    })
    adminSectionPage.tagNameTextbox().invoke('attr', 'class').then((classValue) => {
        if (classValue.includes('ng-empty')) {
            adminSectionPage.tagNameTextbox().clear().type(data.TagName)
        }
        else {
            cy.log('Tag Name text box is prefilled')
        }
    })
    cy.waitUntil(() => adminSectionPage.vendorAdminPopupUpdateBtn().click())
    cy.wait(3000)
})

Then('Verify a successful toaster message should display in Vendor Config Page', () => {
    adminSectionPage.toasterMsg().should('be.visible')
})

And('User reset back all those changes did for Vendor Rule updation', () => {
    cy.waitUntil(() => adminSectionPage.vendorConfigEditBtn().eq(random2).click())
    adminSectionPage.descriptionTextbox().clear()
    adminSectionPage.displayNameTextbox().clear()
    adminSectionPage.tagNameTextbox().clear()
    cy.waitUntil(() => adminSectionPage.vendorAdminPopupUpdateBtn().click())
})