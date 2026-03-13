/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import ManualSalesEntryPage from '../../../support/page-objects/manualSalesEntryPage';
import ContractManagementPage from '../../../support/page-objects/contractManagementPage';

// Initialize page objects
const sideBar = new SideBar();
const manualSalesEntryPage = new ManualSalesEntryPage();
const contractManagementPage = new ContractManagementPage();
let data = {};
let generatedBatchId;


// Before each test
beforeEach(() => {
  cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
      cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'));
  });
  cy.fixture('manualSalesEntryRegenerateErroredReportData').then(function (jsonData) {
      data = jsonData;
  });
});

  Given('Contract is corrected for the franchise entities', () => {
      const concept = data.contractConcept;
      const franchisor = data.contractFranchisor;
      const franchises = data.franchises;  // Assuming 'franchises' is an array in your fixture data
  
      sideBar.getMenuButton().click();
      sideBar.getRMSMenu().click({force:true}); 
      sideBar.getContractMMenu().click({ force: true}).wait(5000);
      
      if (Array.isArray(franchises) && franchises.length > 0) {
          franchises.forEach((franchiseData, index) => {
              const {
                  franchiseeId,
                  royaltyContractId,
                  WIBStart,
                  WIBEnd,
                  royaltyScaleBasedOn,
                  frequency,
                  ratePlanItemType,
                  WIBStart1,
                  WIBEnd1,
                  scaleBegins,
                  scaleEnds,
                  resRoyaltyFeeRate,
                  comRoyaltyFeeRate,
                  resAdFeeRate,
                  comAdFeeRate,
                  tafsFeeRate,
                  techFeeRate,
                  serviceCategory,
                  serviceCategoryType,
                  feeType1,
                  feeType2,
                  feeType3,
                  minFeeFrequency1,
                  minScaleBasedOn1,
                  minWIBStart1,
                  minWIBEnd1,
                  minFee1,
                  grossSalesAmt1,
                  minFeeFrequency2,
                  minScaleBasedOn2,
                  minWIBStart2,
                  minWIBEnd2,
                  minFee2,
                  grossSalesAmt2,
                  minFeeFrequency3,
                  minScaleBasedOn3,
                  minWIBStart3,
                  minWIBEnd3,
                  minFee3,
                  grossSalesAmt3
              } = franchiseData;
  
              cy.log(`Checking contract for franchise: ${franchiseeId}`);
  
              cy.selectContract(concept, franchisor, franchiseeId).then(() => {
                  cy.wait(10000);
  
                  contractManagementPage.getContractRowID(royaltyContractId).should('be.visible').then(() => {
                      contractManagementPage.getContractRowID(royaltyContractId).click({ force: true });
  
                      cy.waitUntil(() => contractManagementPage.getStatus().should('contain', 'Active')).then(() => {
                          contractManagementPage.getRoyaltiesTab().click().wait(3000);
  
                          cy.get('#rrp-table > table > tbody > tr').then((rows) => {
                              let rrpLength = rows.length;
  
                              while (rrpLength !== 0) {
                                  cy.get(`#rrp-table > table > tbody > tr:nth-child(${rrpLength}) > td.k-command-cell > a`).click();
                                  cy.wait(1000);
                                  rrpLength--;
                              }
                          });
  
                          contractManagementPage.getAddRoyaltyRatePlanBtn().click().wait(1000);
                          contractManagementPage.getRoyaltyRatePlanWibStart().type(WIBStart);
                          contractManagementPage.getRoyaltyRatePlanWibEnd().type(WIBEnd);
                          contractManagementPage.getSaveBtnRoyatiesTab().click().wait(8000);
  
                          contractManagementPage.getPlanID(1).click({ force: true });
                          contractManagementPage.getRoyaltyScaleBasedOn().select(royaltyScaleBasedOn);
                          contractManagementPage.getCalculateRoyaltyFeeCheckbx().check();
                          contractManagementPage.getCalculateAdFeeCheckbx().check();
                          contractManagementPage.getRoyaltyFeeFrequencyInRoyaltyTab().select(frequency);
                          contractManagementPage.getAdFeeFrequencyInRoyaltyTab().select(frequency);
                          contractManagementPage.getSaveBtnRoyatiesTab().click().wait(8000);
  
                          var index1=1;
                          cy.AddNewRoyaltyRatePlanItem(ratePlanItemType, WIBStart1, WIBEnd1, scaleBegins, scaleEnds, index1);
                          cy.AddAllServiceCategory(index1,resRoyaltyFeeRate, comRoyaltyFeeRate, resAdFeeRate, comAdFeeRate, tafsFeeRate, techFeeRate);
          
                          // Add minimum sales for each fee type
                          cy.addMinimumSales(feeType1, minFeeFrequency1, minScaleBasedOn1, minWIBStart1, minWIBEnd1, minFee1, grossSalesAmt1);
                          cy.addMinimumSales(feeType2, minFeeFrequency2, minScaleBasedOn2, minWIBStart2, minWIBEnd2, minFee2, grossSalesAmt2);
                        
                          contractManagementPage.getSaveBtn().click();
                          cy.wait(10000);
                          cy.log("Records of Minimum Sales / Fee Scales Saved Successfully...!");
                      });
                  });
              });
          });
      } 
  });
    
    Given('Regenerate Errored Report', () => {
      // Navigate to RMS and Manual Sales Entry
      sideBar.getMenuButton().click();
      sideBar.getRMSMenu().click({force: true});
      cy.wait(1000);
      sideBar.getManualSalesEntryMenu().click({force: true});
    cy.wait(2000);
    
    // Go to Errored Report Regeneration tab
    manualSalesEntryPage.getErroredReportRegenerationTab().click();
    cy.wait(1000);
    
    // Enter batchId and click Find
    manualSalesEntryPage.getBatchIdField().clear({force:true}).type(data.batchId);
    manualSalesEntryPage.getFindButton().click();
    cy.wait(2000);
    
    // Verify search results
    manualSalesEntryPage.getSearchResults().should('be.visible');
    manualSalesEntryPage.getSearchResultRows().should('have.length.at.least', 1);
    
    // Click on BatchId button
    manualSalesEntryPage.getBatchRadioButton(data.batchId).click();
    cy.wait(2000);
    
    // Wait for the report grid to load and View Report link to be visible
    cy.get('button[ng-show="dataItem.RoyaltyPeriodReportId"]', { timeout: 10000 }).should('be.visible');
    
    // Click on reportId
    manualSalesEntryPage.getIdElement(data.reportId).click({force: true});
    cy.wait(1000);
    
    // Set up intercept and click RE-TRIGGER button
    cy.intercept('POST', 'https://api2-test-royaltyorchestrations.dwyergroup.com/api/manualsalesentries/retrigger').as('retriggerRequest');
    manualSalesEntryPage.getReTriggerButton().click({force: true});
    
    // Wait for API response and try to extract batchId
    cy.wait('@retriggerRequest', { timeout: 30000 }).then((interception) => {
      const resp = interception.response?.body;
      if (resp) {
        // Try to find batchId in common locations with a simplified approach
        const batchId = resp.royaltyReportBatchId || resp.batchId || 
                      (resp.results?.[0]?.royaltyReportBatchId) || 
                      (resp.results?.[0]?.batchId);
        
        if (batchId) {
          cy.log(`Found batchId in response: ${batchId}`);
          Cypress.env('generatedBatchId', batchId);
        }
      }
    });
    
    // Verify success notification (if applicable)
    cy.get('div.k-notification-content', { timeout: 10000 }).should('exist');
  });

