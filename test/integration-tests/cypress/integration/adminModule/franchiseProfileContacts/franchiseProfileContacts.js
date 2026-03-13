/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import { makeRandomString } from '../../../support/generic-library/commonGenericFunctions';

import SideBar from '../../../support/page-objects/sideBar';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import FranchiseProfileContactsPage from '../../../support/page-objects/franchiseProfileContactsPage';

const sideBar = new SideBar();
const verifyTabs = new VerifyTabs();
const franchiseProfilePage = new FranchiseProfilePage();
const franchiseProfileContactsPage = new FranchiseProfileContactsPage();

let data = {};
let contactName = makeRandomString(5)
let contactNameForRegularBusinessHours = makeRandomString(5)
let contactNameForAfterHours = makeRandomString(5)
let contactNameForRegularBusinessAndAfterHours = makeRandomString(5)

beforeEach(() => {
    cy.fixture('franchiseProfileWeblocationContactsData').then(function (jsondata) {
        data = jsondata
    })
});

before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })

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

    // Select Franchise Profile menu
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().should('be.visible').click({ force: true }))

    // Select Franchise Profile by filtering License
    const locations = ["MRR9999"]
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

Given('User can see Contacts tab on Web Location Franchise Profile page',()=> {
    cy.waitUntil(() => verifyTabs.selectContacts().should('be.visible'))
})

And('User clicks on Contacts tab',()=> {
    cy.waitUntil(() => verifyTabs.selectContacts().click({ force: true }))
})

Then('Verify user can see Contact Information',()=> {
    cy.waitUntil(() => franchiseProfileContactsPage.contactInformation().should('be.visible'))
})

And('User create New Contact', () => {
    cy.waitUntil(() => franchiseProfileContactsPage.createNewContactButton().click());
    cy.waitUntil(() => franchiseProfileContactsPage.getContactNameInputField().invoke('removeAttr', 'disabled').should('not.be.disabled').type(contactName).wait(3000));
    cy.waitUntil(() => franchiseProfileContactsPage.getSelectPositionValue().select(data.Position[1]));
    cy.waitUntil(() => franchiseProfileContactsPage.getPhoneInputField().type(data.PhoneNumber));
    cy.waitUntil(() => franchiseProfileContactsPage.getEmailInputField().type(data.EmailId));
    cy.waitUntil(() => franchiseProfileContactsPage.getContactCreationApplyButton().click());
    cy.wait(2000)
})

And('User create new contact Assignments for Reguler Bussiness Hours', () => {
    cy.waitUntil(() => franchiseProfileContactsPage.getNewContactAssignmentButton(data.bussinessHoursType[0]).click());
    cy.wait(2000)
    cy.waitUntil(() => franchiseProfileContactsPage.selectContactOption().select(contactName));
    cy.waitUntil(() => franchiseProfileContactsPage.getCommunicationWaitTimeMinutesInputField().type('20'));
    cy.waitUntil(() => franchiseProfileContactsPage.getNewContactAssignmentApplyButton().click());
    cy.wait(2000)
})

And('User create new contact Assignments for After Bussiness Hours', () => {
    cy.waitUntil(() => franchiseProfileContactsPage.getNewContactAssignmentButton(data.bussinessHoursType[1]).click());
    cy.waitUntil(() => franchiseProfileContactsPage.selectContactOption().select(contactName));
    cy.waitUntil(() => franchiseProfileContactsPage.getCommunicationWaitTimeMinutesInputField().type('10'));
    cy.waitUntil(() => franchiseProfileContactsPage.getNewContactAssignmentApplyButton().click());
    cy.wait(2000)
})

And('User edit the contact assignment records for Reguler And After Bussiness Hours', () => {
    cy.waitUntil(() => franchiseProfileContactsPage.getEditContactAssignmentButton(data.bussinessHoursType[0]).each(($el) => {
        cy.wrap($el).click();
        cy.waitUntil(() => franchiseProfileContactsPage.getCommunicationWaitTimeMinutesInputField().type('60'));
        cy.waitUntil(() => franchiseProfileContactsPage.getNewContactAssignmentApplyButton().click());
        return false;
    }))
    cy.wait(2000)
    cy.waitUntil(() => franchiseProfileContactsPage.getEditContactAssignmentButton(data.bussinessHoursType[1]).each(($el) => {
        cy.wrap($el).click();
        cy.waitUntil(() => franchiseProfileContactsPage.getCommunicationWaitTimeMinutesInputField().type('60'));
        cy.waitUntil(() => franchiseProfileContactsPage.getNewContactAssignmentApplyButton().click());
        return false;
    }))
    cy.wait(2000)
})

