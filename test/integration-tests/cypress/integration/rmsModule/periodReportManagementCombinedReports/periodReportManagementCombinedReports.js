/// <reference types="Cypress" />

import { When, Then, Given, And, After } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import ContractManagementPage from '../../../support/page-objects/contractManagementPage';
import BatchManagementPage from '../../../support/page-objects/batchManagementPage';
import ManualSalesEntryPage from '../../../support/page-objects/manualSalesEntryPage';
import PeriodReportManagementPage from '../../../support/page-objects/periodReportManagementPage';
import FDDManagementPage from '../../../support/page-objects/fddManagementPage';
import FranchiseEntitiesPage from '../../../support/page-objects/franchiseEntitiesPage';

const sideBar = new SideBar();
const contractManagementPage = new ContractManagementPage();
const batchManagementPage = new BatchManagementPage();
const manualSalesEntryPage = new ManualSalesEntryPage();
const periodReportManagementPage = new PeriodReportManagementPage();
const fddManagementPage = new FDDManagementPage();
const franchiseEntitiesPage = new FranchiseEntitiesPage();

const cesPortalUrl = Cypress.env('CES_URL');
let data = {};

var batchValue;
var periodEndDate;

var ratePlanFlag = false
var min1Flag = false
var min2Flag = false
var min3Flag = false
var min4Flag = false
var min5Flag = false
var min6Flag = false
var legacyFlag = false

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function () {
        cy.login(Cypress.env('USER_ID'), Cypress.env('PASSWORD'));
    });
    cy.fixture('periodReportFranchiseEntitiesData').then(function (jsonData) {
        data = jsonData;
    });
});

Given('Contract is created for all the related franchise entities', () => {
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
                WIBStart2,
                WIBEnd2,
                scaleBegins2,
                scaleEnds2,
                resRoyaltyFeeRate,
                comRoyaltyFeeRate,
                resAdFeeRate,
                comAdFeeRate,
                tafsFeeRate,
                techFeeRate,
                resRoyaltyFeeRate2,
                comRoyaltyFeeRate2,
                resAdFeeRate2,
                comAdFeeRate2,
                techFeeRate2,
                tafsFeeRate2,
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
                        contractManagementPage.getCalculateTechnologyFeeCheckbx().check({ force: true });
                        contractManagementPage.getRoyaltyFeeFrequencyInRoyaltyTab().select(frequency);
                        contractManagementPage.getAdFeeFrequencyInRoyaltyTab().select(frequency);
                        contractManagementPage.getTechFeeFrequencyInRoyaltyTab().select(frequency);
                        contractManagementPage.getSaveBtnRoyatiesTab().click().wait(8000);

                        var index1=1;
                        var index2=2;
                        cy.AddNewRoyaltyRatePlanItem(ratePlanItemType, WIBStart1, WIBEnd1, scaleBegins, scaleEnds, index1);
                        cy.AddNewRoyaltyRatePlanItem(ratePlanItemType, WIBStart2, WIBEnd2, scaleBegins2, scaleEnds2, index2);
                        cy.AddNewRoyaltyServiceCategory(index1, serviceCategory, serviceCategoryType, resRoyaltyFeeRate, comRoyaltyFeeRate, resAdFeeRate, comAdFeeRate, tafsFeeRate, techFeeRate);
                        cy.AddNewRoyaltyServiceCategory(index2, serviceCategory, serviceCategoryType, resRoyaltyFeeRate2, comRoyaltyFeeRate2, resAdFeeRate2, comAdFeeRate2, tafsFeeRate2, techFeeRate2);
        
                        // Add minimum sales for each fee type
                        cy.addMinimumSales(feeType1, minFeeFrequency1, minScaleBasedOn1, minWIBStart1, minWIBEnd1, minFee1, grossSalesAmt1);
                        cy.addMinimumSales(feeType2, minFeeFrequency2, minScaleBasedOn2, minWIBStart2, minWIBEnd2, minFee2, grossSalesAmt2);
                        cy.addMinimumSales(feeType3, minFeeFrequency3, minScaleBasedOn3, minWIBStart3, minWIBEnd3, minFee3, grossSalesAmt3);
                      
                        contractManagementPage.getSaveBtn().click();
                        cy.wait(10000);
                        cy.log("Records of Minimum Sales / Fee Scales Saved Successfully...!");
                    });
                    contractManagementPage.getSelectOtherContractBtn().click({force:true}).wait(3000);
                });
            });
        });
    } else {
        cy.log('No franchises data found or invalid format');
    }
});

