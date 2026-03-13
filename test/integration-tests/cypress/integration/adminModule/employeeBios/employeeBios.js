/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import { makeRandomString } from '../../../support/generic-library/commonGenericFunctions';
import EmplyoeeBioPage from '../../../support/page-objects/employeesBioPage';
import FranchiseProfileEmployeeBiosPage from '../../../support/page-objects/franchiseProfileEmployeeBiosPage';
import SideBar from '../../../support/page-objects/sideBar';

const sideBar = new SideBar();

const employeeBioImage = new EmplyoeeBioPage()
const franchiseProfileEmployeeBiosPage = new FranchiseProfileEmployeeBiosPage()


let data = {};
let data1 = {};
let data2 = {};
//let displayName =makeRandomString(5)

before(function () {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
    cy.fixture('franchiseProfileData').then(function (jsondata) {
        data = jsondata
    })
    cy.fixture('franchiseProfileEmployeesBioData').then(function (jsondata) {
        data1 = jsondata
    })
    cy.fixture('employeesBioData').then(function (jsondata) {
        data2 = jsondata
    })
})

Given('Visible Menu Items', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.wait(2000)

});

And('Select Employee Bios Tab from Admin Menu', () => {
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.wait(2000)
    cy.waitUntil(() => sideBar.getEmployeeBiosMenu().click())
})

And('Find the Employee Bio Record to Edit Where DisplayName is Empty and Bio Complete is False', () => {

    cy.wait(10000);
    var size;
    employeeBioImage.findEmployeeBioRecord(data2.concept).each(($el, $list) => {
        size = cy.wrap($list);
        if (size == 0) {
            cy.console.error('Required Employees Bio Record Does not exists.');
        }
        else {
            cy.wrap($el).click();
            return false;
        }

    })
    
    And('Fill Employee Bio Details and Save', () => {

        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getEmployeeBioInputTypeField(data1.employeeBioInputFields[0]).should('be.visible').clear().type(data1.FirstName))
        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getEmployeeBioInputTypeField(data1.employeeBioInputFields[1]).should('be.visible').clear().type(data1.LastName))

        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getEmployeeBioInputTypeField(data1.employeeBioInputFields[2]).should('be.visible').type(data1.displayName))

        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getEmployeeBioInputTypeField(data1.employeeBioInputFields[8]).should('be.visible').type(data1.Title))

        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getEmployeeBioInputTypeField(data1.employeeBioInputFields[3]).should('be.visible').clear().type(data1.NumberOfChildren))

        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getEmployeeBioInputTypeField(data1.employeeBioInputFields[4]).should('be.visible').clear().type(data1.CityName))

        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getEmployeeBioInputTypeField(data1.employeeBioInputFields[5]).should('be.visible').clear().type(data1.State))

        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getEmployeeBioInputTypeField(data1.employeeBioInputFields[6]).should('be.visible').clear().type(data1.YearHired1))

        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getEmployeeBioInputTypeField(data1.employeeBioInputFields[7]).should('be.visible').clear().type(data1.ExperienceatHireDate))

        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getGenderDropDownField().click())
        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.setGenderDropdownFieldValue(data1.Gender).click())
        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getMaritalStatusDropDownField().click())
        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.setMaritalStatusDropdownFieldValue(data1.MaritalStatus).click())
        // cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getWebLocationDeleteButton(data1.WebLocations2[0]).should('be.visible').click())
        // cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getSelectWebLocationDropdown().should('be.visible').click())
        // cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getWebLocationListOption(data1.WebLocations2[0]).should('be.visible').click())

        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getSaveButton('Save Bio Details').should('be.visible').click())
        franchiseProfileEmployeeBiosPage.getGeneratedBioData().should(($el) => {
            expect($el.get(0).innerText).to.contain(data1.displayName);
        })


    })

    And('Fill Language Details and Save', () => {
        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getLanguageCheckBox(data1.LanuguageKnown[0]).should('be.visible').click())
        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getLanguageCheckBox(data1.LanuguageKnown[1]).should('be.visible').click())
        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getSaveButton('Save Language Details').should('be.visible').click())
        franchiseProfileEmployeeBiosPage.getGeneratedBioData().should(($el) => {
            expect($el.get(0).innerText).to.contain(data1.LanuguageKnown[0]);
            expect($el.get(0).innerText).to.contain(data1.LanuguageKnown[1]);
        })
    })

    And('Fill Education Details and Save', () => {
        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getEducationInfoEditButtton(data1.institutionTypes[0]).should('be.visible').click())

        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getInstitutionNameInputField(data1.institutionTypes[0]).should('be.visible').clear().type(data1.institutionName[0]))
        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getCityInputField(data1.institutionTypes[0]).should('be.visible').clear().type(data1.CityName))
        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getStateInputField(data1.institutionTypes[0]).should('be.visible').clear().type(data1.State))
        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getInstituionTypeCheckBox(data1.institutionTypes[0]).should('be.visible').click())
        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getUpdateEducationDetailsButton(data1.institutionTypes[0]).should('be.visible').click())

        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getSaveButton('Save Education Details').should('be.visible').click())

        franchiseProfileEmployeeBiosPage.getGeneratedBioData().should(($el) => {
            expect($el.get(0).innerText).to.contain(data1.institutionName[0]);
            expect($el.get(0).innerText).to.contain(data1.CityName);
            expect($el.get(0).innerText).to.contain(data1.State);
        })
    })

    And('Select Image and Save', () => {

        var imageName = data1.employeeBioImage2
        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getSelectPhotoButton().scrollIntoView().attachFile(imageName))

        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getcircleImageSaveButton().click())
        cy.wait(2000)
        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getSqaureImageSaveButton().click())
        cy.waitUntil(() => franchiseProfileEmployeeBiosPage.getFinalSaveButton().should('be.visible').click())
        cy.wait(10000)

    })
    And('Close Employee Bio form and reload the page', () => {
        cy.waitUntil(() => employeeBioImage.getCloseButtonForEmployeeBioform().last().click({ multiple: true }))
        cy.reload();
        cy.waitUntil(() => employeeBioImage.getDisplayNameField(data2.concept, data1.displayName).should('be.visible'))
    })
})

And('Try Deleting the Edited Employee Bio Record', () => {
    cy.waitUntil(() => employeeBioImage.getDeleteEmployeeBioRecordButton(data1.displayName).first().click())
})
















