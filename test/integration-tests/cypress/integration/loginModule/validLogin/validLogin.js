/// <reference types="Cypress" />

import { When, Then, Given } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
import SideBar from '../../../support/page-objects/sideBar';

const homePage = new HomePage();
const sideBar = new SideBar();

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL'))
});

When('I Enter Credentials', () => {
    cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
});

Then('I should see the UserID on home page', () => {
    homePage.getUserID().should('have.text',Cypress.env('USER_ID'))
});

Then('Verify I can see last deployed time',()=> {
    sideBar.lastDeployDate().then((date)=> {
        const lastUpdatedDate = date.text();
        cy.log('Last Updated Date is :' + lastUpdatedDate)
        const currentDate = new Date().toISOString().slice(0, 19);
        cy.log('Todays Date is :' + currentDate)
        if(currentDate > lastUpdatedDate) {
            cy.log('Todays date is greater than last updated date')
        }
    })
})