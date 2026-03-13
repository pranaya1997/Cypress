import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import SideBar from '../../../support/page-objects/sideBar';
import RmsDashBoardPage from '../../../support/page-objects/rmsDashBoardPage';
import HomePage from '../../../support/page-objects/homePage';
import ZorWareBillingServiceManagementPage from '../../../support/page-objects/zorWareBillingServicesManagementPage'
const sideBar = new SideBar();
const rmsDashBoardPage = new RmsDashBoardPage();
const homePage = new HomePage();
const zorWareBillingServicesManagamentPage = new ZorWareBillingServiceManagementPage();
let data = {};

// Login to each scenario
beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
   cy.fixture('zorWareBillingServiceManagement').then(function (jsonData) {
        data = jsonData
   })
});

// Logging into the application and navigating to the Zorware Billing Service Management page
Given('the user is on the Zorware Billing Service page', () => {

  sideBar.getMenuButton().click();
  zorWareBillingServicesManagamentPage.getZorWare().click({ force: true });
  cy.wait(1000)
  zorWareBillingServicesManagamentPage.getBillingServiceManagement().click({ force: true });
  cy.wait(2000);
  zorWareBillingServicesManagamentPage.getHeaderTitle().should('be.visible');
  cy.wait(2000);
  
});

  
  When('the user enters valid details and clicks on the "Add" button', () => {
    zorWareBillingServicesManagamentPage.getAddBillingService().click({ force: true });
  cy.wait(2000);
  zorWareBillingServicesManagamentPage.getAddBillingSerivcePopup().should('be.visible');
    zorWareBillingServicesManagamentPage.clickSelectGreatPlainsCode().click();
    //zorWareBillingServicesManagamentPage.getSearchBox().type(data.GreatPlains);
    cy.wait(2000);
    //cy.get('#daedb6d9-bfd4-4993-94d3-52a3c10365b8').click();
    zorWareBillingServicesManagamentPage.getSearchedValue().click({ force: true });
    cy.wait(2000);
    
    cy.get('.addBillingServiceInput').click({ force: true }).type(data.ServiceCode);
    zorWareBillingServicesManagamentPage.clickServicePrice().type(data.Price);
    zorWareBillingServicesManagamentPage.clickServiceDescription().click({force:true}).type(data.Description);
    zorWareBillingServicesManagamentPage.clickInternalDescription().click({force:true}).type(data.Description);
    zorWareBillingServicesManagamentPage.clickSubmitBtn().click();
  });
  
  Then('a new Zorware Billing Service should be successfully added', () => {

    cy.contains("Billing service added successfully!").should("be.visible");
  });
 
  
  
  When('the user clicks on the "Add" button without adding any data', () => {
    zorWareBillingServicesManagamentPage.getAddBillingService().click({ force: true });
  cy.wait(2000);
  zorWareBillingServicesManagamentPage.getAddBillingSerivcePopup().should('be.visible');
    cy.wait(2000);
    zorWareBillingServicesManagamentPage.clickSubmitBtn().click({force:true});
    
  });
  
  Then('an error message should be shown to the user', () => {
    
    cy.get(".k-notification-content").should("be.visible");
   
    zorWareBillingServicesManagamentPage.clickCancelBtn().click({force:true});

  });


  When('the user clicks on the checkbox for a specific record and clicks on the "Deactivate Billing Service" button', () => {
    // Added implementation to select the checkbox for a specific record

    zorWareBillingServicesManagamentPage.getCheckBox().then($checkbox => {
      if ($checkbox.is(':checked')) {
    zorWareBillingServicesManagamentPage.getCheckBox().click();
    zorWareBillingServicesManagamentPage.getDeactivateBillingService().click();
      }
      else {
        // Checkbox is not checked, skip the steps and move to the next scenario
        cy.log('Checkbox is not checked. Skipping the steps.');
        // Move to the next scenario or perform any other action
        // ...
        
      }
    })
  });
  
  Then('the checkbox for the record should be unchecked', () => {
    // Added implementation to assert that the checkbox for the record is unchecked
    zorWareBillingServicesManagamentPage.getCheckBox().should('not.be.checked');
  });


  When('the user clicks on the checkbox for a specific record and clicks on the "Activate Billing Service" button', () => {
   
    // Added implementation to select the checkbox for a specific record

    zorWareBillingServicesManagamentPage.getCheckBox().then($checkbox => {
      if (!$checkbox.is(':checked')) {
    zorWareBillingServicesManagamentPage.getCheckBox().click();
    zorWareBillingServicesManagamentPage.getActivateBillingService().click();
      }
      else {
        // Checkbox is not checked, skip the steps and move to the next scenario
        cy.log('Checkbox is checked. Skipping the steps.');
        // Move to the next scenario or perform any other action
        // ...
        
      }
    })
  });
  
  Then('the checkbox for the record should be checked', () => {
    // code to verify that the checkbox for the record is checked
    zorWareBillingServicesManagamentPage.getCheckBox().should('be.checked');
  });

  And('user click on services columns and verify columns sorted in asc order',()=> {
    zorWareBillingServicesManagamentPage.serviceCodeColumnSort().click();
    cy.wait(1000)
    zorWareBillingServicesManagamentPage.ascSortIcon().should('be.visible')
    zorWareBillingServicesManagamentPage.serviceCodeFiltetredValue().should('be.visible')
    zorWareBillingServicesManagamentPage.servicePriceColumnSort().click()
    cy.wait(1000)
    zorWareBillingServicesManagamentPage.ascSortIcon().should('be.visible')
    zorWareBillingServicesManagamentPage.servicePriceFiltetredValue().should('be.visible')
    zorWareBillingServicesManagamentPage.serviceDescriptionColumnSort().click()
    cy.wait(1000)
    zorWareBillingServicesManagamentPage.ascSortIcon().should('be.visible')
    zorWareBillingServicesManagamentPage.serviceDescriptionfiltetredValue().should('be.visible')
    zorWareBillingServicesManagamentPage.internalDescriptionColumnSort().click()
    cy.wait(1000)
    zorWareBillingServicesManagamentPage.ascSortIcon().should('be.visible')
    zorWareBillingServicesManagamentPage.greatPlainsCodeColumnSort().click()
    cy.wait(1000)
    zorWareBillingServicesManagamentPage.ascSortIcon().should('be.visible')
    zorWareBillingServicesManagamentPage.activeSubscriptionColumnSort().click()
    cy.wait(1000)
    zorWareBillingServicesManagamentPage.ascSortIcon().should('be.visible')
    zorWareBillingServicesManagamentPage.activeSubscripitonFilteredValue().should('be.visible')
    zorWareBillingServicesManagamentPage.activeSubscriptionColumnSort().click()
    cy.wait(500)
    zorWareBillingServicesManagamentPage.activeSubscriptionColumnSort().click()
    cy.wait(500)
  })

  And('user filter columns',()=> {
    zorWareBillingServicesManagamentPage.filterIcon().eq(1).click()
    zorWareBillingServicesManagamentPage.filterTextBox().first().click({force: true}).type('LateFee')
    zorWareBillingServicesManagamentPage.filterButton().click()
    zorWareBillingServicesManagamentPage.serviceCodeFilterTextBoxvValue().first().should('have.text','LateFee')
    zorWareBillingServicesManagamentPage.clickClearFilter().click()
    cy.wait(1000)

    zorWareBillingServicesManagamentPage.filterIcon().eq(2).click()
    cy.wait(1000)
    zorWareBillingServicesManagamentPage.servicePriceFilteredTextBox().last().type('75')
    zorWareBillingServicesManagamentPage.filterButton().last().click()
    zorWareBillingServicesManagamentPage.servicePriceFilterTextBoxValue().should('have.text','$75.00')
    zorWareBillingServicesManagamentPage.clickClearFilter().click()
    cy.wait(1000)

    zorWareBillingServicesManagamentPage.filterIcon().eq(3).click()
    cy.wait(3000)
    zorWareBillingServicesManagamentPage.filterTextBox().last().click().type('Adding testing late fee service')
    cy.wait(1000)
    zorWareBillingServicesManagamentPage.filterButton().last().click()
    cy.wait(1000)
    zorWareBillingServicesManagamentPage.serviceDescTextBoxValue().should('have.text','Adding testing late fee service')
    zorWareBillingServicesManagamentPage.clickClearFilter().click()
    cy.wait(1000)

    zorWareBillingServicesManagamentPage.filterIcon().eq(4).click()
    cy.wait(2000)
    zorWareBillingServicesManagamentPage.filterTextBox().last().click().type('Adding testing late fee service - internal')
    cy.wait(1000)
    zorWareBillingServicesManagamentPage.filterButton().last().click()
    cy.wait(1000)
    zorWareBillingServicesManagamentPage.internalDescTextBoxValue().should('have.text','Adding testing late fee service - internal')
    zorWareBillingServicesManagamentPage.clickClearFilter().click()
    cy.wait(1000)

    zorWareBillingServicesManagamentPage.filterIcon().eq(6).click()
    cy.wait(2000)
    zorWareBillingServicesManagamentPage.filterTextBox().last().click().type('TECH')
    cy.wait(1000)
    zorWareBillingServicesManagamentPage.filterButton().last().click()
    cy.wait(1000)
    zorWareBillingServicesManagamentPage.greatPlainsCodeTextBoxValue().first().should('have.text','TECH')
    zorWareBillingServicesManagamentPage.clickClearFilter().click()
    cy.wait(1000)

    zorWareBillingServicesManagamentPage.filterIcon().eq(7).click()
    cy.wait(2000)
    zorWareBillingServicesManagamentPage.servicePriceFilteredTextBox().last().type('1')
    cy.wait(1000)
    zorWareBillingServicesManagamentPage.filterButton().last().click({force: true})
    zorWareBillingServicesManagamentPage.activeSubscriptionTextBoxValue().first().should('have.text','1')
  })
  
  