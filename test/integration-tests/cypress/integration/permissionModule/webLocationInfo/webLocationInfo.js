// / <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import VerifySubTabs from '../../../support/page-objects/verifySubTabs';
import WebLocationInfo from '../../../support/page-objects/webLocationInfo';

const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const verifyTabs = new VerifyTabs();
const verifySubTabs = new VerifySubTabs();
const webLocationInfo = new WebLocationInfo();

let data = {};
let data1 = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
    cy.fixture('verifyTabsData').then(function (jsondata) {
        data = jsondata
    })
    cy.fixture('webLocationInfoData').then(function (jsonData) {
        data1 = jsonData
    })
})

Given('Visible Menu Items', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
});

When('I click on Franchise Profiles Option', () => {
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))
});

And('Filter is applied', () => {
    cy.wait(3000)
    franchiseProfilePage.licenceNumberFilter().click().wait(2000)
    franchiseProfilePage.applyFilter().type(data.EmployeeBioAccountCodes[0])
    franchiseProfilePage.apply().click();
    cy.wait(3000)
    franchiseProfilePage.editProfile().click({ force: true })
});

And('Select any one of the franchise weblocation', () => {
    verifyTabs.selectFranchiseWeblocation().click({ force: true })
    cy.waitUntil(() => verifyTabs.selectOption().click({ force: true })
    .then(option => {
            option[0].click({ force: true });        
        }) 
    )
});

//scenario 1
Then('Click on WebsiteBusinessInfo tab', () => {
    cy.waitUntil(() => verifyTabs.selectWebsiteBusinessInfo().should('be.visible').click());
});

And('Click on WebLocationInfo tab', () => {
    cy.waitUntil(() => verifySubTabs.selectWebLocationInfo().should('be.visible').click());
});

