/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
import SideBar from '../../../support/page-objects/sideBar';
import ManagedUsersPage from '../../../support/page-objects/managedUsersPage';
import AdminSectionPage from '../../../support/page-objects/adminSectionPage';

const homePage = new HomePage();
const sideBar = new SideBar();
const managedUsersPage = new ManagedUsersPage();
const adminSectionPage = new AdminSectionPage();

let data = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('managedUsersData').then(function(jsonData)
    {
        data = jsonData
    })
});

Given('Visible Menu Items', () => {
    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getAdministrationMenu().click())
});
  
When('I click on Managed Users Option', () => {
    cy.waitUntil(() =>sideBar.getManagedUsersMenu().click({ force: true}))
    cy.wait(50000)
});

Then('Header of the Page should be Valid', () => {
    cy.waitUntil(() =>managedUsersPage.getHeader().should('be.visible').should('have.text', data.pageTitle))
});

Then('I should see the Title of the Page', () => {
    cy.waitUntil(() =>cy.title().should('eq', data.pageTitle))
});

Then('All the elements of the page should be visible', () => {
    cy.waitUntil(() =>managedUsersPage.getSubTitle().should('be.visible').should('contain',data.subTitle))
    cy.waitUntil(() =>managedUsersPage.getInfoLink().should('be.visible').should('contain',data.infoLinkText))
    cy.waitUntil(() =>managedUsersPage.getAddNewUserBtn().should('be.visible'))
    cy.waitUntil(() =>managedUsersPage.getUserTable().should('be.visible'))
});

And('I clicked on Select users by role button',()=> {
    cy.waitUntil(() =>managedUsersPage.selectUsersByRoleBtn().should('be.visible').click())
})

Then('I can see Expire User passwords by Role popup window will display',()=> {
    cy.waitUntil(() =>managedUsersPage.expireUserPasswordByRolePopupWindow().should('be.visible'))
})

When('I click on Select user role list box',()=> {
    cy.waitUntil(() =>managedUsersPage.seleceUserRolesInputBox().should('be.visible').click())
})

Then('I can see under dropdown list BroadlyAdmin role exist',()=> {
    managedUsersPage.allUserList().each((userRole)=> {
       var allUserRoles = userRole.text().trim();
        if(allUserRoles === 'BroadlyAdmin'){
            expect(allUserRoles).to.equal('BroadlyAdmin')
        }
    })
})

Then('I can see under dropdown list AutomationTester role exist',()=> {
    managedUsersPage.allUserList().each((userRole)=> {
       var allUserRoles = userRole.text().trim();
        if(allUserRoles === 'AutomationTester'){
            expect(allUserRoles).to.equal('AutomationTester')
        }
    })
})

Given('User login with BroadlyAdmin role access', () => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('BroadlyAdminUser'), Cypress.env('PASSWORD'))
    })
});

And('User can see Adminstration tab in left menu bar and clicks on it',()=> {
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

Then('User can see only Admin Rules tab',()=> {
    cy.waitUntil(() => sideBar.getAdminRulesMenu().should('be.visible'))
})

When('User clicked on Admin Rules tab',()=> {
    cy.waitUntil(() => sideBar.getAdminRulesMenu().click({ force: true }))
    cy.wait(5000)
})

Then('Verify Admin Section Page will display',()=> {
    cy.waitUntil(() => adminSectionPage.pageTitle().should('have.text', 'Admin Section'))
})

And('Verify user can see Broadly Config tab in Admin Section Page',()=> {
    cy.waitUntil(() => adminSectionPage.adminSectionTabs().should('be.visible').should('have.length', 1))
})

Given('User login with AdminButNoBroadlyAdminUserAccess role', () => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('AdminButNoBroadlyAdminUserAccess'), Cypress.env('PASSWORD'))
    })
});

And('Verify user can not see Broadly Config tab in Admin Section Page',()=> {
    cy.waitUntil(() => adminSectionPage.adminSectionTabs().should('be.visible').then(($el) => {
        const tabText = $el.text();
        expect(tabText).not.to.include(data.AdminSectionTabsName[1]);
    }))
})

//-------------------------------------------------------------------

// after(() => {
//     homePage.getUserID().click({ force: true})
//     homePage.getLogoutButton().click({ force: true})
// })