// Get the generated batchId and navigate to the URL
When('I get the generated batchId and navigate to the URL', () => {
  // If no batchId from API, try extracting from notification
  if (!Cypress.env('generatedBatchId')) {
    cy.get('div.k-notification-content').then(($notification) => {
      const text = $notification.text();
      const match = text.match(/batch\s*id[:\s]+(\d+)/i);
      
      if (match?.[1]) {
        cy.log(`Extracted batchId from notification: ${match[1]}`);
        Cypress.env('generatedBatchId', match[1]);
      }
    });
  }
  // Navigate to batch details page
  cy.then(() => {
    const batchId = Cypress.env('generatedBatchId') || data.batchId || 'unknown';
    const url = `${Cypress.env('CES_URL')}/BatchManagement#/bm/batchId/batchId=${batchId}`;
    
    cy.log(`Navigating to batch details: ${url}`);
    cy.visit(url);
    cy.wait(5000); // Wait for page load
  });
});

// Verify the search result on the batch details page
Then('I verify the search result on the batch details page', () => {
  // Verify that we're on the batch details page
  cy.url().should('include', 'BatchManagement#/bm/batchId/batchId=');
  
  // Verify that the batch details are displayed
//  cy.get('.batch-details-container', { timeout: 10000 }).should('exist');
  
  // Verify the batch ID is displayed on the page
  const batchIdToVerify = Cypress.env('generatedBatchId') || 'unknown';
  cy.get('body').should('contain', batchIdToVerify);
  
  // Log the verification
  cy.log(`Successfully verified batch details for batchId: ${batchIdToVerify}`);
});

Then('wait till the status turns to Fee Calculation Complete', () => {
  cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').click('left').then(function()
  {
      cy.wait(3000)
      cy.WaitForStatusToBeComplete(10,0);
  })  
});

Then('Verify the regenerated batch', () => {
let totalSales =  data.totalSales
let totalFee =  data.totalFee
let actualTotalSales = 0
let actualTotalFee = 0

manualSalesEntryPage.getTotalBatchSale().then(($element) => {
    const rawText = $element.text();
    actualTotalSales = parseFloat(rawText.replace('$', ''));
    expect(actualTotalSales).to.equal(totalSales);
  });

  manualSalesEntryPage.getTotalFee().then(($element) => {
    const rawText = $element.text();
    actualTotalFee = parseFloat(rawText.replace('$', ''));
    expect(actualTotalFee).to.equal(totalFee);
  });
  
});