And('Enter the new data', () => {
    cy.waitUntil(() => webLocationInfo.FirstNameInputField().clear().type(data1.editFirstNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.LastNameInputField().clear().type(data1.editLastNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.LocationNameInputField().clear().type(data1.editLocationNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.DBAShortNameInputField().clear().type(data1.editDBAShortNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.WebsiteUrlInputField().clear().type(data1.editMarketingIdValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MarketingIdInputField().clear().type(data1.editMarketingIdValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MainPhoneInputField().clear().type(data1.editMainPhoneValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MainEmailInputField().clear().type(data1.editMainEmailValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.CountryInputField().trigger('click', {force:true})).select(data1.editCountryValue[0])
    cy.waitUntil(() => webLocationInfo.Address1InputField().clear().type(data1.editAddress1Value, {force: true}))
    cy.waitUntil(() => webLocationInfo.Address2InputField().clear().type(data1.editAddress2Value, {force: true}))
    cy.waitUntil(() => webLocationInfo.CityInputField().clear().type(data1.editCityValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.StateInputField().trigger('click', {force:true})).select(data1.editStateValue[2])
    cy.waitUntil(() => webLocationInfo.PostalCodeInputField().clear().type(data1.editPostalCodeValue, {force: true}))
});

And('Verify the success message', () => {
    webLocationInfo.SaveButton().contains('Save').click()
    cy.on('window:alert', (str) => {
        expect(str).to.equal('Operation Successful')  
    })  
    cy.log('The alert is having the expected Success Message')
});

// Scenario 2
And('Enter the data for all the fields except FirstName', () => {
    cy.waitUntil(() => webLocationInfo.FirstNameInputField().clear())
    cy.waitUntil(() => webLocationInfo.LastNameInputField().clear({force:true}).type(data1.editLastNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.LocationNameInputField().clear().type(data1.editLocationNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.DBAShortNameInputField().clear().type(data1.editDBAShortNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.WebsiteUrlInputField().clear().type(data1.editMarketingIdValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MarketingIdInputField().clear().type(data1.editMarketingIdValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MainPhoneInputField().clear().type(data1.editMainPhoneValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MainEmailInputField().clear().type(data1.editMainEmailValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.CountryInputField().trigger('click', {force:true})).select(data1.editCountryValue[0])
    cy.waitUntil(() => webLocationInfo.Address1InputField().clear().type(data1.editAddress1Value, {force: true}))
    cy.waitUntil(() => webLocationInfo.Address2InputField().clear().type(data1.editAddress2Value, {force: true}))
    cy.waitUntil(() => webLocationInfo.CityInputField().clear().type(data1.editCityValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.StateInputField().trigger('click', {force:true})).select(data1.editStateValue[2])
    cy.waitUntil(() => webLocationInfo.PostalCodeInputField().clear().type(data1.editPostalCodeValue, {force: true}))
});

And('Verify if error message is displayed', () => {
    webLocationInfo.SaveButton().click()
    webLocationInfo.FirstNameInputField().then(($input) => {
        expect($input[0].validationMessage).to.eq('Please fill out this field.')
    })
});

//Scenario 3
And('Enter the data for all the fields except Location Name field', () => {
    cy.waitUntil(() => webLocationInfo.FirstNameInputField().clear().type(data1.editFirstNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.LastNameInputField().clear({force:true}).type(data1.editLastNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.LocationNameInputField().clear())
    cy.waitUntil(() => webLocationInfo.DBAShortNameInputField().clear().type(data1.editDBAShortNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.WebsiteUrlInputField().clear().type(data1.editMarketingIdValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MarketingIdInputField().clear().type(data1.editMarketingIdValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MainPhoneInputField().clear().type(data1.editMainPhoneValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MainEmailInputField().clear().type(data1.editMainEmailValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.CountryInputField().trigger('click', {force:true})).select(data1.editCountryValue[0])
    cy.waitUntil(() => webLocationInfo.Address1InputField().clear().type(data1.editAddress1Value, {force: true}))
    cy.waitUntil(() => webLocationInfo.Address2InputField().clear().type(data1.editAddress2Value, {force: true}))
    cy.waitUntil(() => webLocationInfo.CityInputField().clear().type(data1.editCityValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.StateInputField().trigger('click', {force:true})).select(data1.editStateValue[2])
    cy.waitUntil(() => webLocationInfo.PostalCodeInputField().clear().type(data1.editPostalCodeValue, {force: true}))
});

And('Verify if error message is displayed for Location Name field', () => {
    webLocationInfo.SaveButton().click()
    webLocationInfo.LocationNameInputField().then(($input) => {
        expect($input[0].validationMessage).to.eq('Please fill out this field.')
    })
})

// Scenario 4
And('Enter the invalid length data for Main Phone field', () => {
    cy.waitUntil(() => webLocationInfo.FirstNameInputField().clear().type(data1.editFirstNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.LastNameInputField().clear().type(data1.editLastNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.LocationNameInputField().clear().type(data1.editLocationNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.DBAShortNameInputField().clear().type(data1.editDBAShortNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.WebsiteUrlInputField().clear().type(data1.editMarketingIdValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MarketingIdInputField().clear().type(data1.editMarketingIdValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MainPhoneInputField().clear())
    cy.waitUntil(() => webLocationInfo.MainEmailInputField().clear().type(data1.editMainEmailValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.CountryInputField().trigger('click', {force:true})).select(data1.editCountryValue[0])
    cy.waitUntil(() => webLocationInfo.Address1InputField().clear().type(data1.editAddress1Value, {force: true}))
    cy.waitUntil(() => webLocationInfo.Address2InputField().clear().type(data1.editAddress2Value, {force: true}))
    cy.waitUntil(() => webLocationInfo.CityInputField().clear().type(data1.editCityValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.StateInputField().trigger('click', {force:true})).select(data1.editStateValue[2])
    cy.waitUntil(() => webLocationInfo.PostalCodeInputField().clear().type(data1.editPostalCodeValue, {force: true}))
});

And('Verify if error message is displayed for Main Phone field', () => {
    webLocationInfo.SaveButton().click()
    webLocationInfo.MainPhoneInputField().then(($input) => {
        expect($input[0].validationMessage).to.eq('Please fill out this field.')
    })
});

// Scenario 5
And('Enter the invalid data for Email field', () => {
    cy.waitUntil(() => webLocationInfo.FirstNameInputField().clear().type(data1.editFirstNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.LastNameInputField().clear().type(data1.editLastNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.LocationNameInputField().clear().type(data1.editLocationNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.DBAShortNameInputField().clear().type(data1.editDBAShortNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.WebsiteUrlInputField().clear().type(data1.editMarketingIdValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MarketingIdInputField().clear().type(data1.editMarketingIdValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MainPhoneInputField().clear().type(data1.editMainPhoneValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MainEmailInputField().clear().type(data1.editInvalidEmailValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.CountryInputField().trigger('click', {force:true})).select(data1.editCountryValue[0])
    cy.waitUntil(() => webLocationInfo.Address1InputField().clear().type(data1.editAddress1Value, {force: true}))
    cy.waitUntil(() => webLocationInfo.Address2InputField().clear().type(data1.editAddress2Value, {force: true}))
    cy.waitUntil(() => webLocationInfo.CityInputField().clear().type(data1.editCityValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.StateInputField().trigger('click', {force:true})).select(data1.editStateValue[2])
    cy.waitUntil(() => webLocationInfo.PostalCodeInputField().clear().type(data1.editPostalCodeValue, {force: true}))
});

And('Verify if error message is displayed for Email field', () => {
    webLocationInfo.SaveButton().click()
    webLocationInfo.MainEmailInputField().then(($input) => {
        expect($input[0].validationMessage).to.eq('Please match the requested format.')
    })
});

// Scenario 6
And('Do not select the Country field', () => {
    cy.waitUntil(() => webLocationInfo.FirstNameInputField().clear().type(data1.editFirstNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.LastNameInputField().clear().type(data1.editLastNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.LocationNameInputField().clear().type(data1.editLocationNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.DBAShortNameInputField().clear().type(data1.editDBAShortNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.WebsiteUrlInputField().clear().type(data1.editMarketingIdValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MarketingIdInputField().clear().type(data1.editMarketingIdValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MainPhoneInputField().clear().type(data1.editMainPhoneValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MainEmailInputField().clear().type(data1.editMainEmailValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.StateInputField().trigger('click', {force:true})).select(data1.editStateValue[2])
    cy.waitUntil(() => webLocationInfo.CountryInputField().trigger('click', {force:true})).select('')
    cy.waitUntil(() => webLocationInfo.Address1InputField().clear().type(data1.editAddress1Value, {force: true}))
    cy.waitUntil(() => webLocationInfo.Address2InputField().clear().type(data1.editAddress2Value, {force: true}))
    cy.waitUntil(() => webLocationInfo.CityInputField().clear().type(data1.editCityValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.PostalCodeInputField().clear().type(data1.editPostalCodeValue, {force: true}))
});

And('Verify if error message is displayed for Country field', () => {
    webLocationInfo.SaveButton().click()
    webLocationInfo.CountryInputField().then(($input) => {
        expect($input[0].validationMessage).to.eq('Please select an item in the list.')
    })
});

//Scenario 7
And('Do not select the State field', () => {
    cy.waitUntil(() => webLocationInfo.FirstNameInputField().clear().type(data1.editFirstNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.LastNameInputField().clear().type(data1.editLastNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.LocationNameInputField().clear().type(data1.editLocationNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.DBAShortNameInputField().clear().type(data1.editDBAShortNameValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.WebsiteUrlInputField().clear().type(data1.editMarketingIdValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MarketingIdInputField().clear().type(data1.editMarketingIdValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MainPhoneInputField().clear().type(data1.editMainPhoneValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.MainEmailInputField().clear().type(data1.editMainEmailValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.CountryInputField().trigger('click', {force:true})).select(data1.editCountryValue[0])
    cy.waitUntil(() => webLocationInfo.Address1InputField().clear().type(data1.editAddress1Value, {force: true}))
    cy.waitUntil(() => webLocationInfo.Address2InputField().clear().type(data1.editAddress2Value, {force: true}))
    cy.waitUntil(() => webLocationInfo.CityInputField().clear().type(data1.editCityValue, {force: true}))
    cy.waitUntil(() => webLocationInfo.StateInputField().trigger('click', {force:true})).select('')
    cy.waitUntil(() => webLocationInfo.PostalCodeInputField().clear().type(data1.editPostalCodeValue, {force: true}))
});

And('Verify if error message is displayed for State field', () => {
    webLocationInfo.SaveButton().click()
    webLocationInfo.StateInputField().then(($input) => {
        expect($input[0].validationMessage).to.eq('Please select an item in the list.')
    })
});