And('User delete the added contact assignments for Reguler Hours and After Hours', () => {
    cy.waitUntil(() => franchiseProfileContactsPage.getDeleteContactAssignmentButton(data.bussinessHoursType[0]).each(($el) => {
        cy.wrap($el).click();
        return false;
    }))
    cy.wait(2000)

    cy.waitUntil(() => franchiseProfileContactsPage.getDeleteContactAssignmentButton(data.bussinessHoursType[1]).each(($el) => {
        cy.wrap($el).click();
        return false;
    }))
    cy.wait(2000)

    cy.waitUntil(() => franchiseProfileContactsPage.getDeleteContactButton().each(($el) => {
        cy.wrap($el).click();
        return false;
    }))
    cy.wait(2000)
})

When('User clicks on Create Contact button',()=> {
    cy.waitUntil(() => franchiseProfileContactsPage.createNewContactButton().click());
    cy.wait(2000)
})

And('User fills all fields present under create contact window for Regular Business Hours',()=> {
    cy.waitUntil(() => franchiseProfileContactsPage.getContactNameInputField().invoke('removeAttr', 'disabled').should('not.be.disabled').type(contactNameForRegularBusinessHours).wait(1000));
    cy.waitUntil(() => franchiseProfileContactsPage.getSelectPositionValue().select(data.Position[0]));
    cy.waitUntil(() => franchiseProfileContactsPage.getPhoneInputField().type(data.PhoneNumber));
    cy.waitUntil(() => franchiseProfileContactsPage.getEmailInputField().type(data.EmailId));
})

And('User makes sure Regular Hours toggle button is enabled',()=> {
    cy.waitUntil(() => franchiseProfileContactsPage.regularHoursToggleBtn().click())
})

And('User clicks on new contact Apply button',()=> {
    cy.waitUntil(() => franchiseProfileContactsPage.getContactCreationApplyButton().click());
})

Then('Verify a successful toaster message should display',()=> {
    franchiseProfileContactsPage.toasterMessage().should('be.visible')
})

And('User can see Contact Assignment get added under Regular Business Hours',()=> {
    cy.waitUntil(() => franchiseProfileContactsPage.newContactAssignmentRecordsForRegularBusinessHours().its('length').should('be.gt', 1))
})

And('User fills all fields present under create contact window for After Hours',()=> {
    cy.waitUntil(() => franchiseProfileContactsPage.getContactNameInputField().invoke('removeAttr', 'disabled').should('not.be.disabled').type(contactNameForAfterHours).wait(1000));
    cy.waitUntil(() => franchiseProfileContactsPage.getSelectPositionValue().select(data.Position[0]));
    cy.waitUntil(() => franchiseProfileContactsPage.getPhoneInputField().type(data.PhoneNumber));
    cy.waitUntil(() => franchiseProfileContactsPage.getEmailInputField().type(data.EmailId));
})

And('User makes sure After Hours toggle button is enabled',()=> {
    cy.waitUntil(() => franchiseProfileContactsPage.afterHoursToggleBtn().click())
})

And('User can see Contact Assignment get added under After Hours',()=> {
    cy.waitUntil(() => franchiseProfileContactsPage.newContactAssignmentRecordsForAfterHours().its('length').should('be.gt', 1))
})

And('User fills all fields present under create contact window for Regular Business and After Hours',()=> {
    cy.waitUntil(() => franchiseProfileContactsPage.getContactNameInputField().invoke('removeAttr', 'disabled').should('not.be.disabled').type(contactNameForRegularBusinessAndAfterHours).wait(1000));
    cy.waitUntil(() => franchiseProfileContactsPage.getSelectPositionValue().select(data.Position[0]));
    cy.waitUntil(() => franchiseProfileContactsPage.getPhoneInputField().type(data.PhoneNumber));
    cy.waitUntil(() => franchiseProfileContactsPage.getEmailInputField().type(data.EmailId));
})

When('User clicks on edit icon of created contact for Regular Hours',()=> {
    cy.waitUntil(() => franchiseProfileContactsPage.getEditContactButton().eq(0).click())
})

And('User edit all fields present under create contact window',()=> {
    cy.waitUntil(() => franchiseProfileContactsPage.getContactNameInputField().clear().type(data.EditedName))
    cy.waitUntil(() => franchiseProfileContactsPage.getSelectPositionValue().select(data.Position[2]))
    cy.waitUntil(() => franchiseProfileContactsPage.getPhoneInputField().clear().type(data.EditedPhone))
    cy.waitUntil(() => franchiseProfileContactsPage.getEmailInputField().clear().type(data.EditedEmail))
})

When('User clicks on edit icon of created contact for After Hours',()=> {
    cy.waitUntil(() => franchiseProfileContactsPage.getEditContactButton().eq(0).click())
})

When('User clicks on edit icon of created contact for both Regular and After Hours',()=> {
    cy.waitUntil(() => franchiseProfileContactsPage.getEditContactButton().eq(0).click())
})

When('User clicks on delete icon of created contact',()=> {
    cy.wait(2000)
    franchiseProfileContactsPage.getDeleteContactButton().click()
    cy.wait(2000)
})

Then('Verify contacts are successfully deleted',()=> {
    franchiseProfileContactsPage.toasterMessage().should('be.visible')
})