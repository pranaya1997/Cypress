import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import '../../../support/commands'

import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import EmployeeBiosPage from '../../../support/page-objects/employeeBiosPage';

const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const verifyTabs = new VerifyTabs();
const employeeBiosPage = new EmployeeBiosPage();


let data = {}

before(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })

    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))

    // Select Franchise Profile by filtering License
    const locations = ["DVW99999"]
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

beforeEach(() => {
    cy.fixture('employeeBiosData').then(function (jsonData) {
        data = jsonData
    })
});

Given('User can see Employee Bios tab on Web Location Franchise Profile page', () => {
    cy.waitUntil(() => verifyTabs.selectEmployeeBios().should('be.visible'))
})

And('User clicks on Employee Bios tab', () => {
    cy.waitUntil(() => verifyTabs.selectEmployeeBios().click({ force: true }))
})

Then('Verify user can see Create New Bio button', () => {
    cy.waitUntil(() => employeeBiosPage.getCreateNewBioButton().should('be.visible').click())
})

When('User fills all the fields except City', () => {
    cy.waitUntil(() => employeeBiosPage.getEmployeeBioInputTypeField(data.employeeBioInputFields[0]).should('be.visible').clear().type(data.FirstName))
    cy.waitUntil(() => employeeBiosPage.getEmployeeBioInputTypeField(data.employeeBioInputFields[1]).should('be.visible').clear().type(data.LastName))
    cy.waitUntil(() => employeeBiosPage.getEmployeeBioInputTypeField(data.employeeBioInputFields[2]).should('be.visible').clear().type(data.displayName))
    cy.waitUntil(() => employeeBiosPage.getEmployeeBioInputTypeField(data.employeeBioInputFields[3]).should('be.visible').clear().type(data.Title))
    cy.waitUntil(() => employeeBiosPage.getEmployeeBioInputTypeField(data.employeeBioInputFields[4]).should('be.visible').clear().type(data.Children))
    cy.waitUntil(() => employeeBiosPage.getEmployeeBioInputTypeField(data.employeeBioInputFields[6]).should('be.visible').clear().type(data.State))
    cy.waitUntil(() => employeeBiosPage.getEmployeeBioInputTypeField(data.employeeBioInputFields[7]).should('be.visible').clear().type(data.YearHired1))
    cy.waitUntil(() => employeeBiosPage.getEmployeeBioInputTypeField(data.employeeBioInputFields[8]).should('be.visible').clear().type(data.ExperienceatHireDate))
    cy.waitUntil(() => employeeBiosPage.getGenderDropDownField().click())
    cy.waitUntil(() => employeeBiosPage.setGenderDropdownFieldValue(data.Gender).click())
    cy.waitUntil(() => employeeBiosPage.getMaritalStatusDropDownField().click())
    cy.waitUntil(() => employeeBiosPage.setMaritalStatusDropdownFieldValue(data.MaritalStatus).click())
})

Then('Verify Save Details Bio button should be in disable state', () => {
    cy.waitUntil(() => employeeBiosPage.getSaveButton('Save Bio Details').should('have.attr', 'disabled'))
})

When('User fills all the fields', () => {
    cy.waitUntil(() => employeeBiosPage.getEmployeeBioInputTypeField(data.employeeBioInputFields[0]).scrollIntoView().should('be.visible').clear().type(data.FirstName))
    cy.waitUntil(() => employeeBiosPage.getEmployeeBioInputTypeField(data.employeeBioInputFields[1]).should('be.visible').clear().type(data.LastName))
    cy.waitUntil(() => employeeBiosPage.getEmployeeBioInputTypeField(data.employeeBioInputFields[2]).should('be.visible').clear().type(data.displayName))
    cy.waitUntil(() => employeeBiosPage.getEmployeeBioInputTypeField(data.employeeBioInputFields[3]).should('be.visible').clear().type(data.Title))
    cy.waitUntil(() => employeeBiosPage.getEmployeeBioInputTypeField(data.employeeBioInputFields[4]).should('be.visible').clear().type(data.Children))
    cy.waitUntil(() => employeeBiosPage.getEmployeeBioInputTypeField(data.employeeBioInputFields[5]).should('be.visible').clear().type(data.City))
    cy.waitUntil(() => employeeBiosPage.getEmployeeBioInputTypeField(data.employeeBioInputFields[6]).should('be.visible').clear().type(data.State))
    cy.waitUntil(() => employeeBiosPage.getEmployeeBioInputTypeField(data.employeeBioInputFields[7]).should('be.visible').clear().type(data.YearHired1))
    cy.waitUntil(() => employeeBiosPage.getEmployeeBioInputTypeField(data.employeeBioInputFields[8]).should('be.visible').clear().type(data.ExperienceatHireDate))
    cy.waitUntil(() => employeeBiosPage.getGenderDropDownField().click())
    cy.waitUntil(() => employeeBiosPage.setGenderDropdownFieldValue(data.Gender).click())
    cy.waitUntil(() => employeeBiosPage.getMaritalStatusDropDownField().click())
    cy.waitUntil(() => employeeBiosPage.setMaritalStatusDropdownFieldValue(data.MaritalStatus).click())
})

And('User clicks on Save Details Bio button', () => {
    cy.waitUntil(() => employeeBiosPage.getSaveButton('Save Bio Details').should('be.visible').click())
})

Then('Verify details should be saved without any error', () => {
    employeeBiosPage.getGeneratedBioData().should(($el) => {
        expect($el.get(0).innerText).to.contain(data.displayName);
    })
})

