import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import '../../../support/commands'

import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import ContactsPage from '../../../support/page-objects/contactsPage';

const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const verifyTabs = new VerifyTabs();
const contactsPage = new ContactsPage();

let data = {}

before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })

    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))

    // Select Franchise Profile by filtering License
    const locations = ["MRR99999"]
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
})

beforeEach(() => {
    cy.fixture('contactsData').then(function (jsonData) {
        data = jsonData
    })
});

Given('User can see Contacts tab on Web Location Franchise Profile page', () => {
    cy.waitUntil(() => verifyTabs.selectContacts().should('be.visible'))
})

And('User clicks on Contacts tab', () => {
    cy.waitUntil(() => verifyTabs.selectContacts().click({ force: true }))
})

Then('Verify user can see Contact Information', () => {
    cy.waitUntil(() => contactsPage.contactInformation().should('be.visible'))
})

When('User clicks on Create Contact button', () => {
    cy.waitUntil(() => contactsPage.createContactBtn().click())
    cy.wait(2000)
})

And('User fills all fields present under create contact window', () => {
    cy.waitUntil(() => contactsPage.name().type(data.Name))
    cy.waitUntil(() => contactsPage.selectPosition().select(0))
    cy.waitUntil(() => contactsPage.phone().type(data.Phone))
    cy.waitUntil(() => contactsPage.email().type(data.Email))
})

And('User clicks on new contact Apply button', () => {
    cy.waitUntil(() => contactsPage.createNewContactApplyBtn().click())
})

Then('Verify a successful toaster message should display', () => {
    contactsPage.toasterMessage().should('be.visible')
})

And('User fills all fields excluding email present under create contact window', () => {
    cy.waitUntil(() => contactsPage.name().type(data.Name))
    cy.waitUntil(() => contactsPage.selectPosition().select(1))
    cy.waitUntil(() => contactsPage.email().type(data.Email))
})

And('User fills all fields excluding phone present under create contact window', () => {
    cy.waitUntil(() => contactsPage.name().type(data.Name))
    cy.waitUntil(() => contactsPage.selectPosition().select(2))
    cy.waitUntil(() => contactsPage.phone().type(data.Phone))
})

When('User clicks on edit icon of first created contact', () => {
    cy.waitUntil(() => contactsPage.editIcon().eq(0).click())
})

And('User edit all fields present under create contact window', () => {
    cy.waitUntil(() => contactsPage.name().clear().type(data.EditedName))
    cy.waitUntil(() => contactsPage.selectPosition().select(3))
    cy.waitUntil(() => contactsPage.phone().clear().type(data.EditedPhone))
    cy.waitUntil(() => contactsPage.email().clear().type(data.EditedEmail))
})

When('User clicks on edit icon of second created contact', () => {
    cy.waitUntil(() => contactsPage.editIcon().eq(1).click())
})

And('User edit all fields excluding email present under create contact window', () => {
    cy.waitUntil(() => contactsPage.name().clear().type(data.EditedName))
    cy.waitUntil(() => contactsPage.selectPosition().select(2))
    cy.waitUntil(() => contactsPage.phone().clear().type(data.EditedPhone))
})

When('User clicks on edit icon of third created contact', () => {
    cy.waitUntil(() => contactsPage.editIcon().eq(2).click())
})

And('User edit all fields excluding phone present under create contact window', () => {
    cy.waitUntil(() => contactsPage.name().clear().type(data.EditedName))
    cy.waitUntil(() => contactsPage.selectPosition().select(3))
    cy.waitUntil(() => contactsPage.email().clear().type(data.EditedEmail))
})

Given('User select Contact Assignment as Service Call from the dropdown', () => {
    cy.wait(3000)
    cy.waitUntil(() => contactsPage.contactAssignmentDropdown().select(0))
})

And('User clicks on New Contact Assignment for Regular business hours', () => {
    cy.waitUntil(() => contactsPage.newContactAssignmentBtn(data.bussinessHoursType[0]).click())
    cy.wait(2000)
})

Then('User select a contact, give Communicate Wait Time in Create Contact Assignment popup page', () => {
    var randomNummber = Math.floor(Math.random() * 60) + 1
    cy.waitUntil(() => contactsPage.selectContact().select(1))
    cy.waitUntil(() => contactsPage.communicateWaitTimeTextbox().clear().type(randomNummber))
})

And('User makes sure Send Email check box should not be checked', () => {
    cy.waitUntil(() => contactsPage.sendEmailCheckBox().click())
})

And('User makes sure Send Text check box should not be checked', () => {
    cy.waitUntil(() => contactsPage.sendTextCheckBox().click())
})

And('User clicks on New Contact Assignment for After hours', () => {
    cy.waitUntil(() => contactsPage.newContactAssignmentBtn(data.bussinessHoursType[1]).click())
    cy.wait(2000)
})

When('User clicks on New Contact Assignment Apply button', () => {
    cy.waitUntil(() => contactsPage.createNewContactAssignmentApplyBtn().click())
})

Given('User select Contact Assignment as General Contact Us from the dropdown', () => {
    cy.wait(3000)
    cy.waitUntil(() => contactsPage.contactAssignmentDropdown().select(6))
})

When('User clicks on delete icon of created contact', () => {
    cy.wait(2000)
    contactsPage.contactDeleteIcon().its('length').then((length) => {
        for (let i = 1; i < length; i++) {  // Starting with 1 just to keep atleast 1 contact remaining
            contactsPage.contactDeleteIcon().eq(1).click()
        }
    })
})

Then('Verify contact is succefully deleted', () => {
    contactsPage.toasterMessage().should('be.visible')
})