And('Franchise Entity relationship is configured for the franchises', () => {
  const {
    contractConcept: conceptOption,
    entityName: entityOption,
    applicationType: applicationTypeOption,
    relationshipType: relationshipTypeOption,
    licenseNo1,
    licenseNo2,
    effectiveDate,
    expirationDate
  } = data;

  // Step 1: Navigate
  cy.waitUntil(() => sideBar.getMenuButton().click());
  cy.waitUntil(() => sideBar.getFranchiseEntitiesMenu().click({ force: true }));
  cy.selectFranchiseEntitiesOptions(conceptOption, entityOption);

  // Step 2: Define recursive deletion
  const deleteAllRows = () => {
    const rows = Cypress.$('#franchiseEntityRelationshipGrid .k-grid-content tbody tr');
    if (rows.length === 0) {
      cy.log('All rows deleted or table is empty.');
      return;
    }

    cy.get('#franchiseEntityRelationshipGrid .k-grid-content tbody tr')
      .first()
      .within(() => {
        cy.contains('Edit').click({ force: true });
      });

    cy.wait(1000);

    franchiseEntitiesPage.getDeleteButton().should('exist').click({ force: true });

    cy.wait(3000).then(() => {
      deleteAllRows(); // Recurse
    });
  };

  // Step 3: Use jQuery-based check to avoid errors
  cy.wait(2000).then(() => {
    const rows = Cypress.$('#franchiseEntityRelationshipGrid .k-grid-content tbody tr');
    if (rows.length > 0) {
      cy.log(`Found ${rows.length} rows. Starting deletion...`);
      deleteAllRows();
    } else {
      cy.log('No rows found. Skipping deletion.');
    }
  }).then(() => {
    // Step 4: Add the new relationship
    cy.wait(3000);
    cy.addFranchiseEntityRelationship(applicationTypeOption,relationshipTypeOption,[licenseNo1, licenseNo2],effectiveDate,expirationDate);
  });
});

And ('Reset the batches for the franchises',()=>{
      var franchisor = data.contractFranchisor
      var franchiseCode1 = data.franchisee1
      var franchiseCode2 = data.franchisee2
      var filterValue = data.searchStatusDesc
      var filterOperator = data.filterOperator
      var filterColumnName = data.filterColumnName
  
      cy.wait(5000)
    // sideBar.getMenuButton().should('be.visible').click()
     sideBar.getBatchManagementMenu().click({ force: true})
  
     cy.ResetPerioReportsBasedOnFranchise(franchisor,franchiseCode1,filterColumnName,filterOperator,filterValue)
     cy.ResetPerioReportsBasedOnFranchise(franchisor,franchiseCode2,filterColumnName,filterOperator,filterValue)
  });


When('Manual sales entry details added for the related franchises', () => 
  {
  const franchisor = data.contractFranchisor;
  const franchiseCode1 = data.licenseNo1
  const franchiseCode2 = data.licenseNo2
  const grossRes1 = data.grossRes1
  const grossRes2 = data.grossRes2
  const grossCom1 = data.grossCom1
  const grossCom2 = data.grossCom2
  const periodEndYear = data.periodEndYear;
  let periodEndDate, batchValue;
  var errorMsg = data.errorMessage

  cy.waitUntil(() =>sideBar.getMenuButton().should('be.visible').click())
  cy.waitUntil(() =>sideBar.getManualSalesEntryMenu().click({ force: true}))

     cy.wait(1000)

// Define an array of franchise data
const franchiseData = [
  { franchisor: franchisor, franchiseCode: franchiseCode1, grossRes: grossRes1, grossCom: grossCom1 },
  { franchisor: franchisor, franchiseCode: franchiseCode2, grossRes: grossRes2, grossCom: grossCom2 }
];

// Process franchises sequentially using a custom command and get the periodEndDate
cy.processAllFranchises(franchiseData, periodEndYear).then((returnedPeriodEndDate) => {
    cy.log(`periodReportManagementCombinedReports: Received from processAllFranchises: "${returnedPeriodEndDate}" (type: ${typeof returnedPeriodEndDate})`);
    // Use the returned periodEndDate value
    periodEndDate = returnedPeriodEndDate;
    // Store periodEndDate as a Cypress alias so it can be used in other steps
    cy.wrap(periodEndDate).as('savedPeriodEndDate');
    cy.log(`periodReportManagementCombinedReports: Using periodEndDate: "${periodEndDate}"`);
  }).then(() => {
    // Now process the reports with the correct periodEndDate
    cy.processReports(periodEndDate, franchisor).then(function() {
        cy.wait(1000)
       cy.get('.k-master-row > [data-field="RoyaltyReportBatchId"]') //parent
        cy.wait(3000)

        cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').then(function($batchValue) {
      
       batchValue = $batchValue.text()
            cy.log("batchValue>>>>>"+batchValue)
            batchManagementPage.getBatchReportStatus().should('not.have.text', errorMsg)
        })
        cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').click('left').then(function() {
            cy.wait(3000)
            cy.WaitForStatusToBeComplete(10,0);
        })                    
    })
})
});

