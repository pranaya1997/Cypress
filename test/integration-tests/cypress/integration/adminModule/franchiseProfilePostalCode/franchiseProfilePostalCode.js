// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import VerifySubTabs from '../../../support/page-objects/verifySubTabs';
import FranchiseProfilePostalCodePage from '../../../support/page-objects/franchiseProfilePostalCodePage';

const sideBar = new SideBar();
const verifyTabs = new VerifyTabs();
const verifySubTabs = new VerifySubTabs();
const franchiseProfilePostalCodePage = new FranchiseProfilePostalCodePage();
//const webLocationInfo = new WebLocationInfo();

let data1 = {};

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
    cy.fixture('franchiseProfilePostalCodeData').then(function (jsonData) {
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
    franchiseProfilePostalCodePage.licenceNumberFilter().click().wait(2000)
    franchiseProfilePostalCodePage.applyFilter().type(data1.EmployeeBioAccountCodes[0])
    franchiseProfilePostalCodePage.apply().click();
    cy.wait(3000)
    franchiseProfilePostalCodePage.editProfile().click({ force: true })
});

And('Select any one of the franchise weblocation', () => {
    verifyTabs.selectFranchiseWeblocation().click({ force: true })
    cy.waitUntil(() => verifyTabs.selectOption().click({ force: true })
    .then(option => {
            option[0].click({ force: true });        
        }) 
    )
});

//scenario 1 == CANADA valid Postal code


Then('Click on WebsiteBusinessInfo tab', () => {
    cy.waitUntil(() => verifyTabs.selectWebsiteBusinessInfo().should('be.visible').click());
});

And('Click on WebLocationInfo tab', () => {
    cy.waitUntil(() => verifySubTabs.selectWebLocationInfo().should('be.visible').click());
});

