import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';
import SideBar from '../../../support/page-objects/sideBar';

import HomePage from '../../../support/page-objects/homePage';
import ZorWareBillingServicesManagamentPage from '../../../support/page-objects/zorWareBillingServicesManagementPage';
import ZorWareGenerateBillingInvoicesPage from '../../../support/page-objects/zorWareGenerateBillingInvoicesPage';
import ZorWareBillingPage from '../../../support/page-objects/zorWareBillingPage'
import FDDManagementPage from '../../../support/page-objects/fddManagementPage';
import { beforeEach } from 'mocha';

const sideBar = new SideBar();
const zorWareBillingServicesManagamentPage = new ZorWareBillingServicesManagamentPage();
const zorWareGenerateBillingInvoicesPage = new ZorWareGenerateBillingInvoicesPage();
const  zorWareBillingPage = new ZorWareBillingPage();
const homePage = new HomePage();
const fddManagementPage = new FDDManagementPage();

let data = {};
let months={};
let billingType={};

// Login to each scenario
beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'))
    })
   cy.fixture('zorWareBilling').then(function (jsonData) {
        data = jsonData
        
   })

   cy.fixture('zorWareBilling').then((data) => {
    // Access the "months" array from the loaded JSON data
     months = data.months;
  
     billingType = data.billingType;
   })
});
Given('the user is on the Zorware Billing page', () => {
    sideBar.getMenuButton().click({ force: true });
    zorWareBillingServicesManagamentPage.getZorWare().click({ force: true });
    zorWareBillingPage.clickZorwareBilling().click({ force: true });
    cy.wait(5000);
  });
  
  When('the user clicks on "Generate invoices"',() => {
    cy.get('billing-invoice-generator.ng-isolate-scope > .pure-button').click({ force: true });
    cy.wait(3000)
    
    });

  And('user verify different Billing Type from dropdown',()=> {
    zorWareBillingPage.clickBillingType().click({force: true});
    cy.get('ul.k-list').contains(billingType[0])
    cy.get('ul.k-list').contains(billingType[1])
    cy.get('ul.k-list').contains(billingType[2])
    cy.get('ul.k-list').contains(billingType[3])
    cy.get('ul.k-list').contains(billingType[4])
  })
        
     And('selects valid data', () => {
    //  code to select valid data for generating invoices

    zorWareBillingPage.clickBillingMonth().click({ force: true });
    cy.get('ul.k-list li').contains(months[0]).click({force: true});
      zorWareBillingPage.clickBillingYear().clear().type(data.year);
      zorWareBillingPage.clickBillingType().click({force: true});
      cy.get('ul.k-list li.k-item').contains(billingType[0]).click();
  });
  
  And('clicks on the "Generate invoices" button', () => {
    zorWareBillingPage.clickGenerateInvoice().click();

    cy.wait(3000);
  });
  
  Then('a new invoice should be generated', () => {
    cy.on('window:confirm', (message) => {
      // assert the message and click OK or Cancel
      expect(message).to.equal('Are you sure you want to generate invoices?');
      cy.get('button').contains('OK').click();
     
    });


    When('the user clicks on "ZeeMail Franchisor Settings"', () => {

      var concept = data.concept;
      var franchisor = data.franchisor;
      cy.get('zee-mail-franchisor-enabler.ng-isolate-scope > .pure-button').click()
      cy.selectFDDFranchise(concept,franchisor)
   
    cy.wait(2000)
      
    });

    And('selects valid data And enable "ZeeMail Enabled" CheckBox', () => {
      // code to enable "ZeeMail Enabled" CheckBox

   
      
          cy.xpath('//button[contains(., "ZeeMail Enabled")]').then(($button) => {
            // Check if the button is disabled or enabled by inspecting its class
            const isEnabled = $button.find('i').hasClass('fa-check-square-o');
            
            if (isEnabled) {
              // Click twice if the button is already enabled
              cy.xpath('//button[contains(., "ZeeMail Enabled")]').click();
              cy.xpath('//button[contains(., "ZeeMail Enabled")]').click();
            } else {
              // Click once if the button is disabled
              cy.xpath('//button[contains(., "ZeeMail Enabled")]').click();
            }
            
            // Add any assertions or further actions you want to perform after the clicks
          });
        });
      

      
   


    Then('New ZeeMail Franchisor Settings will be Added', () => {

      cy.xpath("(//*[@class='k-button k-flat k-button-icon k-window-action'])[4]").click({force:true});
      
    });

    });

    And('user click on Franchise Edit button',()=> {
      zorWareBillingPage.clickEditFranchise().click()
    })
 
    When('user click on pencil icon edit button',()=> {
      zorWareBillingPage.pencilEditIcon().first().click({timeout:20000})
    })

    And('user verify pencil edit icon is disabled',()=> {
      zorWareBillingPage.disabledPencilEditIcon().first().should('be.visible')
    })

    And('user verify ZorWare Billing Bill Ops Active Checkbox is Disabled',()=> {
      zorWareBillingPage.billOpsActiveDisabled().should('be.visible')
    })

    Then('user update data and click on update button',()=> {
      zorWareBillingPage.increaseUnitAndQuantity().first().click( )
      zorWareBillingPage.increaseUnitAndQuantity().last().click()
      zorWareBillingPage.updateButton().click()
      cy.wait(3000)

    })

    When('user filter Concept',()=> {
      zorWareBillingPage.conceptFilterIcon().click()
      zorWareBillingPage.firstFilterTextBox().type('DVW')
      zorWareBillingPage.filterButton().click()

    })

    Then('concept column shows filtered values', ()=> {
      zorWareBillingPage.filtetredValue().should('have.text','DVW')
      zorWareBillingPage.clickClearFilter().click()
    })

    And('user sort concept in ascending order',()=> {
      zorWareBillingPage.conceptColumnSort().click();
      zorWareBillingPage.ascSortIcon().should('be.visible')
      zorWareBillingPage.filtetredValue().should('have.text','ASV')
      zorWareBillingPage.licenseNumberColumnSort().click()
      zorWareBillingPage.ascSortIcon().should('be.visible')
      zorWareBillingPage.dbaColumnSort().click()
      zorWareBillingPage.ascSortIcon().should('be.visible')
      zorWareBillingPage.franchiseeColumnSort().click()
      zorWareBillingPage.ascSortIcon().should('be.visible')

    })