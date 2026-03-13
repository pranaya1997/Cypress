import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import SideBar from '../../../support/page-objects/sideBar';

import HomePage from '../../../support/page-objects/homePage';
import ZorWareSubscriptionImport from '../../../support/page-objects/zorWareSubscriptionImport'

const sideBar = new SideBar();
const zorWareSubscriptionImport = new ZorWareSubscriptionImport();
const homePage = new HomePage();


beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
});

Given('user is on the Zorware Subscription Import page', () => {
    sideBar.getMenuButton().click({ force: true });
    zorWareSubscriptionImport.getZorWareSubscriptionImport().click({ force: true });
  });

When('user import Invalid file type',()=> {
    zorWareSubscriptionImport.clickImportFile().attachFile('PhotoJPG.jpg', { subjectType: 'input' });
    zorWareSubscriptionImport.clickImport().click()
})

Then('user get error message',()=> {
    zorWareSubscriptionImport.invalidFileErrorMsg().should('be.visible')
})

When('user import Valid file type',()=> {
    zorWareSubscriptionImport.clickImportFile().attachFile('NSS - Valid.xlsx', { subjectType: 'input' });
})

Then('user able to import file',()=> {
    zorWareSubscriptionImport.clickImport().click()
    zorWareSubscriptionImport.importCloseIcon().click()
})