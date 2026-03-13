import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import SideBar from '../../../support/page-objects/sideBar';
import dayjs from 'dayjs';

import HomePage from '../../../support/page-objects/homePage';
import ZorWareBillingServicesManagamentPage from '../../../support/page-objects/zorWareBillingServicesManagementPage';
import ZorWareGenerateBillingInvoicesPage from '../../../support/page-objects/zorWareGenerateBillingInvoicesPage';
import ContractManagementPage from '../../../support/page-objects/contractManagementPage';

const sideBar = new SideBar();
const zorWareBillingServicesManagamentPage = new ZorWareBillingServicesManagamentPage();
const zorWareGenerateBillingInvoicesPage = new ZorWareGenerateBillingInvoicesPage();
const homePage = new HomePage();
const contractManagementPage = new ContractManagementPage()

let data = {};

// Login to each scenario
beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
   cy.fixture('zorWareGenerateBillingInvoices').then(function (jsonData) {
       data = jsonData
   })
//});

// Logging into the application and navigating to the Zorware Billing Service Management page
Given('the user is on the Zorware Billing Invoices page', () => {

  sideBar.getMenuButton().click();
  zorWareBillingServicesManagamentPage.getZorWare().click({ force: true });
  zorWareGenerateBillingInvoicesPage.getGenerateBillingInvoice().click({ force: true });
  cy.wait(2000);

  
});

    

When('the user enters valid details and clicks on the "Generate Billing Batch" button', () => {

    cy.get(':nth-child(1) > .ng-isolate-scope > .k-widget > .k-multiselect-wrap > .k-input').click();

cy.get('.k-list-container').should('be.visible').find('li[role="option"]').eq(1).click();

zorWareGenerateBillingInvoicesPage.getYear().click();
zorWareGenerateBillingInvoicesPage.getYearDropDownValues() // Select the list container element
  .should('be.visible')  // Ensure the list container is visible
  .find('li[role="option"]')  // Find all the list items within the container
  .contains('2022')  // Locate the list item with the text '2022'
  .click(); 

zorWareGenerateBillingInvoicesPage.clickSelectMonth().click();

  zorWareGenerateBillingInvoicesPage.getYearDropDownValues() // Select the list container element
  .should('be.visible')  // Ensure the list container is visible
  .find('li[role="option"]')  // Find all the list items within the container
  .contains('January')  // Locate the list item with the desired month
  .click();

  zorWareGenerateBillingInvoicesPage.clickGenerateBillingBatch().click();

  cy.contains('.k-pager-info.k-label', '1 - 10').should('be.visible');
  zorWareGenerateBillingInvoicesPage.clickComplete().click();
  cy.contains('Processing Billing Invoices for selected Concepts. You will be notified via email as individual concepts complete processing.').should('be.visible');
 

  });
  
  Then('the billing batch should be successfully generated', () => {
    zorWareGenerateBillingInvoicesPage.verifymessage().should('be.visible');
  });
  

  When('the user enters valid details and clicks on the "Generate Email" button',()=>{


    var concept = data.concept
    var franchisor = data.franchisor
    var franchise = data.franchise

    cy.waitUntil(() =>
    cy.get('concept-selector>span>span>span:nth-child(2)>span').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
    cy.get(':nth-child(1) > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input').click()  
    ))
    
    // zorWareGenerateBillingInvoicesPage.selectConcept(concept).should('be.visible')
    // zorWareGenerateBillingInvoicesPage.selectConcept(concept).click({force:true})
    cy.contains('li.k-item.ng-scope', concept).click({force:true});
    
    

    cy.log("Concept Selected Successfully...!")

    cy.waitUntil(() =>
    cy.get('franchisor-selector>span>span>span:nth-child(2)>span').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
    cy.get('.resendEmailsContainer > :nth-child(2) > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-input').click()  
    ))
    zorWareGenerateBillingInvoicesPage.selectFranchisor(franchisor).click({force:true})
    cy.log("Franchisor Selected Successfully...!")

    cy.waitUntil(() =>
    cy.get(':nth-child(3) > .resendEmailsFieldLabel').should('be.visible').then(() => 
    cy.get('franchise-multi-selector.ng-isolate-scope > :nth-child(2) > .k-multiselect-wrap > .k-input').click()
    ))

    franchise.forEach((value) => {
      cy.get('franchise-multi-selector.ng-isolate-scope > :nth-child(2) > .k-multiselect-wrap > .k-input').clear()
    cy.get('franchise-multi-selector.ng-isolate-scope > :nth-child(2) > .k-multiselect-wrap > .k-input').type(value).type('{Enter}');
    
    cy.wait(4000)
    })
    cy.wait(3000)

    });
    
    cy.log("Franchise Selected Successfully...!")      
    cy.wait(2000)
    });
    Then('the email copyof invoices should be successfully generated', () => {
    

    var currentDate = dayjs().format('MM/DD/YYYY')
    var dateArray = currentDate.split("/")
    var expYear = Number(dateArray[2]) + 1
zorWareGenerateBillingInvoicesPage.getBillingDateFrom().type(currentDate)
    zorWareGenerateBillingInvoicesPage.getBillingDateTo().type(dateArray[0]+"/"+dateArray[1]+"/"+expYear)
    zorWareGenerateBillingInvoicesPage.clickGenerateEmail().click(); 

    cy.waitUntil(()=>zorWareGenerateBillingInvoicesPage.getSuccessMsg().should('exist').should('be.visible'))
  });