And ('Verify Single combined report is generated for the related franchises',()=>{
  let grossRes = data.grossRes1+data.grossRes2
  let grossCom = data.grossCom1+data.grossCom2
  let minFee1 = data.franchises[0].minFee1
  let minFee2 = data.franchises[0].minFee2
  let minFee3 = data.franchises[0].minFee3
  let resRoyaltyFeeRate = data.franchises[0].resRoyaltyFeeRate
  let comRoyaltyFeeRate = data.franchises[0].comRoyaltyFeeRate
  let resAdFeeRate = data.franchises[0].resAdFeeRate
  let comAdFeeRate = data.franchises[0].comAdFeeRate
  let techFeeRate = data.franchises[0].techFeeRate
  let entityName = data.entityName
  const totalSales = grossRes + grossCom;
  let licenseNo1 = data.licenseNo1
  let licenseNo2 = data.licenseNo2
  let licenses = [licenseNo1,licenseNo2]
  let entityRelationshipTypeInPeriodReport = data.entityRelationshipTypeInPeriodReport
  let resRoyaltyFeeRate2 = data.franchises[0].resRoyaltyFeeRate2
  let comRoyaltyFeeRate2 = data.franchises[0].comRoyaltyFeeRate2
  let resAdFeeRate2 = data.franchises[0].resAdFeeRate2
  let comAdFeeRate2 = data.franchises[0].comAdFeeRate2
  let techFeeRate2 = data.franchises[0].techFeeRate2
  let weeksInBusiness
  let periodEndDate
  
  cy.log(`grossRes: ${grossRes}`); 
  cy.log(`grossCom: ${grossCom}`); 
  cy.log(`totalSales: ${totalSales}`);

   cy.wait(2000)
 /* -- debug code: cy.visit('https://portal-test.dwyergroup.com/PeriodReport/Edit#?royaltyPeriodReportId=2355969&tab=sales')
  cy.wait(5000)
   cy.verifyEntityRelationShip(entityName, totalSales, licenses, entityRelationshipTypeInPeriodReport)
   cy.verifyCombinedPeriodReports(grossRes,grossCom,minFee1,minFee2,minFee3,resRoyaltyFeeRate2,comRoyaltyFeeRate2,resAdFeeRate2,comAdFeeRate2,techFeeRate2);*/
 
   weeksInBusiness=cy.viewReport().then(function(wibValue) {
    // Use the value directly from the command result if available
    const weeksInBusiness = typeof wibValue === 'number' ? wibValue : 0;
    
    cy.log(`weeksInBusiness value: ${weeksInBusiness}, type: ${typeof weeksInBusiness}`);
  
    // Now do the check with the local variable
    if (typeof weeksInBusiness === 'number' && !isNaN(weeksInBusiness)) {
      // It's a valid number, now do the comparison
      if (weeksInBusiness <= 500) {
        cy.verifyCombinedPeriodReports(grossRes, grossCom, minFee1, minFee2, minFee3, resRoyaltyFeeRate, comRoyaltyFeeRate, resAdFeeRate, comAdFeeRate, techFeeRate);
      } else {
        cy.verifyCombinedPeriodReports(grossRes, grossCom, minFee1, minFee2, minFee3, resRoyaltyFeeRate2, comRoyaltyFeeRate2, resAdFeeRate2, comAdFeeRate2, techFeeRate2);
      }
    } else {
      // Handle the case where it's not a valid number
      cy.log('Warning: weeksInBusiness is not a valid number, defaulting to first fee rate set');
    }
  });

});



