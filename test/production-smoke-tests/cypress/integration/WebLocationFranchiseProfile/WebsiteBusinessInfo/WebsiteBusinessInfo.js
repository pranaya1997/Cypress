import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import '../../../support/commands'

import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import WebLocationInfo from '../../../support/page-objects/webLocationInfo'
import LicensePage from '../../../support/page-objects/licensesPage';
import CustomPropertiesPage from '../../../support/page-objects/customPropertiesPage';
import SocialMediaPage from '../../../support/page-objects/socialMediaPage';
import RegionsPage from '../../../support/page-objects/regionsPage';

const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const verifyTabs = new VerifyTabs();
const webLocationInfo = new WebLocationInfo();
const licensePage = new LicensePage();
const customPropertiespage = new CustomPropertiesPage();
const socialMediaPage = new SocialMediaPage();
const regionsPage = new RegionsPage();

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
    cy.fixture('websiteBusinessInfoData').then(function (jsonData) {
        data = jsonData
    })
});

Given('User can see Web Location Info tab under Website Business Info tab', () => {
    cy.waitUntil(() => webLocationInfo.weblocationInfoText().should('have.text', data.tabName[0]))
})

When('User update owners First name, Mail Email, and Website URL and clicks on Save button', () => {
    cy.waitUntil(() => webLocationInfo.FirstNameInputField().clear().type(data.OwnersFirstName))
    cy.waitUntil(() => webLocationInfo.LastNameInputField().clear().type(data.OwnersLastName))
    cy.waitUntil(() => webLocationInfo.WebsiteUrlInputField().clear().type(data.WebsiteURL))
    cy.waitUntil(() => webLocationInfo.MainEmailInputField().clear().type(data.MainEmail))
    cy.waitUntil(() => webLocationInfo.SaveButton().click())
})

Then('Verify a successful toaster message should display', () => {
    cy.waitUntil(() => webLocationInfo.toasterMessage().should('have.text', data.NotificationTitle))
})

Given('User can see Licenses tab under Website Business Info tab', () => {
    cy.waitUntil(() => licensePage.licensesTab().should('have.text', data.tabName[1])).click()
})

When('User add a new License Number', () => {
    cy.waitUntil(() => licensePage.licenseTextbox().last().clear().type(data.StateLicenseNumber))
    cy.waitUntil(() => licensePage.addNewLicenseBtn().last().click())
})

Then('Verify a successful toaster message should display', () => {
    cy.waitUntil(() => licensePage.toasterMessage().should('have.text', data.NotificationTitle))
    cy.wait(2000)
})

When('User removes the License Number', () => {
    cy.waitUntil(() => licensePage.removeLicense().each(($el) => {
        cy.wrap($el).click()
    }))
})

Given('User can see Custom Properties tab under Website Business Info tab', () => {
    cy.waitUntil(() => customPropertiespage.customPropertiesText().should('have.text', data.tabName[2])).click()
})

When('User add custom properties', () => {
    cy.waitUntil(() => customPropertiespage.allOptionsTextbox().each(($el, index) => {
        cy.wrap($el).click().wait(1000).clear().type(data.CustomProperty)
        customPropertiespage.addBtn().eq(index).click()
    }))
})

When('User delete custom properties', () => {
    cy.waitUntil(() =>
        customPropertiespage.deleteBtn().each(($el, index) => {
            if (index > 0) {
                cy.wrap($el).click()
            }
        })
    )
})

Given('User can see Social Media tab under Website Business Info tab', () => {
    cy.waitUntil(() => socialMediaPage.socialMediaTab().should('have.text', data.tabName[6])).click()
})

Then('User add GBM URL and hit update button', () => {
    cy.waitUntil(() => socialMediaPage.GBMURLTextbox().clear().type(data.GBMURL))
    cy.waitUntil(() => socialMediaPage.GBMURLUpdateBtn().click())
    cy.wait(3000)
})

And('User removes GBM URL', () => {
    cy.waitUntil(() => socialMediaPage.GBMURLTextbox().clear())
})

Then('User select Social Media type and clicks on add button without any URL', () => {
    var random = Math.floor(Math.random() * 10)
    cy.waitUntil(() => socialMediaPage.selectSocialMediaTypeDropdown().select(data.SocialMediaType[random]))
    cy.waitUntil(() => socialMediaPage.URLAddBtn().click())
    cy.wait(3000)
})

And('Verify user will see a warning message', () => {
    // cy.on('window:alert',(str) =>{
    //     let actual =str.text()
    //     expect(actual).to.equal('Please fill out this field')
    // }) 

    cy.on('uncaught:exception', (err, runnable) => {
        expect(err.message).to.include('Please fill out this field');
        return false;
    })
})

Then('User select Social Media type, add Social Media URL and clicks on add button', () => {
    var random = Math.floor(Math.random() * 10)
    cy.waitUntil(() => socialMediaPage.selectSocialMediaTypeDropdown().select(data.SocialMediaType[random]))
    cy.waitUntil(() => socialMediaPage.enterURL().clear().type(data.SocialMediaURL))
    cy.waitUntil(() => socialMediaPage.URLAddBtn().click())
})

And('User removes Social Media type with URL', () => {
    cy.waitUntil(() => socialMediaPage.socialMediaDeleteBtn().each(($el) => {
        cy.wrap($el).click()
    }))
})

Then('User add Postal Code', () => {
    cy.waitUntil(() => socialMediaPage.postalCodeTextbox().clear().type(data.PostalCode))
    cy.waitUntil(() => socialMediaPage.postalCodeAddBtn().click())
})

And('User removes Postal Code', () => {
    cy.waitUntil(() => socialMediaPage.postalCodeDeleteBtn().each(($el) => {
        cy.wrap($el).click()
    }))
})

Given('User can see Regions tab under Website Business Info tab', () => {
    cy.waitUntil(() => regionsPage.regionsText().should('have.text', data.tabName[7])).click()
})

Then('User select a Region and clicks on Add button', () => {
    var random = Math.floor(Math.random() * 4)
    cy.waitUntil(() => regionsPage.selectRegionDropdown().select(data.Region[random]))
    cy.waitUntil(() => regionsPage.regionAddBtn().click())
})

And('User removes the Region', () => {
    cy.waitUntil(() => regionsPage.regionDeleteBtn().each(($el) => {
        cy.wrap($el).click()
    }))
})