Given('User clicks on Select Certificates input box', () => {
    cy.waitUntil(() => employeeBiosPage.selectCertificateInputbox().click())
})

And('User select a certificate from dropdown', () => {
    cy.waitUntil(() => employeeBiosPage.selectCertificateFromDropdownOption().click())
})

Then('Verify user can successfully Save the certificate', () => {
    cy.waitUntil(() => employeeBiosPage.saveCertificateDetailsButton().click())
})

Given('User check English as Language known', () => {
    cy.waitUntil(() => employeeBiosPage.getLanguageCheckBox(data.LanuguageKnown[0]).should('be.visible').click())
})

When('User clicks on Save Language Details button', () => {
    cy.waitUntil(() => employeeBiosPage.getSaveButton('Save Language Details').should('be.visible').click())
})

Given('User add High School details', () => {
    cy.waitUntil(() => employeeBiosPage.getEducationInfoEditButtton(data.institutionTypes[0]).should('be.visible').click())
    cy.waitUntil(() => employeeBiosPage.getInstitutionNameInputField(data.institutionTypes[0]).should('be.visible').clear().type(data.institutionName[0]))
    cy.waitUntil(() => employeeBiosPage.getCityInputField(data.institutionTypes[0]).should('be.visible').clear().type(data.City))
    cy.waitUntil(() => employeeBiosPage.getStateInputField(data.institutionTypes[0]).should('be.visible').clear().type(data.State))
    cy.waitUntil(() => employeeBiosPage.getInstituionTypeCheckBox(data.institutionTypes[0]).should('be.visible').click())
    cy.waitUntil(() => employeeBiosPage.getUpdateEducationDetailsButton(data.institutionTypes[0]).should('be.visible').click())
})

And('User add Associate Degree details', () => {
    cy.waitUntil(() => employeeBiosPage.getEducationInfoEditButtton(data.institutionTypes[1]).should('be.visible').click())
    cy.waitUntil(() => employeeBiosPage.getInstitutionNameInputField(data.institutionTypes[1]).should('be.visible').clear().type(data.institutionName[1]))
    cy.waitUntil(() => employeeBiosPage.getCityInputField(data.institutionTypes[1]).should('be.visible').clear().type(data.City))
    cy.waitUntil(() => employeeBiosPage.getStateInputField(data.institutionTypes[1]).should('be.visible').clear().type(data.State))
    cy.waitUntil(() => employeeBiosPage.getInstituionTypeCheckBox(data.institutionTypes[1]).should('be.visible').click())
    cy.waitUntil(() => employeeBiosPage.getUpdateEducationDetailsButton(data.institutionTypes[1]).should('be.visible').click())
})

And('User add College Degree details', () => {
    cy.waitUntil(() => employeeBiosPage.getEducationInfoEditButtton(data.institutionTypes[2]).should('be.visible').click())
    cy.waitUntil(() => employeeBiosPage.getInstitutionNameInputField(data.institutionTypes[2]).should('be.visible').clear().type(data.institutionName[2]))
    cy.waitUntil(() => employeeBiosPage.getCityInputField(data.institutionTypes[2]).should('be.visible').clear().type(data.City))
    cy.waitUntil(() => employeeBiosPage.getStateInputField(data.institutionTypes[2]).should('be.visible').clear().type(data.State))
    cy.waitUntil(() => employeeBiosPage.getInstituionTypeCheckBox(data.institutionTypes[2]).should('be.visible').click())
    cy.waitUntil(() => employeeBiosPage.getUpdateEducationDetailsButton(data.institutionTypes[2]).should('be.visible').click())
})

When('User clicks on Save Education Details button', () => {
    cy.waitUntil(() => employeeBiosPage.getSaveButton('Save Education Details').should('be.visible').click())
})

Given('User clicks on Select Employee inputbox', () => {
    cy.waitUntil(() => employeeBiosPage.getSelectEmployeeInputbox().click())
})

When('User select a employee from dropdown options', () => {
    cy.waitUntil(() => employeeBiosPage.selectEmployeeFromDropdownOptionsList().first().click())
    cy.get('body').click('topLeft');
})

And('User clicks on Add Employee button', () => {
    cy.waitUntil(() => employeeBiosPage.addEmployeeButton().click())
})

Then('Verify employee is added successfully', () => {
    cy.waitUntil(() => employeeBiosPage.employeeWhichAdded().should('have.length', 1))
})

Given('User clicks on select photo button and attach an image', () => {
    var imageName = data.employeeBioImage
    employeeBiosPage.getSelectPhotoButton().attachFile(imageName, 'image/jpeg')
})

And('User save Cirular & Square image', () => {
    cy.waitUntil(() => employeeBiosPage.getcircleImageSaveButton().click())
    cy.wait(2000)
    cy.waitUntil(() => employeeBiosPage.getSqaureImageSaveButton().click())
})

And('User clicks final Save button', () => {
    cy.waitUntil(() => employeeBiosPage.getFinalSaveButton().should('be.visible').click())
    cy.wait(10000)
    cy.scrollTo('top')
})

When('User close Employee Bio form', () => {
    cy.waitUntil(() => employeeBiosPage.getCloseButtonForEmployeeBioform().click())
})

Then('Verify user can see a Employee Bio record is created', () => {
    employeeBiosPage.createdEmployeeBioRecords().each(($el) => {
        var displayName = $el.text()
        expect(displayName).to.include(data.displayName)
    })
})

And('Verify user can delete the Employee Bio record', () => {
    cy.waitUntil(() => employeeBiosPage.getDeleteEmployeeBioRecordButton().click({ multiple: true }))
})