/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import HomePage from '../../../support/page-objects/homePage';
import SideBar from '../../../support/page-objects/sideBar';
import PostalCodeSearchPage from '../../../support/page-objects/postalCodeSearchPage';

const homePage = new HomePage();
const sideBar = new SideBar();
const postalCodeSearchPage = new PostalCodeSearchPage();

let data = {};

var conceptList = []

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
    cy.fixture('postalCodeSearchData').then(function (jsonData) {
        data = jsonData
    })
});

Given('Visible Menu Items', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
});

When('I click on Postal Code Search Option', () => {
    cy.waitUntil(() => sideBar.getPostalCodeMenu().click({ force: true }))
});

Then('Header of the Page should be Valid', () => {
    cy.waitUntil(() => postalCodeSearchPage.getHeader().should('be.visible').should('have.text', data.pageTitle))
});

//-------------------------------------------------------------------------

Then('I should see the Title of the Page', () => {
    cy.waitUntil(() => cy.title().should('eq', data.pageTitle))
});

//-------------------------------------------------------------------------

Given('Concept Menu Option', () => {
    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.geConceptMenu().click({ force: true }))
})

When('Concepts List is fetched', () => {
    cy.wait(2000)

    cy.get('.content').find('a.ng-binding').each(($el, index, $list) => //used to iterate through the list with .content as the container and a.ng-binding as elements
    {
        var tempText = $el.text() //original element text is stored
        var trimmedText = tempText.trim() //the text is trimmed because of additional values or spaces
        conceptList[index] = trimmedText //the trimmed text is stored in the array
    })
});

Then('DropDown Items should match Concepts List', () => {
    var conceptsLength

    conceptsLength = conceptList.length

    cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getPostalCodeMenu().click({ force: true }))
    cy.waitUntil(() => postalCodeSearchPage.getDropdown().click())

    var count = 0
    var result

    cy.get('.k-list-scroller').find('[data-offset-index]').each(($item, index, $list) => //used to iterate through the dropdown elements
    {
        var item = $item.text()
        result = conceptList.includes(item) //used to check whether the conceptlist array contains the element

        if (result == true) {
            count++ //if the dropdown element is present in the array.. the count is incremented
        }
        else {
            cy.log("**Error in List>>>" + item + "Not present**")
        }
    }).then(function () //after the full iteration process
    {
        cy.log("**count>>>" + count + '**')
        if ((result == true) && (conceptsLength == count)) //check if the element was present and the number of elements were the same
        {
            cy.log("**The Dropdown List is Valid...!**")
        }
    })
});

//-----------------------------------------------------------------

And('Select a Concept', () => {
    cy.waitUntil(() => cy.get('.k-select > .k-icon').should('have.attr', 'class', 'k-icon k-i-arrow-60-down').should('be.visible')).then(function () {
        cy.waitUntil(() => postalCodeSearchPage.getDropdown().click().wait(1000))
        cy.wait(1000)
        cy.waitUntil(() => cy.selectOption(data.concept).click({ force: true }))
        cy.wait(2000)
    })
})

And('Enter Address', () => {
    cy.waitUntil(() => postalCodeSearchPage.getAddressTxtBox().should('be.visible').type(data.addressArray[0] + '{enter}'))
})

And('Enter Address with Pincode', () => {
    cy.waitUntil(() => postalCodeSearchPage.getAddressTxtBox().should('be.visible').type(data.addressArray[1] + '{enter}'))
})

And('Enter Pincode', () => {
    cy.waitUntil(() => postalCodeSearchPage.getAddressTxtBox().should('be.visible').type(data.addressArray[2] + '{enter}'))
})

And('Enter Pincode for conflict', () => {
    cy.waitUntil(() => postalCodeSearchPage.getAddressTxtBox().should('be.visible').type(data.addressArray[3] + '{enter}'))
})

Then('All the elements of the page should be visible', () => {
    cy.waitUntil(() => postalCodeSearchPage.getRoundRobinChckBox().should('be.visible'))
    cy.waitUntil(() => postalCodeSearchPage.getRequireAddressChckBox().should('be.visible'))
    cy.waitUntil(() => postalCodeSearchPage.getSearchButton().should('be.visible'))

    cy.waitUntil(() => postalCodeSearchPage.getTableID().should('be.visible'))
    cy.waitUntil(() => postalCodeSearchPage.getTableDBA().should('be.visible'))
    cy.waitUntil(() => postalCodeSearchPage.getTableFranchisee().should('be.visible'))
    cy.waitUntil(() => postalCodeSearchPage.getTableOpening().should('be.visible'))
    cy.waitUntil(() => postalCodeSearchPage.getTableStatus().should('be.visible'))
    cy.waitUntil(() => postalCodeSearchPage.getTableTerritory().should('be.visible'))
})

Then('The LookUp Table should contain License Number', () => {
    cy.get('.ng-scope > [data-field="licenseNumber"]').should('be.visible').then(function (element) {
        var licenseNo = element.text()
        expect(licenseNo.includes(data.conceptCode)).to.be.true //assertion to check whether the text is included
    })
})

Then('Conflict Alert should be displayed', () => {
    cy.on('window:alert', (str) => { //the behaviour of cypress doesnt allow much control over a alert box, but the text can be captured and asserted
        expect(str).to.equal(data.conflictAlertMsg) //validate alert
    })
})

//-------------------------------------------------------------------

after(() => {
    homePage.getUserID().click({ force: true })
    homePage.getLogoutButton().click({ force: true })
})