And('Enter the new data for canada', () => {
    cy.waitUntil(() => franchiseProfilePostalCodePage.FirstNameInputField().clear().type(data1.editFirstNameValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.LastNameInputField().clear().type(data1.editLastNameValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.LocationNameInputField().clear().type(data1.editLocationNameValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.DBAShortNameInputField().clear().type(data1.editDBAShortNameValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.WebsiteUrlInputField().clear().type(data1.editWebsiteUrlValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.MarketingIdInputField().clear().type(data1.editMarketingIdValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.MainPhoneInputField().clear().type(data1.editMainPhoneValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.MainEmailInputField().clear().type(data1.editMainEmailValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.CountryInputField().trigger('click', {force:true})).select(data1.editCountryValue[0])
    cy.waitUntil(() => franchiseProfilePostalCodePage.Address1InputField().clear().type(data1.editAddress1Value, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.Address2InputField().clear().type(data1.editAddress2Value, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.CityInputField().clear().type(data1.editCityValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.StateInputField().trigger('click', {force:true})).select(data1.editStateValue[2])
    cy.waitUntil(() => franchiseProfilePostalCodePage.PostalCodeInputField().clear().type(data1.editCanadaValildPostalCodeValue, {force: true})) 
   
});

Then('I see the success message', () => {
    franchiseProfilePostalCodePage.SaveButton().contains('Save').click()
        
        cy.on('window:alert', (str) => {

        let actual = str.text()
        expect(actual).to.equal(data1.SucessfullMsg) 
         
   })  

        

 
});

//scenario 2 == CANADA Invalid Postal code





And('Enter the new data for Invalid canada', () => {
    cy.waitUntil(() => franchiseProfilePostalCodePage.FirstNameInputField().clear().type(data1.editFirstNameValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.LastNameInputField().clear().type(data1.editLastNameValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.LocationNameInputField().clear().type(data1.editLocationNameValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.DBAShortNameInputField().clear().type(data1.editDBAShortNameValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.WebsiteUrlInputField().clear().type(data1.editWebsiteUrlValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.MarketingIdInputField().clear().type(data1.editMarketingIdValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.MainPhoneInputField().clear().type(data1.editMainPhoneValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.MainEmailInputField().clear().type(data1.editMainEmailValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.CountryInputField().trigger('click', {force:true})).select(data1.editCountryValue[0])
    cy.waitUntil(() => franchiseProfilePostalCodePage.Address1InputField().clear().type(data1.editAddress1Value, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.Address2InputField().clear().type(data1.editAddress2Value, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.CityInputField().clear().type(data1.editCityValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.StateInputField().trigger('click', {force:true})).select(data1.editStateValue[3])
    cy.waitUntil(() => franchiseProfilePostalCodePage.PostalCodeInputField().clear().type(data1.editCanadaInValildPostalCodeValue, {force: true}))
    
});

Then('I see the Validation error message', () => {
   
    franchiseProfilePostalCodePage.SaveButton().contains('Save').click()

    cy.on('window:alert', (str) => {

        let actual =str.text()
        expect(actual).to.equal(data1.ErrorMsg)  
        
    })  
});




//scenario 3 == united state valid Postal code



And('Enter the new data for UnitedState', () => {
    cy.waitUntil(() => franchiseProfilePostalCodePage.FirstNameInputField().clear().type(data1.editFirstNameValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.LastNameInputField().clear().type(data1.editLastNameValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.LocationNameInputField().clear().type(data1.editLocationNameValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.DBAShortNameInputField().clear().type(data1.editDBAShortNameValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.WebsiteUrlInputField().clear().type(data1.editWebsiteUrlValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.MarketingIdInputField().clear().type(data1.editMarketingIdValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.MainPhoneInputField().clear().type(data1.editMainPhoneValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.MainEmailInputField().clear().type(data1.editMainEmailValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.CountryInputField().trigger('click', {force:true})).select(data1.editCountryValue[1])
    cy.waitUntil(() => franchiseProfilePostalCodePage.Address1InputField().clear().type(data1.editAddress1Value, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.Address2InputField().clear().type(data1.editAddress2Value, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.CityInputField().clear().type(data1.editCityValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.StateInputField().trigger('click', {force:true})).select(data1.editUSStateValue[2])
    cy.waitUntil(() => franchiseProfilePostalCodePage.PostalCodeInputField().clear().type(data1.editPostalCodeValue, {force: true}))   
    
});

Then('I see the success message', () => {
   
    franchiseProfilePostalCodePage.SaveButton().contains('Save').click()
    
    cy.on('window:alert',(str) =>{

        let actual =str.text()
        
        expect(actual).to.equal(data1.SucessfullMsg)
         
    })  
    
});


//scenario 4 == united state INVALID Postal code


And('Enter the new data for Invalid UnitedState', () => {
    cy.waitUntil(() => franchiseProfilePostalCodePage.FirstNameInputField().clear().type(data1.editFirstNameValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.LastNameInputField().clear().type(data1.editLastNameValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.LocationNameInputField().clear().type(data1.editLocationNameValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.DBAShortNameInputField().clear().type(data1.editDBAShortNameValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.WebsiteUrlInputField().clear().type(data1.editWebsiteUrlValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.MarketingIdInputField().clear().type(data1.editMarketingIdValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.MainPhoneInputField().clear().type(data1.editMainPhoneValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.MainEmailInputField().clear().type(data1.editMainEmailValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.CountryInputField().trigger('click', {force:true})).select(data1.editCountryValue[1])
    cy.waitUntil(() => franchiseProfilePostalCodePage.Address1InputField().clear().type(data1.editAddress1Value, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.Address2InputField().clear().type(data1.editAddress2Value, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.CityInputField().clear().type(data1.editCityValue, {force: true}))
    cy.waitUntil(() => franchiseProfilePostalCodePage.StateInputField().trigger('click', {force:true})).select(data1.editUSStateValue[2])
    cy.waitUntil(() => franchiseProfilePostalCodePage.PostalCodeInputField().clear().type(data1.editInValidPostalCodeValue, {force: true}))
    

});

Then('I see the Validation error message', () => {
    
    franchiseProfilePostalCodePage.SaveButton().contains('Save').click()
       cy.on('window:alert', (str) => {

        let actual =str.text()

        expect(actual).to.equal(data1.ErrorMsg)  
        
    })  
    
});