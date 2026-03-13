import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import FranchiseProfilePage from '../../../support/page-objects/franchiseProfilePage';
import VerifyTabs from '../../../support/page-objects/verifyTabs';
import ManufacturePage from '../../../support/page-objects/manufacturePage';

const sideBar = new SideBar();
const franchiseProfilePage = new FranchiseProfilePage();
const verifyTabs = new VerifyTabs();
const manufacturePage = new ManufacturePage();

// Load configuration from fixture
const config = require('../../../fixtures/manufactureData.json');

// Helper functions
const loginAs = async (role) => {
  const email = config.roles[role];
  if (!email) {
    throw new Error(`Unknown role: ${role}. Available roles: ${Object.keys(config.roles).join(', ')}`);
  }

  cy.visit(config.baseUrl);
  cy.get('input[type="text"]').type(email);
  cy.get('input[placeholder="Password"]').type(config.defaultPassword);
  cy.get('button[style="margin: 0;"]').click();
};

// Available roles:
// ConceptManager: conceptmanager.testuser@nbly.com
// FranchiseConsultant: franchiseconsultant.testuser@nbly.com
// Franchisee: franchiseroleuser@nbly.com
// Default password: Ck@QA*Test!3;

// Step definitions
Given('I am logged in as a {string}', (role) => {
  loginAs(role);
});

When('I navigate to the Manufacturers Tab', function() {
  cy.waitUntil(() => sideBar.getMenuButton().click())
    cy.waitUntil(() => sideBar.getAdministrationMenu().click())
    cy.waitUntil(() => sideBar.getFranchiseProfileMenu().click({ force: true }))

    // Select Franchise Profile by filtering License
    const locations = ["PDSTN133"]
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

    cy.waitUntil(() => verifyTabs.selectManufacture().should('be.visible')).click()
});

Then('I should see all manufacturer records for PDS', function() {
  cy.waitUntil(() => manufacturePage.selectCustomPropertyTypeDropdown()
                    .find('option')
                    .each(($option, index) => {
                     cy.log(`Option ${index + 1}: ${$option.text()}`);
                    }))
});

And('I select an existing manufacturer record from dropdown', function() {
  cy.waitUntil(() => 
    manufacturePage.selectCustomPropertyTypeDropdown().then($select => {
      const options = $select.find('option');
      if (options.length <= 1) throw new Error('No selectable options');
  
      const randomIndex = Math.floor(Math.random() * (options.length - 1)) + 1; // skip index 0
      const value = options[randomIndex].value;
  
      cy.wrap($select).select(value);
    })
  );  
});

And('I click on add button', function() {
  cy.waitUntil(() => manufacturePage.addBtn().click({ multiple: true }))
  cy.wait(3000)
});

Then('the added manufacturer record should be visible', function() {
  cy.waitUntil(() => manufacturePage.addedCustomerProperty().should('be.visible'))
});

When('I click the "Delete" icon for exiting manufacture record', function() {
  cy.waitUntil(() => manufacturePage.deleteCustomerProperty().click({ multiple: true }))
});

When('I confirm the deletion', function() {
  cy.on('window:confirm', (text) => {
    expect(text).to.equal('Are you sure you want to delete this product?');
    return true;
  });

  cy.wait(3000)
});

Then('the PDS manufacturer record should be removed from the list', function() {
  manufacturePage.addedCustomerProperty().should('not.exist')
});
