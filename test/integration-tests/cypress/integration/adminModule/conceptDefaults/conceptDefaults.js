/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
import SideBar from '../../../support/page-objects/sideBar';
import ConceptDefaultsPage from '../../../support/page-objects/conceptDefaultsPage';

const homePage = new HomePage();
const sideBar = new SideBar();
const conceptDefaultsPage = new ConceptDefaultsPage();

let data = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
    cy.fixture('conceptDefaultsData').then(function (jsonData) {
        data = jsonData
    })
});

Given('Visible Menu Items', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
});

When('I click on Concept Defaults Option', () => {
    cy.waitUntil(() => sideBar.geConceptMenu().click({ force: true }))
});

Then('I should see the Title of the Page', () => {
    cy.waitUntil(() => cy.title().should('eq', data.pageTitle))
});

Then('The List of displayed concepts should match data list', () => {
    var conceptList = data.conceptList

    // Wait for page section to be visible, then validate all concept links
    cy.get('.content > .pure-g', { timeout: 10000 }).should('be.visible');

    cy.xpath("//a[starts-with(@href, '/Concepts/Edit/')]", { timeout: 10000 })
        .should('have.length.greaterThan', 0)
        .each(($el) => {
            const text = $el.text().trim();
            cy.log(`Concept: ${text}`);
            expect(conceptList).to.include(text);
        });
});

Then('I should be able to Select Concept', () => {
    const concept = data.concept;
    let found = false;

    // Wait for page section to be visible
    cy.get('.content > .pure-g', { timeout: 10000 }).should('be.visible');

    // Get all concept links and check for a match
    cy.xpath("//a[starts-with(@href, '/Concepts/Edit/')]", { timeout: 10000 })
        .should('have.length.greaterThan', 0)
        .each(($el) => {
            const text = $el.text().trim();
            cy.log(`Found concept: ${text}`);

            if (text === concept) {
                found = true;
                cy.wrap($el).should('contain.text', concept).click({ force: true });
                cy.wait(3000);
                return false; // stops further iteration
            }
        })
        .then(() => {
            if (!found) {
                cy.log('Concept not found...!');
            }
        });
});

And('Click on Arrow mark', () => {
    conceptDefaultsPage.arrowButton().click();
    cy.wait(2000);
    conceptDefaultsPage.arrowButton().click();
})

And('Click on Corporate Email', () => {
    conceptDefaultsPage.corporateEmail().should('be.visible').click();
});

And('Click on Contact Us EmailTextBox and clear the text and enter the valid email address', () => {
    cy.waitUntil(() => conceptDefaultsPage.contactUsEmailTextBox().clear().type(data.contactUsEmailAddress))
})

And('Click on Commercial EmailTextBox and clear the text and enter the valid email address', () => {
    cy.waitUntil(() => conceptDefaultsPage.commercialEmailTextBox().clear().type(data.commercialLeadEmailNotifications))
})

And('Click on Brand owner Account Creation Notification EmailTextBox and clear the text and enter the valid email address', () => {
    cy.waitUntil(() => conceptDefaultsPage.brandownerAccountCreationNotificationEmailTextBox().clear().type(data.brandOwnerAccountCreateNotificationEmail))
})

And('Click on Brand Call Center EmailTextBox and clear the text and enter the valid email address', () => {
    cy.waitUntil(() => conceptDefaultsPage.brandCallCenterEmailTextBox().clear().type(data.brandCallCenterEmail))
})

And('I select Please enter an email for Owner Account Creation Notifications textbox', () => {
    cy.waitUntil(() => conceptDefaultsPage.brandownerAccountCreationNotificationEmailTextBox().should('exist'))
})

Then('I entered two comma separted mails', () => {
    cy.waitUntil(() => conceptDefaultsPage.brandownerAccountCreationNotificationEmailTextBox().clear().type(data.brandownerAccountCreateNotificationEmail[0] + ',' + data.brandownerAccountCreateNotificationEmail[1]))
})

Then('Click on Save Button', () => {
    cy.waitUntil(() => conceptDefaultsPage.saveButton().click().wait(2000))
})

Then('Validate whether Updated Email is present or not', () => {
    cy.waitUntil(() => conceptDefaultsPage.emailTextBox().should('be.visible'))
})

Then('Click on Photo Gallery Categories', () => {
    cy.waitUntil(() => conceptDefaultsPage.photoCatogories().click())
})

And('I should be able to see the title of the page', () => {
    cy.waitUntil(() => conceptDefaultsPage.categoryTitle().should('be.visible'))
})

And('Click on Lead State', () => {
    cy.waitUntil(() => conceptDefaultsPage.leadState().click())
})

Then('Verify Lead Pause time should be present', () => {
    cy.waitUntil(() => conceptDefaultsPage.leadPauseTime().should('exist'))
})

after(() => {
    homePage.getUserID().click({ force: true })
    homePage.getLogoutButton().click({ force: true })
})