import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import '../../../support/commands'

import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import FranchiseProfileEmployeeBiosPage from '../../../support/page-objects/franchiseProfileEmployeeBiosPage';

const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const verifyTabs = new VerifyTabs();
const employeeBiosPage = new FranchiseProfileEmployeeBiosPage();

let data = {}

before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })

    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))

    // Select Franchise Profile MDG/PDS by filtering License
    const locations = ["MDG20163","PDSNH240"]
    function getRandomLocation() {
        const randomIndex = Math.floor(Math.random() * locations.length);
        return locations[randomIndex];
    }
    const randomLocation = getRandomLocation();
    cy.wait(3000)
    franchiseProfilePage.licenceNumberFilter().click().wait(2000)
    franchiseProfilePage.applyFilter().type(randomLocation)
    franchiseProfilePage.apply().click();
    cy.wait(3000)
    franchiseProfilePage.editProfile().click({ force: true })
    Cypress.on('uncaught:exception', (err, runnable) => { //used to handle exception arising after the click
        return false
    })

    // Select Franchise Web Location
    verifyTabs.selectFranchiseWeblocation().click({ force: true })
    cy.wait(3000)
    cy.waitUntil(() => verifyTabs.selectOption().click({ force: true })
        .then(option => {
            option[0].click({ force: true });
        })
    )
    cy.wait(15000)
})

Given('User can see Employee Bios tab on Web Location Franchise Profile page', () => {
    cy.waitUntil(() => verifyTabs.selectEmployeeBios().should('be.visible'))
})

And('User clicks on Employee Bios tab', () => {
    cy.waitUntil(() => verifyTabs.selectEmployeeBios().click({ force: true }))
})

When('Verify user can see Create New Bio button and clicked on it', () => {
    cy.waitUntil(() => employeeBiosPage.getCreateNewBioButton().should('be.visible').click())
})

Then('Verify user can see Service Professional Title dropdown exist',()=> {
    cy.waitUntil(() => employeeBiosPage.serviceProfessionalTitle().should('exist'))
})

And('Verify user can delete the Employee Bio record', () => {
    cy.waitUntil(() => employeeBiosPage.getCloseButtonForEmployeeBioform().click())
    cy.waitUntil(() => employeeBiosPage.getDeleteEmployeeBioRecordButton().click({ multiple: true }))
})