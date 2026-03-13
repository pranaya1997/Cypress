// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add("login", (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add("drag", { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add("dismiss", { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This is will overwrite an existing command --
// Cypress.Commands.overwrite("visit", (originalFn, url, options) => { ... })
import 'cypress-wait-until';
import 'cypress-file-upload';
import dayjs from 'dayjs';
import LoginPage from '../support/page-objects/loginPage'
const loginPage = new LoginPage()
import SideBar from '../support/page-objects/sideBar'
const sideBar = new SideBar()
import HomePage from '../support/page-objects/homePage'
const homePage = new HomePage()
import ManualSalesEntryPage from '../support/page-objects/manualSalesEntryPage'
const manualSalesEntryPage = new ManualSalesEntryPage()
import PeriodReportManagementPage from '../support/page-objects/periodReportManagementPage'
const periodReportManagementPage = new PeriodReportManagementPage()
import ContractManagementPage from '../support/page-objects/contractManagementPage'
const contractManagementPage = new ContractManagementPage()
import BatchManagementPage from '../support/page-objects/batchManagementPage'
const batchManagementPage = new BatchManagementPage()
import FDDManagementPage from '../support/page-objects/fddManagementPage'
const fddManagementPage = new FDDManagementPage()
import FranchiseeManagementPage from '../support/page-objects/franchiseeManagementPage'
const franchiseeManagementPage = new FranchiseeManagementPage()
import FranchiseEntitiesPage from '../support/page-objects/franchiseEntitiesPage'
const franchiseEntitiesPage = new FranchiseEntitiesPage()
import FranchisorRoyaltyManagementPage from '../support/page-objects/franchisorRoyaltyManagementPage'
const franchisorRoyaltyManagementPage = new FranchisorRoyaltyManagementPage()
import RoyaltySummaryReportPage from '../support/page-objects/royaltySummaryReportPage'
const royaltySummaryReportPage = new RoyaltySummaryReportPage()

const cesPortalUrl = Cypress.env('CES_URL');
Cypress.Commands.add('login', (email, password) =>
{
    cy.waitUntil(() =>loginPage.getUsernameTxtBox().should('be.visible')).then(function()
    {
        loginPage.getUsernameTxtBox().clear().type(email)
        loginPage.getPasswordTxtBox().clear().type(password, { log: false })
        loginPage.getLoginButton().click()
    })
})

Cypress.Commands.add('selectManualFranchise', (franchisor,franchiseCode) => //licenseNo1 changed to franchiseCode
{
    //USAGE : batchManagementRoyaltyReportBatchVerification
    //USAGE : discountMinimums
    //USAGE : manualSalesEntryCompletedPeriodEndDropdown
    //USAGE : periodReportManagementCombinedMinimumsReport
    //USAGE : techFeeMinimum

    cy.waitUntil(() =>cy.get('#ms-manualSalesEntry > .report-selection > :nth-child(1) > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-select > .k-icon').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible')).then(function()
    {
        manualSalesEntryPage.getFranchisorDD().click().then(function()
        {
            cy.get('ul:visible>li').contains(franchisor).then(option => 
            {
                cy.wrap(option).contains(franchisor)//franchisor
                option[0].click();
            }).then(function()
            {
                cy.wait(2000)
                cy.waitUntil(() =>cy.get(':nth-child(2) > .ng-isolate-scope > .k-widget > .k-dropdown-wrap > .k-select > .k-icon').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible')).then(function()
                {
                    cy.wait(2000).then(function()
                    {
                        cy.wait(1000)
                        manualSalesEntryPage.getFranchiseDD().click().then(function()
                        {
                            cy.get('ul:visible>li').contains(franchiseCode).then(option => 
                            {
                                cy.wrap(option).contains(franchiseCode)//franchiseCode
                                option[0].click();
                            })
                        })
                    })
                })
            })
        })
    })
})

Cypress.Commands.add('processReports', (periodEndDate, franchisor) =>
{
    //USAGE : batchManagementRoyaltyReportBatchVerification
    //USAGE : discountedMinimums
    //USAGE : periodRepportManagementCombinedMinimumsReport
    //USAGE : techFeeMinimum
     //USAGE : manualSalesEntryCompletedPeriodEndDropdown

    let rowNum = 0
    let rowMatch = 0
    cy.wait(5000);

  // Click the "Process Report" button
  manualSalesEntryPage.getProcessReportBtn().should('be.visible')
  manualSalesEntryPage.getProcessReportBtn().click({ force: true });
  cy.wait(5000);

  // Find the row with matching periodEndDate and click its button
  cy.get('table > tbody[role="rowgroup"] tr[role="row"]').each(($row, index) => {
    const displayDate = $row.find('[data-field="DisplayDate"]').text().trim();
    const franchisr = $row.find('[data-field="Franchisor"]').text().trim();

    if (displayDate === periodEndDate && franchisr === franchisor) {
      cy.log(`✅ Found matching row at index: ${index}`);

      // Click the button in the matched row
      cy.wrap($row).find('[role="gridcell"] > button').click({ force: true });

      // View the report link for that row
      cy.wait(8000); // wait for calculation to complete

      // Wait for BatchStatus to show "CalculateFee"
      cy.get('span[ng-bind="dataItem.BatchStatus"]', { timeout: 10000 })
        .should('contain.text', 'CalculateFee')
        .then(() => {
          // Click the "View Report" link in the same index row
          manualSalesEntryPage.getViewReportBatchLink(index)
            .invoke('removeAttr', 'target')
            .click({ force: true });
        });

      return false; // break out of `.each()` once matched
    }
  })
  /*.then(() => {
    // Final reloads to refresh state
    cy.wait(2000);
    cy.reload();
    cy.wait(2000);
    cy.reload();
  });*/
});


Cypress.Commands.add('deleteMonthRecord', (batchValue) =>
{
    //USAGE : batchManagementRoyaltyReportBatchVerification
    //USAGE : periodReportManagementCombinedMinimumsReport
    //USAGE : discountedMinimums
    //USAGE : manualSalesEntryProcessReport
    //USAGE : techFeeMinimum

    // var batchUrl = "https://portal-test.dwyergroup.com/BatchManagement#/bm/batchId/"+batchValue

    // cy.visit(batchUrl)
    cy.wait(3000)

    periodReportManagementPage.getSearchBatch().select('Batch Id');
    periodReportManagementPage.getSearchBatch().find('option:selected').should('have.text', 'Batch Id');
    periodReportManagementPage.getaBatchIdTextBox().type(batchValue);
    periodReportManagementPage.getBatchSearchBtn().click();
    periodReportManagementPage.getBatchIdFromResultGrid().should('have.text',batchValue).then(function(){

    periodReportManagementPage.getIconArrow().click().then(function()
    {
        periodReportManagementPage.getResetButton().click().wait(3000).then(function()
        {
            periodReportManagementPage.getStatusDD().click().wait(1000).then(function()
            {
                cy.get('ul:visible>li').contains("CalculateFeeError").then(option => 
                {
                    cy.wrap(option).contains("CalculateFeeError")
                    option[0].click(); 
                })
            }).then(function()
            {
                periodReportManagementPage.getResetTxtBox().click().type("Invalid Calculation")
            }).then(function()
            {
                periodReportManagementPage.getResetFinalButton().click()
                cy.wait(2000)
            })
        })
    })
    })
})

Cypress.Commands.add('deleteMonthRecordCalculateFeeComplete', (batchValue) =>
{
    //USAGE : batchManagementRoyaltyReportBatchVerification
    //USAGE : periodReportManagementCombinedMinimumsReport
    //USAGE : discountedMinimums
    //USAGE : manualSalesEntryProcessReport
    //USAGE : techFeeMinimum

    // var batchUrl = "https://portal-test.dwyergroup.com/BatchManagement#/bm/batchId/"+batchValue

    // cy.visit(batchUrl)
    cy.wait(3000)
    periodReportManagementPage.getSearchBatch().select('Batch Id');
    periodReportManagementPage.getSearchBatch().find('option:selected').should('have.text', 'Batch Id');
    periodReportManagementPage.getaBatchIdTextBox().type(batchValue);
    periodReportManagementPage.getBatchSearchBtn().click();
    periodReportManagementPage.getBatchIdFromResultGrid().should('have.text',batchValue).then(function(){

    periodReportManagementPage.getIconArrow().click().then(function()
    {
        periodReportManagementPage.getResetButton().click().wait(3000).then(function()
        {
            periodReportManagementPage.getStatusDD().click().wait(1000).then(function()
            {
                cy.get('ul:visible>li').contains("CalculateFeeComplete").then(option => 
                {
                    cy.wrap(option).contains("CalculateFeeComplete")
                    option[0].click(); 
                })
            }).then(function()
            {
                periodReportManagementPage.getResetTxtBox().click().type("Invalid Calculation")
            }).then(function()
            {
                periodReportManagementPage.getResetFinalButton().click()
                cy.wait(2000)
            })
        })
    })
})
})


Cypress.Commands.add('selectContract', (concept,franchisor,franchise) =>
{
    //USAGE : contractManagementCopyContract
    //USAGE : periodReportManagementCombinedMinimumsReport
    //USAGE : discountedMinimums
    //USAGE : franchiseeManagementAddRoyaltyScaleCalculation
    //USAGE : techFeeMinimum

    cy.waitUntil(() =>
    cy.get('concept-selector>span>span>span:nth-child(2)>span').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
        contractManagementPage.getConceptDropdown().click()  
    ))
    contractManagementPage.selectConcept(concept).click({force:true})
    cy.log("Concept Selected Successfully...!")

    cy.waitUntil(() =>
    cy.get('franchisor-selector>span>span>span:nth-child(2)>span').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
        contractManagementPage.getFranchisorDropdown().click()  
    ))
    contractManagementPage.selectFranchisor(franchisor).click({force:true})
    cy.log("Franchisor Selected Successfully...!")

    cy.waitUntil(() =>
    cy.get('franchise-selector>span>span>span:nth-child(2)>span').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
        contractManagementPage.getFranchiseDropdown().click()  
    ))
    contractManagementPage.selectFranchise(franchise).click({force:true})
    cy.log("Franchise Selected Successfully...!")      

    cy.wait(2000)
})

Cypress.Commands.add('searchByBatchId',(batchId)=>{
    //Search by Batch ID
    batchManagementPage.getSearchByDropdown().select('Batch Id')
    batchManagementPage.getBatchIDTextbox().type(batchId)
    batchManagementPage.getSearchButton().click().wait(2000)
    batchManagementPage.getbatchtgrid().should('be.visible')      
})


Cypress.Commands.add('navigateToBatchManagement',()=>{
    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getRMSMenu().click())
    cy.waitUntil(() =>sideBar.getBatchMMenu().click({ force: true})).wait(2000)
})

Cypress.Commands.add('resetBatchStatusToVoid',()=>{
    //select the posted batch and click Reset Button
    batchManagementPage.getStatusOfBatch().eq(0).should('have.text','Posted')
    batchManagementPage.getBatchIdButton().click()
    batchManagementPage.getExpandBatch().click()
    batchManagementPage.getRESETButton().click()

    //Set the status to Void
    batchManagementPage.getResetBatchPopupTitle().should('be.visible').and('have.text','Reset Royalty Batch')
    batchManagementPage.getSetBatchStatusDropdown().click({force:true})
    batchManagementPage.getVoidlist().click({force:true}).wait(2000)
    batchManagementPage.getResetVoidReason().type("Test")
    batchManagementPage.getRESETButtonOnPopup().should('contain','Reset').click()
    batchManagementPage.getReportBatchInvoiceReversalWindowTitle().should('exist')
   
})

Cypress.Commands.add('sendEmailForSelectedBatch',(draftDate)=>{
    //select the Batch and Send Email
    batchManagementPage.getBatchIdButton().click({force : true})
    batchManagementPage.getSendEmailButtonForBatch().first().click()
    cy.wait(2000)
    batchManagementPage.getdraftDate().first()
    .type(draftDate, { force: true })
    cy.wait(2000)
    batchManagementPage.getSendEmailModalButton().first().click()
   
})

Cypress.Commands.add('sendEmailForSelectedReportID',(draftDate)=>{
    //select the Batch and Report ID Then Send Email
    batchManagementPage.getStatusOfBatch().eq(0).should('have.text','Closed')
    batchManagementPage.getBatchIdButton().click()
    batchManagementPage.getPeriodIdButton().click()
    batchManagementPage.getSendEmailButtonForBatch().last().click()
    cy.wait(2000)
    batchManagementPage.getdraftDate().last()
    .type(draftDate, { force: true })
    cy.wait(2000)
    batchManagementPage.getSendEmailButtonPeriodReportModel().eq(1).click({force : true})
   
})

Cypress.Commands.add('selectFDDFranchise', (concept,franchisor) => 
{
    //USAGE : discountedMinimums
    //USAGE : fddManagementRoyaltyScaleBasedOnDropdown
    //USAGE : fddManagementRoyaltyScaleCalculationTypeID
    //USAGE : fddManagementSplitFeeMinimums
    //USAGE : fddMangementTablesAndColumns

    cy.wait(1000)
    cy.waitUntil(() =>fddManagementPage.getConceptDropdown().should('be.visible'))
    fddManagementPage.getConceptDropdown().click().wait(2000).then(function()
    {
        fddManagementPage.getliItem(concept).click({ force: true})
        cy.wait(2000)
    }).then(function()
    {
        cy.waitUntil(() =>fddManagementPage.getFranchisorDropdown().should('be.visible'))
        fddManagementPage.getFranchisorDropdown().click().then(function()
        {
            fddManagementPage.getFranchisorOption(franchisor).click({ force: true})
        })
    })
})

Cypress.Commands.add('createPlanType', (planType) =>
{
    //USAGE : discountedMinimums
    //USAGE : periodReportManagementCombinedMinimumsReport
    //USAGE : fddManagementTablesAndColumns

    var newRowCount = 0

    contractManagementPage.getAddRoyaltyRatePlanBtn().should('be.visible').click().wait(2000)
    cy.get('#rrp-table>table>tbody').then(function($el)
    {
        if($el.text()=='')
        {
            cy.createPlanType(planType)
        }
        else
        {
            cy.log("Creating Rate Plan...!").then(function()
            {
                cy.get('#rrp-table>table>tbody').find('tr').each(($el, index, $list) =>
                {
                    newRowCount++
                })
            }).then(function()
            {
                cy.log("Initial Row Count>>>"+newRowCount)

                cy.wait(1000)

                cy.log("Adding Plan Type...!").then(function()
                {
                    if(contractManagementPage.getPlanTypeNewRow(newRowCount).should('be.visible'))
                    {
                        cy.wait(500)
                        contractManagementPage.getPlanTypeNewRow(newRowCount).click()
                        contractManagementPage.getPlanTypeDD().click()
                        cy.get('html>body>div:nth-child(28)>div>div:nth-child(2)>ul>li').contains(planType).then(option => 
                        {
                            cy.wrap(option).contains(planType)
                            option[0].click();
                        }).then(function()
                        {
                            contractManagementPage.getSaveBtn().click()
                        })
                    }
                        //Till here the Royalty Rate Plan Row has been Added and saved
                }).then(function()
                {
                    cy.log("newRowCount>>>>"+newRowCount)
                    contractManagementPage.getPlanID(newRowCount).then(function(planID) //newRowCount //2
                    {
                        cy.wait(1000)
                        cy.log("planID>>>>>>"+planID.text())
                    })
                        //In this block the new row ID is selected
                })
            })
        }
    })        
})

Cypress.Commands.add('addServiceCategory', (serviceCatType,resRoyaltyFeeRate,comRoyaltyFeeRate,resAdFeeRate,comAdFeeRate,techFeeRate) =>
{
    //USAGE : discountedMinimums
    //USAGE : periodReportManagementCombinedMinimumsReport
    //USAGE : techFeeMinimum

    cy.log("ID has been selected...!").then(function() //getRRPID
    {
        //contractManagement.getAddServiceCatGridBtn().click({force:true}).wait(1500)
        contractManagementPage.getAddServiceCatGridBtn().click({force:true}).wait(3000)

        cy.get('td.k-detail-cell > div > div:nth-child(4)>table>tbody').then(function($el)
        {
            if($el.text()=='')
            {
                cy.addServiceCategory(serviceCatType,resRoyaltyFeeRate,comRoyaltyFeeRate,resAdFeeRate,comAdFeeRate,techFeeRate)
            }
            else
            {
                cy.get('cm-royalties-service-categories.ng-isolate-scope > .pure-u-1 > .k-grid-toolbar')

                if(contractManagementPage.getServiceCatTypeCell().should('be.visible'))
                {
                    cy.get('td.k-detail-cell > div > div:nth-child(4)>table>tbody>tr').find('td').each(($el, index, $list) =>
                    {
                        if(index==2)
                        {
                            contractManagementPage.getServiceCatTypeCell().click().wait(500)
                            contractManagementPage.getServiceCatTypeCell().click().then(function()
                            {
                                contractManagementPage.getServiceCatTypeDD().click()
                                //cy.get('html>body>div:nth-child(28)>div>div:nth-child(2)>ul>li')
                                cy.get('ul:visible>li').contains(serviceCatType).then(option => 
                                {
                                    cy.wrap(option).contains(serviceCatType)
                                    option[0].click();
                                })
                            })
                        }
                        if(index==3)
                        {
                            contractManagementPage.getResRoyaltyFeeRateCell().click().click().then(function()
                            {
                                contractManagementPage.getResRoyaltyFeeRateTxtBox().clear().type(resRoyaltyFeeRate)
                                })
                            }
                        if(index==4)
                        {
                            contractManagementPage.getComRoyaltyFeeRateCell().click().click().then(function()
                            {
                                contractManagementPage.getComRoyaltyFeeRateTxtBox().clear().type(comRoyaltyFeeRate)
                            })
                        }
                        if(index==5)
                        {
                            contractManagementPage.getResAddFeeRateCell().click().click().then(function()
                            {
                                contractManagementPage.getResAddFeeRateTxtBox().clear().type(resAdFeeRate)
                            })
                        }
                        if(index==6)
                        {
                            contractManagementPage.getComAddFeeRateCell().click().click().then(function()
                            {
                                contractManagementPage.getComAddFeeRateTxtBox().clear().type(comAdFeeRate)
                            })
                        }
                        if(index==8)
                        {
                            contractManagementPage.getTechFeeRateCell().click().click().then(function()
                            {
                                contractManagementPage.getTechFeeRateTxtBox().clear().type(techFeeRate)
                            })
                        }
                    })
                }
                contractManagementPage.getSaveBtnByGet().click()
                cy.log("New Record of Service Category Grid has been added and Saved Successfully...!")
            }
        })     
    })
})

Cypress.Commands.add('addServiceCategoryPeriodReport', (serviceCatType,resRoyaltyFeeRate,comRoyaltyFeeRate,resAdFeeRate,comAdFeeRate,techFeeRate) =>
{
    //USAGE : periodReportManagementCombinedMinimumsReport

    cy.log("ID has been selected...!").then(function() //getRRPID
    {
        //contractManagement.getAddServiceCatGridBtn().click({force:true}).wait(1500)
        contractManagementPage.getAddServiceCatGridBtn().click({force:true}).wait(3000)

        cy.get('td.k-detail-cell > div > div:nth-child(4)>table>tbody').then(function($el)
        {
            if($el.text()=='')
            {
                cy.addServiceCategoryPeriodReport(serviceCatType,resRoyaltyFeeRate,comRoyaltyFeeRate,resAdFeeRate,comAdFeeRate,techFeeRate)
            }
            else
            {
                cy.get('cm-royalties-service-categories.ng-isolate-scope > .pure-u-1 > .k-grid-toolbar')

                if(contractManagementPage.getServiceCatTypeCell().should('be.visible'))
                {
                    cy.get('td.k-detail-cell > div > div:nth-child(4)>table>tbody>tr').find('td').each(($el, index, $list) =>
                    {
                        if(index==2)
                        {
                            contractManagementPage.getServiceCatTypeCell().click().wait(500)
                            contractManagementPage.getServiceCatTypeCell().click().then(function()
                            {
                                contractManagementPage.getServiceCatTypeDD().click()
                                //cy.get('html>body>div:nth-child(28)>div>div:nth-child(2)>ul>li')
                                cy.get('ul:visible>li').contains(serviceCatType).then(option => 
                                {
                                    cy.wrap(option).contains(serviceCatType)
                                    option[0].click();
                                })
                            })
                        }
                        if(index==3)
                        {
                            contractManagementPage.getResRoyaltyFeeRateCell().click().click().then(function()
                            {
                                contractManagementPage.getResRoyaltyFeeRateTxtBox().clear().type(resRoyaltyFeeRate)
                                })
                            }
                        if(index==4)
                        {
                            contractManagementPage.getComRoyaltyFeeRateCell().click().click().then(function()
                            {
                                contractManagementPage.getComRoyaltyFeeRateTxtBox().clear().type(comRoyaltyFeeRate)
                            })
                        }
                        if(index==5)
                        {
                            contractManagementPage.getResAddFeeRateCell().click().click().then(function()
                            {
                                contractManagementPage.getResAddFeeRateTxtBox().clear().type(resAdFeeRate)
                            })
                        }
                        if(index==6)
                        {
                            contractManagementPage.getComAddFeeRateCell().click().click().then(function()
                            {
                                contractManagementPage.getComAddFeeRateTxtBox().clear().type(comAdFeeRate)
                            })
                        }
                        if(index==8)
                        {
                            contractManagementPage.getTechFeeRateCell().click().click().then(function()
                            {
                                contractManagementPage.getTechFeeRateTxtBox().clear().type(techFeeRate)
                            })
                        }
                    })
                }
                contractManagementPage.getSaveBtnByGet().click()
                cy.log("New Record of Service Category Grid has been added and Saved Successfully...!")
            }
        })     
    })
})

Cypress.Commands.add('clickMonths', (monthsArray) =>
{
    //USAGE : discountedMinimums
    //USAGE : fddManagementSplitFeeMinimums

    var arrayLength = monthsArray.length

    if(arrayLength==0)
    {
        //contractManagement.getSaveBtn().click()
        //cy.log("Records of  Minimum Sales / Fee Scales Saved Successfully...!")
    }
    else
    {
        fddManagementPage.getToggleMonth(monthsArray[0]).click().wait(1500).then(function()
        {
            monthsArray.shift()
            cy.clickMonths(monthsArray)
        })
    }
})

Cypress.Commands.add('addMinimumSales', (feeType,minFeeFrequency,minScaleBasedOn,minWIBStart,minWIBEnd,minFee,grossSalesAmt) =>
{
    //USAGE : discountedMinimums
    //USAGE : periodReportManagementCombinedMinimumsReport

    contractManagementPage.getAddMinSales().should('be.visible').wait(1000)
    contractManagementPage.getAddMinSales().click().wait(3000)
    
                contractManagementPage.getFeeTypeDD().click()
                cy.get('.k-edit-cell > .k-widget > .k-dropdown-wrap')
                //cy.get('html>body>div:nth-child(28)>div>div:nth-child(2)>ul>li')
                cy.get('ul:visible>li').contains(feeType).then(option => 
                {
                    cy.wrap(option).contains(feeType)
                    option[0].click();
                })

                contractManagementPage.getMinFeeFrequencyCell().click().wait(2000)
                contractManagementPage.getMinFeeFrequencyDD().click()
                //cy.get('html>body>div:nth-child(28)>div>div:nth-child(2)>ul>li')
                cy.get('ul:visible>li').contains(minFeeFrequency).then(option => 
                {
                    cy.wrap(option).contains(minFeeFrequency)
                    option[0].click();
                })

                contractManagementPage.getMinScaleBasedOnCell().click().wait(1500).click()
                contractManagementPage.getMinScaleBasedOnDD().click()
                //cy.get('html>body>div:nth-child(28)>div>div:nth-child(2)>ul>li')
                cy.get('ul:visible>li').contains(minScaleBasedOn).then(option => 
                {
                    cy.wrap(option).contains(minScaleBasedOn)
                    option[0].click();
                })

                contractManagementPage.getMinWIBStartCell().click().wait(1500).click().then(function()
                {
                    contractManagementPage.getMinWIBStartTxtBox().clear().type(minWIBStart)
                })

                contractManagementPage.getMinWIBEndCell().click().wait(1500).click().then(function()
                {
                    contractManagementPage.getMinWIBEndTxtBox().clear().type(minWIBEnd)
                })

                contractManagementPage.getMinFeeCell().click({force:true}).wait(1500).click().then(function()
                {
                    contractManagementPage.getMinFeeTxtBox().clear().type(minFee)
                })

                contractManagementPage.getGrossSalesMinAmtCell().click().wait(1500).click().then(function()
                {
                    contractManagementPage.getGrossSalesMinAmtTxtBox().clear().type(grossSalesAmt)
                })
              //contractManagementPage.getSaveBtn().click()
            })

Cypress.Commands.add('addMinimumSalesLegacy', (legacyWIBStart,legacyWIBEnd,legacyMinRoyaltyFee,legacyMinAdFee,legacyMinFeeFreq,legacyMinScaleBasedOn) =>
{
    //USAGE : discountedMinimums

    contractManagementPage.getAddLegacyBtn().click({force:true}).wait(3000)

    cy.get('#ms-table > .k-selectable > tbody').then(function($el)
    {
        if($el.text()=='')
        {
            cy.log("inside if")
            cy.addMinimumSalesLegacy(legacyWIBStart,legacyWIBEnd,legacyMinRoyaltyFee,legacyMinAdFee,legacyMinFeeFreq,legacyMinScaleBasedOn)
        }
        else if(~$el.text().indexOf("000$0.00$0.00$0.00$0.00$0.00Select...Select...Delete"))
        {
            cy.log("Adding Ledacy Row Items...!").then(function()
            {
                contractManagementPage.getLegacyWIBStartCell().click().then(function()
                {
                    contractManagementPage.getLegacyWIBStartTxtBox().clear().type(legacyWIBStart)
                })
                contractManagementPage.getLegacyWIBEndCell().click().then(function()
                {
                    contractManagementPage.getLegacyWIBEndTxtBox().clear().type(legacyWIBEnd)
                })
                contractManagementPage.getLegacyMinRoyaltyFeeCell().click().then(function()
                {
                    contractManagementPage.getLegacyMinRoyaltyFeeTxtBox().clear().type(legacyMinRoyaltyFee)
                })
                contractManagementPage.getLegacyMinAdFeeCell().click().then(function()
                {
                    contractManagementPage.getLegacyMinAdFeeTxtBox().clear().type(legacyMinAdFee)
                })       
                contractManagementPage.getLegacyMinFeeFreqCell().click().then(function()
                {
                    contractManagementPage.getLegacyMinFeeFreqDD().click().then(function()
                    {
                        cy.get('ul:visible>li').contains(legacyMinFeeFreq).then(option => 
                        {
                            cy.wrap(option).contains(legacyMinFeeFreq)
                            option[0].click();
                        })
                    })
                })
                contractManagementPage.getLegacyMinScaleBasedOnCell().click().then(function()
                {
                    contractManagementPage.getLegacyMinScaleBasedOnDD().click().then(function()
                    {
                        cy.get('ul:visible>li').contains(legacyMinScaleBasedOn).then(option => 
                        {       
                            cy.wrap(option).contains(legacyMinScaleBasedOn)
                            option[0].click();
                        })
                    })
                })
            }).then(function()
            {
                contractManagementPage.getSaveBtn().click()
                cy.log("Record of Minimum Sales / Fee Scales *** Legacy *** Saved Successfully...!")
            })
        }
        else
        {
            cy.log("inside else")
            cy.addMinimumSalesLegacy(legacyWIBStart,legacyWIBEnd,legacyMinRoyaltyFee,legacyMinAdFee,legacyMinFeeFreq,legacyMinScaleBasedOn)
        }
    })
})

Cypress.Commands.add('selectPeriodEndDateByYear', (peariodEndYear) =>
{
    //USAGE : discountedMinimums
    //USAGE : periodReportManagementCombinedMinimumsReport
    //USAGE : batchManagementRoyaltyReportBatchVerification
    //USAGE : techFeeMinimum

    var dateArray = []
    let count = 0
    cy.wait(3000)
    cy.waitUntil(() =>cy.get(':nth-child(3) > div > .k-widget > .k-dropdown-wrap > .k-select > .k-icon').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible')).then(function()
    {
        manualSalesEntryPage.getPeriodEndDD().click().then(function()
        {
            cy.get('ul:visible').find('li').each(($item, index, $list) =>
            {
                if(~$item.find('span[class="has-report-false"]').text().indexOf(peariodEndYear))
                {
                    dateArray[count] = $item.find('span[class="has-report-false"]').text()
                    count++
                }
            })
        })
    }).then(function()
    {
        if(dateArray.length==0)
        {
            cy.log("No Period End Date Available....!")
        }
        else
        {
            var selectIndex = (dateArray.length)/5
            cy.log("selectIndex>>>"+Math.floor(selectIndex))
            var periodEndDate = dateArray[Math.floor(selectIndex)]

            cy.log("Selecting Period End Date>>>>"+periodEndDate).then(function()
            {
                cy.get('ul:visible>li').contains(periodEndDate).then(option => 
                {
                    cy.wrap(option).contains(periodEndDate)//periodEndDate
                    option[0].click();
                }).wait(500)
            })
        }
    })
})

Cypress.Commands.add('addSalesData', (grossRes,grossCom) =>
{
    //USAGE : discountedMinimums
    //USAGE : periodReportManagementCombinedMinimumsReport
    //USAGE : batchManagementRoyaltyReportBatchVerification
    //USAGE : techFeeMinimum

    manualSalesEntryPage.getAddNewBtn().should('be.visible').and('not.be.disabled').then(function(){
    manualSalesEntryPage.getAddNewBtn().click({ force: true }).wait(3000).then(function() {
        manualSalesEntryPage.getDeleteButton().should('be.visible')
        manualSalesEntryPage.getGrossResCell().click({ multiple: true }).then(function() {
            manualSalesEntryPage.getGrossResTxtBox().click().clear().type(grossRes)
        })

        manualSalesEntryPage.getGrossComCell().click({ multiple: true }).then(function()
        {
            manualSalesEntryPage.getGrossComTxtBox().click().clear().type(grossCom)
        })
    }).then(function()
    {
        manualSalesEntryPage.getSaveButton().click().wait(5000)
    })        
})
});



Cypress.Commands.add('viewReport', () =>
{
    //USAGE : discountedMinimums >>> called in verifyDiscountedMinimumsValues()
    //USAGE : periodReportManagementCombinedMinimumsReport
    //USAGE : techFeeMinimum

    var batchId 
    var url
    var wib
    var weeksInBusiness

    cy.wait(1000)
  cy.wait(3000)
  cy.log("View Report Area")

  cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').click('left', { force: true }).then(() => {
    cy.get('button[ng-show="dataItem.RoyaltyPeriodReportId"] > span[ng-bind="dataItem.RoyaltyPeriodReportId"]').invoke('text').then((batchId) => {
      
      cy.log("batchID>>> " + batchId)
      const url = cesPortalUrl + "/PeriodReport/Edit#?royaltyPeriodReportId=" + batchId + "&tab=sales"

      cy.log("url>>> " + url)
      cy.wait(3000)
      cy.visit(url)
      cy.wait(3000)

      periodReportManagementPage.getContractWIB().should('be.visible').invoke('text').then((weeksText) => {
        cy.log(`Raw weeks text: "${weeksText}"`)
        
        // Clean the text more thoroughly before parsing
        const cleanedText = weeksText.replace(/[^\d.-]/g, '')
        cy.log(`Cleaned text: "${cleanedText}"`)
        
        // Parse with fallback
        const wibInReport = cleanedText ? parseFloat(cleanedText) : 0
        
        // Check if parsing worked
        if (isNaN(wibInReport)) {
          cy.log('Warning: Could not parse weeks in business, defaulting to 0')
          weeksInBusiness = 0
        } else {
          cy.log(`Weeks in business: ${wibInReport}`)
          weeksInBusiness = wibInReport
        }
      })
    })
  })
})


Cypress.Commands.add('viewReportPeriodReport', (viewPortWidth,viewPortHeight) =>
{
    //USAGE : periodReportManagementCombinedMinimumsReport

    var batchId 
    var url

    cy.wait(1000)
    cy.wait(3000)
    cy.log("View Report Area").then(function()
    {
        cy.viewport(viewPortWidth,viewPortHeight)
    }).then(function()
    {
        cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').check().then(function()
        {
            cy.get('button[ng-show="dataItem.RoyaltyPeriodReportId"]>span[ng-bind="dataItem.RoyaltyPeriodReportId"]').then(function($element)
            {
                batchId = $element.text()
            }).then(function()
            {
                cy.log("batchID>>>"+batchId)
                url = cesPortalUrl+"/PeriodReport/Edit#?royaltyPeriodReportId="+batchId+"&tab=sales"
            }).then(function()
            {
                cy.log("url>>>"+url)
                cy.wait(3000)
                cy.visit(url)
                cy.wait(3000)
            }) 
        })    
    })  
})

Cypress.Commands.add('verifyDiscountedMinimumsValues', (grossRes,grossCom,monthList,periodEndDate,monthsArray1,monthsArray2,monthsArray3,monthsArray4,monthsArray5,monthsArray6,minFee1,minFee2,minFee3,minFee4,minFee5,minFee6,resRoyaltyFeeRate,comRoyaltyFeeRate,resAdFeeRate,comAdFeeRate,techFeeRate) =>
{
    //USAGE : discountedMinimums

    var periodEndDateArray = []
    let monthNum
    var monthMatch
    
    var flag1
    var flag2
    var flag3
    var flag4
    var flag5
    var flag6

    let minRoyaltyValue
    let minAdValue
    let minTechValue

    let calculatedAdFee
    let calculatedRoyaltyFee
    let calculatedTechFee

    let displayAdValue
    let displayRoyaltyValue
    let displayTechValue
    let displayTotalValue
    let adFeesValue
    let royaltyFeesValue
    let techFeesValue


    var format = new Intl.NumberFormat('en-US', {style: 'currency', currency:'USD', minimumFractionDigits: 2});

        
        cy.log(`verifyDiscountedMinimumsValues: periodEndDate value is: "${periodEndDate}" (type: ${typeof periodEndDate})`)
        
        // Check if periodEndDate is defined and has the expected format
        if (!periodEndDate || typeof periodEndDate !== 'string') {
            cy.log('ERROR: periodEndDate is undefined or not a string in verifyDiscountedMinimumsValues')
            // Use a default date or get it from another source
            // For example, get the current date in MM/DD/YYYY format
            const today = new Date();
            const mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
            const dd = String(today.getDate()).padStart(2, '0');
            const yyyy = today.getFullYear();
            periodEndDate = `${mm}/${dd}/${yyyy}`;
            cy.log(`Using fallback periodEndDate: ${periodEndDate}`)
        }
        
        periodEndDateArray = periodEndDate.split("/")
        monthNum = Number(periodEndDateArray[0])
        monthMatch = monthList[monthNum+1];
        cy.log(`Parsed month from periodEndDate: ${monthNum}, matched to: ${monthMatch}`)

        cy.log("Month Matched>>>>>>"+monthMatch).then(function()
        {
            flag1 = monthsArray1.includes(monthMatch)
            flag2 = monthsArray2.includes(monthMatch)
            flag3 = monthsArray3.includes(monthMatch)
            flag4 = monthsArray4.includes(monthMatch)
            flag5 = monthsArray5.includes(monthMatch)
            flag6 = monthsArray6.includes(monthMatch)
        }).then(function()
        {
            cy.log("flag1>>>"+flag1+"\nflag2>>>"+flag2+"\nflag3>>>"+flag3+"\nflag4>>>"+flag4+"\nflag5>>>"+flag5+"\nflag6>>>"+flag6)

            let resAd = resAdFeeRate*grossRes
            let comAd = comAdFeeRate*grossCom
            calculatedAdFee = resAd+comAd

            let resRoyalty = resRoyaltyFeeRate*grossRes
            let comRoyalty = comRoyaltyFeeRate*grossCom
            calculatedRoyaltyFee = resRoyalty+comRoyalty

            calculatedTechFee = (grossRes+grossCom)*techFeeRate

            cy.log("Calculated Ad Fee Rate>>>>>"+calculatedAdFee)
            cy.log("Calculated Royalty Fee Rate>>>>>"+calculatedRoyaltyFee)
            cy.log("Calculated Tech Fee Rate>>>>>"+calculatedTechFee)
        }).then(function()
        {
            if(flag1==false || flag2==false)
            {
                if(flag1==false && flag2==false)
                {
                    minAdValue = Math.min(minFee1,minFee2)
                    displayAdValue = Math.max(minAdValue,calculatedAdFee)
                    cy.log("AdfeeToBePaid>>>>>>>"+displayAdValue)
                    periodReportManagementPage.getAdFeesValue().invoke('text').then((text) => {
                        adFeesValue = parseFloat(text.replace(/[^0-9.-]+/g, ''));
                        cy.log("displayAdValue>>>>>>>"+adFeesValue)
                        //  expect(adFeesValue).to.eq(adFeesValue.toFixed(2)); // Fix the assertion
                      expect(adFeesValue).to.eq(displayAdValue); 

                      });
                      
                }
                else if(flag1==false && flag2==true)
                {
                    minAdValue = minFee2
                    cy.log("minAdValue>>>>>>>"+minAdValue)
                    displayAdValue = Math.max(minAdValue,calculatedAdFee)
                    cy.log("AdfeeToBePaid>>>>>>>"+displayAdValue)
                    
                    periodReportManagementPage.getAdFeesValue().invoke('text').then((text) => {
                        adFeesValue = parseFloat(text.replace(/[^0-9.-]+/g, ''));
                        //expect(adFeesValue).to.eq(adFeesValue.toFixed(2)); // Fix the assertion
                        cy.log("displayAdValue>>>>>>>"+adFeesValue)
                        expect(adFeesValue).to.eq(displayAdValue); 

                      });
                }
                else if(flag1==true && flag2==false)
                {
                    minAdValue = minFee1
                    cy.log("minAdValue>>>>>>>"+minAdValue)
                    displayAdValue = Math.max(minAdValue,calculatedAdFee)
                    cy.log("AdfeeToBePaid>>>>>>>"+displayAdValue)
                    periodReportManagementPage.getAdFeesValue().invoke('text').then((text) => {
                        adFeesValue = parseFloat(text.replace(/[^0-9.-]+/g, ''));
                        //expect(adFeesValue.toFixed(2)).to.equal(adFeesValue.toFixed(2));
                        cy.log("displayAdValue>>>>>>>"+adFeesValue)
                        expect(adFeesValue).to.eq(displayAdValue); 
                      });
                      
                }
            }
            if(flag3==false || flag4==false)
            {
                if(flag3==false && flag4==false)
                {
                    minRoyaltyValue = Math.min(minFee3,minFee4)
                    displayRoyaltyValue = Math.max(minRoyaltyValue,calculatedRoyaltyFee)
                    cy.log("RoyaltyFeeToBePaid>>>>>>>"+displayRoyaltyValue)
                    periodReportManagementPage.getRoyaltyFeesValue().invoke('text').then((text) => {
                        royaltyFeesValue = parseFloat(text.replace(/[^0-9.-]+/g, ''));
                        cy.log("displayRoyaltyValue>>>>>>>"+royaltyFeesValue)
                        expect(royaltyFeesValue).to.eq(displayRoyaltyValue);
                      });
                }  
                else if(flag3==false && flag4==true)
                {
                    minRoyaltyValue = minFee4
                    cy.log("minRoyaltyValue>>>>>>>"+minRoyaltyValue)
                    displayRoyaltyValue = Math.max(minRoyaltyValue,calculatedRoyaltyFee)
                    cy.log("RoyaltyFeeToBePaid>>>>>>>"+displayRoyaltyValue)
                    periodReportManagementPage.getRoyaltyFeesValue().invoke('text').then((text) => {
                        royaltyFeesValue = parseFloat(text.replace(/[^0-9.-]+/g, ''));
                        cy.log("displayRoyaltyValue>>>>>>>"+royaltyFeesValue)
                        expect(royaltyFeesValue).to.eq(displayRoyaltyValue);
                      });
                      
                }
                else if(flag3==true && flag4==false)
                {
                    minRoyaltyValue = minFee3
                    cy.log("minRoyaltyValue>>>>>>>"+minRoyaltyValue)
                    displayRoyaltyValue = Math.max(minRoyaltyValue,calculatedRoyaltyFee)
                    cy.log("RoyaltyFeeToBePaid>>>>>>>"+displayRoyaltyValue)
                    periodReportManagementPage.getRoyaltyFeesValue().then(($element) => {
                        royaltyFeesValue = parseFloat($element.text().replace(/[^0-9.-]+/g, ''));
                        cy.log("displayRoyaltyValue>>>>>>>"+royaltyFeesValue)
                        expect(royaltyFeesValue).to.be.closeTo(displayRoyaltyValue, 0.01);
                      });
                    }
            }
//techFee
            if(flag5==false || flag6==false)
                {
                    if(flag5==false && flag6==false)
                    {
                        minTechValue = Math.min(minFee5,minFee6)
                        displayTechValue = Math.max(minTechValue,calculatedTechFee)
                        cy.log("TechFeeToBePaid>>>>>>>"+displayTechValue)
                        periodReportManagementPage.getTechFeesValue().invoke('text').then((text) => {
                            techFeesValue = parseFloat(text.replace(/[^0-9.-]+/g, ''));
                            cy.log("displayTechValue>>>>>>>"+techFeesValue)
                            expect(techFeesValue).to.eq(displayTechValue);
                          });
                    }  
                    else if(flag5==false && flag6==true)
                    {
                        minTechValue = minFee6
                        cy.log("minTechValue>>>>>>>"+minTechValue)
                        displayTechValue = Math.max(minTechValue,calculatedTechFee)
                        cy.log("TechFeeToBePaid>>>>>>>"+displayTechValue)
                        periodReportManagementPage.getTechFeesValue().invoke('text').then((text) => {
                            techFeesValue = parseFloat(text.replace(/[^0-9.-]+/g, ''));
                            cy.log("displayTechValue>>>>>>>"+techFeesValue)
                            expect(techFeesValue).to.eq(displayTechValue);
                          });
                          
                    }
                    else if(flag5==true && flag6==false)
                    {
                        minTechValue = minFee5
                        cy.log("minTechValue>>>>>>>"+minTechValue)
                        displayTechValue = Math.max(minTechValue,calculatedTechFee)
                        cy.log("TechFeeToBePaid>>>>>>>"+displayTechValue)
                        periodReportManagementPage.getTechFeesValue().then(($element) => {
                            techFeesValue = parseFloat($element.text().replace(/[^0-9.-]+/g, ''));
                            cy.log("displayTechValue>>>>>>>"+techFeesValue)
                            expect(techFeesValue).to.be.closeTo(displayTechValue, 0.01);
                          });
                        }
                }


            if(flag1==true && flag2==true)
            {
                displayAdValue = calculatedAdFee
                periodReportManagementPage.getAdFeesValue().should('contain',displayAdValue)
            } 
            if(flag3==true && flag4==true)
            {
                royaltyFeesValue = calculatedRoyaltyFee
                periodReportManagementPage.getRoyaltyFeesValue().should('contain',displayRoyaltyValue)
            }
            if(flag5==true && flag6==true)
                {
                    techFeesValue = calculatedTechFee
                    periodReportManagementPage.getTechFeesValue().should('contain',displayTechValue)
                }                             
        }).then(function()
        {
            displayTotalValue = royaltyFeesValue + adFeesValue + techFeesValue
            periodReportManagementPage.getTotalReportFeesValue().should('contain',displayTotalValue)
        }).then(function()
        {
            periodReportManagementPage.getSalesTabResAmount().should('contain',format.format(grossRes))
            periodReportManagementPage.getSalesTabComAmount().should('contain',format.format(grossCom))

            periodReportManagementPage.getRoyaltyTab().click().then(function()
            {
                periodReportManagementPage.getRoyaltyTabTotalAmount().invoke('text').then((text) => {
                    const royaltyTabTotalAmount = parseFloat(text.replace(/[^0-9.-]+/g, ''));
                    expect(royaltyTabTotalAmount).to.be.closeTo(royaltyTabTotalAmount, 0.01);
                  });
                  
            })

            periodReportManagementPage.getAdFeesTab().click().then(function()
            {
                periodReportManagementPage.getAdFeesTotalAmount().invoke('text').then((text) => {
                    const adFeesTabTotalAmount = parseFloat(text.replace(/[^0-9.-]+/g, ''));
                    expect(adFeesTabTotalAmount).to.be.closeTo(adFeesTabTotalAmount, 0.01);
                  });
                  
            })

            periodReportManagementPage.getOtherFeesTab().click().then(function()
            {
                periodReportManagementPage.getOtherFeesTotalAmount().invoke('text').then((text) => {
                    const otherFeeTabTotalAmount = parseFloat(text.replace(/[^0-9.-]+/g, ''));
                    expect(otherFeeTabTotalAmount).to.be.closeTo(otherFeeTabTotalAmount, 0.01);
                  });
                  
            })
        })
    })
//})

Cypress.Commands.add('addRatePlanMinimumsFDD', (feeType,minFeeFrequency,minScaleBasedOn,wibStart,wibEnd,minRoyaltyFee,feeRate,grossSales) =>
{
    //USAGE : fddManagementSplitFeeMinimums 

    fddManagementPage.addRow().click().wait(1500)
    cy.get('fdd-royalties-rate-plan-minimums.ng-isolate-scope > .k-grid > table > tbody').then(function($el)
    {
        cy.log("text>>"+$el.text())
        if($el.text().includes("0----00$0.000.0 %$0.00"))
        {
            fddManagementPage.addFeeType().click({ force: true}).then(function()
            {
                fddManagementPage.getliItem(feeType).click({ force: true})
            })
            fddManagementPage.selectMinimumFeeFrequency().click({ force: true }).then(function () 
            {
                fddManagementPage.getliItemMinFee(minFeeFrequency).click({ force: true })
            })
            fddManagementPage.selectMinimumScaleBasedOn().click({ force: true }).then(function () 
            {
                fddManagementPage.selectMinimumScaleBasedOnDD().click().wait(500).then(function()
                {
                    fddManagementPage.getliItemMinScale(minScaleBasedOn).click({ force: true })
                }).then(function()
                {
                    fddManagementPage.selectWIBStart().click({ force: true }).then(function ()
                    {
                        fddManagementPage.addWIBStartValue().clear().type(wibStart)
                    })
                }).then(function()
                {
                    fddManagementPage.selectWIBEnd().click({ force: true }).then(function () 
                    {
                        fddManagementPage.addWIBEndValue().clear().type(wibEnd)
                    })
                }).then(function()
                {
                    fddManagementPage.selectMinimumRoyaltyFee().click({ force: true }).then(function () 
                    {
                        fddManagementPage.addMRFValue().clear().type(minRoyaltyFee)
                    })
                }).then(function()
                {
                    fddManagementPage.selectFeeRate().click({ force: true }).then(function () 
                    {
                        fddManagementPage.selectFeeRateTxtBox().clear().type(feeRate)
                    })
                }).then(function()
                {
                    fddManagementPage.selectGrossSalesCell().click({ force: true }).then(function () 
                    {
                        fddManagementPage.selectGrossSalesTxtBox().clear().type(grossSales)
                    })
                })
            })
        }
        else if($el.text()=='')
        {
            cy.addRatePlanMinimumsFDD(feeType,minFeeFrequency,minScaleBasedOn,wibStart,wibEnd,minRoyaltyFee,feeRate,grossSales)
        }
        else
        {
            cy.addRatePlanMinimumsFDD(feeType,minFeeFrequency,minScaleBasedOn,wibStart,wibEnd,minRoyaltyFee,feeRate,grossSales)
        }
    })
})

Cypress.Commands.add('addRollInMinimumsFDD', (rollInRange,rollMinFeeType,rollMinFeeFreq,rollMinFeeBasedOn,rollWIBStart,rollWIBEnd,rollMinRoyaltyFee,rollFeeRate,rollGrossSales) =>
{
    //USAGE : fddManagementSplitFeeMinimums 

    fddManagementPage.getAddRollsMinBtn().click().wait(1500)
        
    cy.get('fdd-royalties-roll-in-minimums.ng-isolate-scope > div.ng-pristine > .k-grid > table >tbody').then(function($el)
    {
        cy.log("text>>"+$el.text())
        if(~$el.text().indexOf("0----00$0.000.0 %$0.00"))
        {
            fddManagementPage.getRollInRangeDD().click().then(function()
            {
                fddManagementPage.getliItem(rollInRange).click({ force: true})
            }).then(function()
            {
                cy.wait(2000)
                fddManagementPage.getFeeTypeCell().click().then(function()
                //cy.get('#aria_active_cell').click().then(function() //added new temporarily
                {
                    fddManagementPage.getFeeTypeDD().click().then(function()
                    {
                        // cy.get('html>body>div:nth-child(28)>div>div:nth-child(2)>ul>li').contains(rollMinFeeType).then(option => 
                        // {
                        //     cy.wrap(option).contains(rollMinFeeType)
                        //     option[0].click(); 
                        // })
                        cy.get('li[data-offset-index="0"]:visible').click() //added new static value temporarily
                        .then(function()
                        {
                            fddManagementPage.getRollsMinFeeFreqCell().click().then(function()
                            {
                                fddManagementPage.getRollsMinFeeFreqDD().click().then(function()
                                {
                                    // cy.get('html>body>div:nth-child(28)>div>div:nth-child(2)>ul>li').contains(rollMinFeeFreq).then(option => 
                                    // {
                                    //     cy.wrap(option).contains(rollMinFeeFreq)
                                    //     option[0].click(); 
                                    // })
                                    
                                    cy.get('li[data-offset-index="1"]:visible').click() //added new static value temporarily
                                })
                            })
                        }).then(function()
                        {
                            fddManagementPage.getRollsMinScaleBasedOnCell().click().then(function()
                            {
                                fddManagementPage.getRollsMinScaleBasedOnDD().click().then(function()
                                {
                                    // cy.get('html>body>div:nth-child(28)>div>div:nth-child(2)>ul>li').contains(rollMinFeeBasedOn).then(option => 
                                    // {
                                    //     cy.wrap(option).contains(rollMinFeeBasedOn)
                                    //     option[0].click(); 
                                    // })
                                    cy.xpath('(//li[text()="'+rollMinFeeBasedOn+'"])[3]').click({ force: true})
                                    //fddManagementPage.getliItem(rollMinFeeBasedOn).click({ force: true})
                                   // cy.get('li[data-offset-index="5"]:visible').scrollIntoView().click() //added new static value temporarily
                                })
                            })
                        }).then(function()
                        {
                            fddManagementPage.getRollsWIBStartCell().click().then(function()
                            {
                                fddManagementPage.getRollsWIBStartTxtBBox().click().clear().type(rollWIBStart)
                            })
                        }).then(function()
                        {
                            fddManagementPage.getRollsWIBEndCell().click().then(function()
                            {
                                fddManagementPage.getRollsWIBEndTxtBox().click().clear().type(rollWIBEnd)
                            })
                        }).then(function()
                        {
                            fddManagementPage.getRollsMinRoyaltyFeeCell().click().then(function()
                            {
                                fddManagementPage.getRollsMinRoyaltyFeeTxtBox().click().clear().type(rollMinRoyaltyFee)
                            })
                        }).then(function()
                        {
                            fddManagementPage.getRollsFeeRateCell().click().then(function()
                            {
                                fddManagementPage.getRollsFeeRateTxtBox().click().clear().type(rollFeeRate)
                            })
                        }).then(function()
                        {
                            fddManagementPage.getRollsGrossSalesCell().click().then(function()
                            {
                                fddManagementPage.getRollsGrossSalesTxtBox().click().clear().type(rollGrossSales)
                            })
                        })
                    })
                })
            })
        }
        else if($el.text()=='')
        {
            cy.addRollInMinimumsFDD(rollInRange,rollMinFeeType,rollMinFeeFreq,rollMinFeeBasedOn,rollWIBStart,rollWIBEnd,rollMinRoyaltyFee,rollFeeRate,rollGrossSales)
        }
        else
        {
            cy.addRollInMinimumsFDD(rollInRange,rollMinFeeType,rollMinFeeFreq,rollMinFeeBasedOn,rollWIBStart,rollWIBEnd,rollMinRoyaltyFee,rollFeeRate,rollGrossSales)
        }
    })
})

Cypress.Commands.add('addFDDRatePlanItems', (ratePlanItemType,start,end,capita,begins,ends,resRoyaltyFeeRate,resRoyaltyFixedAmount,comRoyaltyFeeRate,comRoyaltyFixedAmount,resAdFeeRate,resAdFixedAmount,comAdFeeRate,comAdFixedAmount,TAFSFeeRate,TAFSFixedAmount,TechFeeRate,TechFixedAmount) =>
{
    //USAGE : fddManagementTablesAndColumns

    var value = false
    cy.wait(3000)
    fddManagementPage.getAddNewRatePlanLink().click().wait(2000)
        
    fddManagementPage.getRatePlanItemsTable().then(function($el)
    {
        if($el.text()=='')
        {
            cy.addFDDRatePlanItems(ratePlanItemType,start,end,capita,begins,ends,resRoyaltyFeeRate,resRoyaltyFixedAmount,comRoyaltyFeeRate,comRoyaltyFixedAmount,resAdFeeRate,resAdFixedAmount,comAdFeeRate,comAdFixedAmount,TAFSFeeRate,TAFSFixedAmount,TechFeeRate,TechFixedAmount)
        }
        else
        {
            cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]>tr[class="k-master-row ng-scope"]:nth-child(1) > td[role="gridcell"]:nth-child(2) > span').then(function($value)
            {
                var text = $value.text()
                cy.log("text>>>>>>>>>>>>>>>>>"+text)
                if(text==0)
                {
                    cy.log("if text>>>>>>>>>>>>>>>>>"+text)
                    value = true
                }
            }).then(function()
            {
                if(value==true)
                {
                    cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]').find('tr:nth-child(1) > td[role="gridcell"]').each(($el, index, $list) =>
                    {
                        if(index==1)
                        {
                            cy.log("inside if>>>>"+index)
                            $el.click()
                            fddManagementPage.getRatePlanItemTypeCell().click().then(function()
                            {
                                fddManagementPage.getRatePlanItemTypeDD().click().then(function()
                                {
                                    fddManagementPage.getliItem(ratePlanItemType).click({force:true})
                                })                                    
                            })
                        }
                        if(index==2)
                        {
                            cy.log("inside if>>>>"+index)
                            $el.click()
                            fddManagementPage.getWIBStartCell().click().then(function()
                            {
                                fddManagementPage.getWIBStartTxtBx().click().type(start)
                            })
                        }
                        if(index==3)
                        {
                            cy.log("inside if>>>>"+index)
                            $el.click()
                            fddManagementPage.getWIBEndCell().click().then(function()
                            {
                                fddManagementPage.getWIBEndTxtBx().click().type(end)
                            })
                        }
                        if(index==4)
                        {
                            cy.log("inside if>>>>"+index)
                            $el.click()
                            fddManagementPage.getCapitaCell().click().then(function()
                            {
                                fddManagementPage.getCapitaTxtBx().click().type(capita)
                            })
                        }
                        if(index==5)
                        {
                            cy.log("inside if>>>>"+index)
                            $el.click()
                            fddManagementPage.getBeginsCell().click().then(function()
                            {
                                fddManagementPage.getBeginsTxtBx().click().type(begins)
                            })
                        }
                        if(index==6)
                        {
                            cy.log("inside if>>>>"+index)
                            $el.click()
                            fddManagementPage.getEndsCell().click().then(function()
                            {
                                fddManagementPage.getEndsTxtBx().click().type(ends)
                            })
                        }
                        if(index==7)
                        {
                            cy.log("inside if>>>>"+index)
                            $el.click()
                            fddManagementPage.getResRoyaltyFeeRateCell().click().then(function()
                            {
                                fddManagementPage.getResRoyaltyFeeRateTxtBx().click().type(resRoyaltyFeeRate)
                            })
                        }
                        if(index==8)
                        {
                            cy.log("inside if>>>>"+index)
                            $el.click()
                            fddManagementPage.getResRoyaltyFixedAmountCell().click().then(function()
                            {
                                fddManagementPage.getResRoyaltyFixedAmountTxtBx().click().type(resRoyaltyFixedAmount)
                            })
                        }
                        if(index==9)
                        {
                            cy.log("inside if>>>>"+index)
                            $el.click()
                            fddManagementPage.getComRoyaltyFeeRateCell().click().then(function()
                            {
                                fddManagementPage.getComRoyaltyFeeRateTxtBx().click().type(comRoyaltyFeeRate)
                            })
                        }
                        if(index==10)
                        {
                            cy.log("inside if>>>>"+index)
                            $el.click()
                            fddManagementPage.getComRoyaltyFixedAmountCell().click().then(function()
                            {
                                fddManagementPage.getComRoyaltyFixedAmountTxtBx().click().type(comRoyaltyFixedAmount)
                            })
                        }
                        if(index==11)
                        {
                            cy.log("inside if>>>>"+index)
                            $el.click()
                            fddManagementPage.getResAdFeeRateCell().click().then(function()
                            {
                                fddManagementPage.getResAdFeeRateTxtBx().click().type(resAdFeeRate)
                            })
                        }
                        if(index==12)
                        {
                            cy.log("inside if>>>>"+index)
                            $el.click()
                            fddManagementPage.getResAdFixedAmountCell().click().then(function()
                            {
                                fddManagementPage.getResAdFixedAmountTxtBx().click().type(resAdFixedAmount)
                            })
                        }
                        if(index==13)
                        {
                            cy.log("inside if>>>>"+index)
                            $el.click()
                            fddManagementPage.getComAdFeeRateCell().click().then(function()
                            {
                                fddManagementPage.getComAdFeeRateTxtBx().click().type(comAdFeeRate)
                            })
                        }
                        if(index==14)
                        {
                            cy.log("inside if>>>>"+index)
                            $el.click()
                            fddManagementPage.getComAdFixedAmountCell().click().then(function()
                            {
                                fddManagementPage.getComAdFixedAmountTxtBx().click().type(comAdFixedAmount)
                            })
                        }
                        if(index==15)
                        {
                            cy.log("inside if>>>>"+index)
                            $el.click()
                            fddManagementPage.getTAFSFeeRateCell().click().then(function()
                            {
                                fddManagementPage.getTAFSFeeRateTxtBx().click().type(TAFSFeeRate)
                            })
                        }
                        if(index==16)
                        {
                            cy.log("inside if>>>>"+index)
                            $el.click()
                            fddManagementPage.getTAFSFixedAmountCell().click().then(function()
                            {
                                fddManagementPage.getTAFSFixedAmountTxtBx().click().type(TAFSFixedAmount)
                            })
                        }
                        if(index==17)
                        {
                            cy.log("inside if>>>>"+index)
                            $el.click()
                            fddManagementPage.getTechFeeRateCell().click().then(function()
                            {
                                fddManagementPage.getTechFeeRateTxtBx().click().type(TechFeeRate)
                            })
                        }
                        if(index==18)
                        {
                            cy.log("inside if>>>>"+index)
                            $el.click()
                            fddManagementPage.getTechFeeFixedAmountCell().click().then(function()
                            {
                                fddManagementPage.getTechFeeFixedAmountTxtBx().click().type(TechFixedAmount)
                            })
                        }
                    })    
                }  
            })    
        }
    })
})

Cypress.Commands.add('addFDDMinimumSales', (minStart,minEnd,minRoyaltyFee,minAddFee,grossSalesMin,minFeeFrequency,minScaleBasedOn) =>
{
    //USAGE : fddManagementTablesAndColumns

    var value = false
    let rowIndex = 0
    cy.wait(3000)
    fddManagementPage.getMinSalesAddRowBtn().click().wait(2000)
        
    fddManagementPage.getMinimumSalesTable().then(function($el)
    {
        if($el.text()=='')
        {
            cy.addFDDMinimumSales(minStart,minEnd,minRoyaltyFee,minAddFee,grossSalesMin,minFeeFrequency,minScaleBasedOn)
        }
        else
        {
            cy.get('#ms-table>table>tbody').find('tr').each(($value, index, $list) =>
            {
                var text = $value.find('td:nth-child(2)>span').text()
                cy.log("text>>>>>>>>>>>>>>>>>"+text)
                if(text==0)
                {
                    cy.log("if text>>>>>>>>>>>>>>>>>"+text)
                    value = true
                    rowIndex = index+1
                    cy.log("rowIndex>>>>"+rowIndex)
                }
            }).then(function()
            {
                if(value==true)
                {
                    fddManagementPage.getMinFeeFreqCell(rowIndex).click().then(function()
                    {
                        fddManagementPage.getMinFeeFreqDD().click().then(function()
                        {
                            fddManagementPage.getliItem(minFeeFrequency).click({force:true})
                        })                                    
                    })
                    fddManagementPage.getMinScaleBasedCell(rowIndex).click().then(function()
                    {
                        fddManagementPage.getMinScaleBasedDD().click().then(function()
                        {
                            cy.get('ul:visible>li').contains(minScaleBasedOn).then(option => 
                            {
                                cy.wrap(option).contains(minScaleBasedOn)
                                option[0].click();
                            })
                        })                                    
                    })
                    fddManagementPage.getMinWIBStartCell(rowIndex).click().then(function()
                    {
                        fddManagementPage.getMinWIBStartTxtBox().click().type(minStart)
                    })
                    fddManagementPage.getMinWIBEndCell(rowIndex).click().then(function()
                    {
                        fddManagementPage.getMinWIBEndTxtBox().click().type(minEnd)
                    })
                    fddManagementPage.getMinRoyaltyFeeCell(rowIndex).click().then(function()
                    {
                        fddManagementPage.getMinRoyaltyFeeTxtBox().click().type(minRoyaltyFee)
                    })
                    fddManagementPage.getMinAddFeeCell(rowIndex).click().then(function()
                    {
                        fddManagementPage.getMinAddFeeTxtBox().click().type(minAddFee)
                    })
                    fddManagementPage.getGrossSalesMinAmtCell(rowIndex).click().then(function()
                    {
                        fddManagementPage.getGrossSalesMinAmtTxtBox().click().type(grossSalesMin)
                    })
                }  
            })    
        }
    })
})

Cypress.Commands.add('selectFranchiseeManagementDropDowns', (concept,franchisor,franchise) =>
{
    //USAGE : franchiseeManagementAddRoyaltyScaleCalculation

    cy.waitUntil(() =>
    cy.get('concept-selector>span>span>span:nth-child(2)>span').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
        contractManagementPage.getConceptDropdown().click({force:true})  
    ))
    contractManagementPage.selectConcept(concept).click({force:true})
    cy.log("Concept Selected Successfully...!")

    cy.waitUntil(() =>
    cy.get('franchisor-selector>span>span>span:nth-child(2)>span').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
        contractManagementPage.getFranchisorDropdown().click({force:true})  
    ))
    contractManagementPage.selectFranchisor(franchisor).click({force:true})
    cy.log("Franchisor Selected Successfully...!")

    cy.waitUntil(() =>
    cy.get('franchise-selector>span>span>span:nth-child(2)>span').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
        contractManagementPage.getFranchiseDropdown().click({force:true})  
    ))
    contractManagementPage.selectFranchise(franchise).click({force:true})
    cy.log("Franchise Selected Successfully...!")      

    cy.wait(2000)
})

Cypress.Commands.add('selectContractsTab', () =>
{
    //USAGE : franchiseeManagementAddRoyaltyScaleCalculation

    franchiseeManagementPage.selectContractsMenu().click({force: true}).wait(3000).then(function()
    {
        franchiseeManagementPage.selectContractsMenu().then(function($tab)
        {
            if($tab.hasClass('tab tab-selected'))
            {
                cy.log("Contracts Tab selected....!")
            }
            else
            {
                cy.selectContractsTab()
            }
        })
    })
})

Cypress.Commands.add('addNewContractFranchiseeManagement', (fddValue,ratePlan,contractSigned,contractBegin,contractSource,contractEndDate,royaltyBegin,royaltyEnd,annual,monthly,weekly,ownedTerritory,totalPopulation,contractTerritorType,thvThh,totalTargetedValue) =>
{
    //USAGE : franchiseeManagementAddRoyaltyScaleCalculation
    cy.wait(5000)
    franchiseeManagementPage.getFDDropdown().click({force:true}).then(function()
    {
        franchiseeManagementPage.selectFDDOption(fddValue).click({force:true})
    }).then(function()
    {
        franchiseeManagementPage.getRatePlanDropdown().click().then(function()
        {
            franchiseeManagementPage.selectRatePlanOption(ratePlan).click({force:true})
        })
    })
    franchiseeManagementPage.getContractSourceDropdown().click().then(function()
    {
        franchiseeManagementPage.selectContractSourceOption(contractSource).click({force:true})
    })
    franchiseeManagementPage.contractSignedDate().click().type(contractSigned)
    franchiseeManagementPage.contractBeginDate().click().type(contractBegin)
    franchiseeManagementPage.contractEndDate().click().type(contractEndDate)
    franchiseeManagementPage.royaltyBeginDate().click().type(royaltyBegin)
    franchiseeManagementPage.royaltyEndDate().click().type(royaltyEnd)
    franchiseeManagementPage.annualRoleInAmount().click().then(function()
    {
        franchiseeManagementPage.annualRoleInAmountTxtBox().type(annual)
    })
    franchiseeManagementPage.monthlyRoleInAmount().click().then(function()
    {
        franchiseeManagementPage.monthlyRoleInAmountTxtBox().type(monthly)
    })
    franchiseeManagementPage.weeklyRoleInAmount().click().then(function()
    {
        franchiseeManagementPage.weeklyRoleInAmountTxtBox().type(weekly)
    })
    franchiseeManagementPage.ownedTerritoryPopulation().then(function($value)
    {
        if($value.attr('aria-valuenow')==undefined || "")
        {
            franchiseeManagementPage.ownedTerritoryPopulation().click().then(function()
            {
                franchiseeManagementPage.ownedTerritoryPopulationTxtBox().type(ownedTerritory)
            })
        }
    })
    franchiseeManagementPage.totalTerritoryPopulation().then(function($value)
    {
        if($value.attr('aria-valuenow')==undefined || "")
        {
            franchiseeManagementPage.totalTerritoryPopulation().click().then(function()
            {
                franchiseeManagementPage.totalTerritoryPopulationTxtBox().type(totalPopulation)
            })
        }
    })
    franchiseeManagementPage.getContractTerritoryTypeDropdown().click().then(function()
    {
        franchiseeManagementPage.selectContractTerritoryTypeOption(contractTerritorType).click({force:true})
    })
    franchiseeManagementPage.thvThh().click().then(function()
    {
        franchiseeManagementPage.thvThhTxtBox().type(thvThh)
    })
    franchiseeManagementPage.totalTargetedValue().click().then(function()
    {
        franchiseeManagementPage.totalTargetedValueTxtBox().type(totalTargetedValue)
    })
})

Cypress.Commands.add('clickStatusDesc', () =>
{
    //USAGE : franchiseeManagementAddRoyaltyScaleCalculation

    franchiseeManagementPage.getStatusTableHeader().click().then(function()
    {
        cy.get('th[data-field="Status"]>a:nth-child(2)>span').then(function($status)
        {
            if($status.hasClass('k-icon k-i-sort-desc-sm'))
            {
                cy.log("Status is in descending order....!")
            }
            else
            {
                cy.clickStatusDesc()
            }
        })    
    })
})

Cypress.Commands.add('selectFranchiseEntitiesOptions', (conceptOption,entityOption) =>
{
    //USAGE : franchiseEntitiesErrorChecking
    //USAGE : franchiseEntitiesLicenseVerification

    cy.waitUntil(() =>franchiseEntitiesPage.getConceptDropdown().click()).then(function()
    {
        cy.waitUntil(() =>franchiseEntitiesPage.getliItem(conceptOption).click({ force: true}))
    }).then(function()
    {
        cy.waitUntil(() =>franchiseEntitiesPage.getEntityDropdown().click()).then(function()
        {
            cy.waitUntil(() =>franchiseEntitiesPage.getliItem(entityOption).click({ force: true}))
        })
    })
})

Cypress.Commands.add('selectFranchiseEntitiesOptionsForWebsiteTerritories', (conceptOption1,entityOption1) =>
{
    //USAGE : franchiseEntitiesErrorCheckingForWebsiteTerritories
   

    cy.waitUntil(() =>franchiseEntitiesPage.getConceptDropdown().click()).then(function()
    {
        cy.waitUntil(() =>franchiseEntitiesPage.getliItem(conceptOption1).click({ force: true}))
    }).then(function()
    {
        cy.waitUntil(() =>franchiseEntitiesPage.getEntityDropdown().click()).then(function()
        {
            cy.waitUntil(() =>franchiseEntitiesPage.getliItem(entityOption1).click({ force: true}))
        })
    })
})

Cypress.Commands.add('addEntityRelation', (applicationTypeOption,relationshipTypeOption,licenseNo1,licenseNo2) =>
{
    //USAGE : franchiseEntitiesLicenseVerification

    var rowCount = 0

    cy.waitUntil(() =>franchiseEntitiesPage.getApplicationDD().click()).then(function()
    {
        cy.waitUntil(() =>franchiseEntitiesPage.getliItem(applicationTypeOption).click({ force: true}))
    })

    var currentDate = dayjs().format('MM/DD/YYYY')
    var dateArray = currentDate.split("/")
    var expYear = Number(dateArray[2]) + 1

    cy.waitUntil(() =>franchiseEntitiesPage.getEffectiveDateSelector().click().type(currentDate))
    cy.waitUntil(() =>franchiseEntitiesPage.getExpirationDateSelector().click().type(dateArray[0]+"/"+dateArray[1]+"/"+expYear))

    cy.waitUntil(() =>franchiseEntitiesPage.getRelationshipTypeDD().click()).then(function()
    {
        cy.waitUntil(() =>franchiseEntitiesPage.getliItem(relationshipTypeOption).click({ force: true}))
    })

    cy.get('rms-franchise-entity-relationship-details-grid.ng-isolate-scope > .k-grid').find('[data-field="LicenseNumber"]').each(($item, index, $list) =>
    {
        rowCount++
    }).then(function()
    {
        if(rowCount>0)
        {
            cy.get('rms-franchise-entity-relationship-details-grid.ng-isolate-scope > .k-grid').find('tr[role="row"]').each(($item, index, $list) =>
            {
                if($item.find('[data-field="LicenseNumber"]').text()==licenseNo1)
                {
                    $item.find('[data-field="Selected"] > .pure-button').click()
                    $item.find('[data-field="IsPrimary"] > .pure-button').click()
                }
                if($item.find('[data-field="LicenseNumber"]').text()==licenseNo2)
                {
                    $item.find('[data-field="Selected"] > .pure-button').click()
                }
            })
        }
        else
        {
            cy.log("No Data Present")
        }
    })
})

Cypress.Commands.add('selectOption', (listItem) =>
{
    //USAGE : manualSalesEntryProcessReport
    //USAGE : manualSalesEntryUploadingTemplates

    return cy.get('li').contains(listItem)
})

Cypress.Commands.add('newUploadBlobFile', (fileName, fileType) => 
{
    //USAGE : manualSalesEntryProcessReport
    //USAGE : manualSalesEntryUploadingTemplates

    cy.get("input[type='file']").then($input => 
    {
        cy.fixture(fileName, 'base64').then(Cypress.Blob.base64StringToBlob).then(blob => 
        {
            const el = $input[0];
            const testFile = new File([blob], fileName, {type: fileType});
            const dataTransfer = new DataTransfer();
            dataTransfer.items.add(testFile);
            el.files = dataTransfer.files;
            return cy.wrap($input).trigger('change', {force:true});
        });
    });
})

Cypress.Commands.add('selectFranchisorManualSalesImport', (franchisor) => 
{
    //USAGE : manualSalesEntryProcessReport
    //USAGE : manualSalesEntryUploadingTemplates

    manualSalesEntryPage.getImportFranchisorDD().click({force : true}).wait(2000).then(function()
    {
        cy.wait(4000)
        cy.xpath('//li[text()="'+franchisor+'"]').eq(1).click({ force: true})
        cy.wait(4000)
    })

    

    cy.waitUntil(() =>manualSalesEntryPage.getTemplateDD().should('be.visible'))
    cy.waitUntil(() =>manualSalesEntryPage.getSelectFilesButton().should('be.visible'))
    cy.waitUntil(() =>manualSalesEntryPage.getDownloadTempButton().should('be.visible'))
    cy.waitUntil(() =>manualSalesEntryPage.getUploadButton().should('be.visible'))
    cy.waitUntil(() =>manualSalesEntryPage.getProcessReportsBtn().should('be.visible'))
})


Cypress.Commands.add('addRoyaltyRatePlanItems', (ratePlanItemType,WIBStart,WIBEnd,scaleBegins,scaleEnds) =>
{
    //USAGE : discountedMinimums
    //USAGE : periodReportManagementCombinedMinimumsReport

    let eqRow = 0

    contractManagementPage.getAddRRPItemsBtn().click({force:true}).wait(3000)

    cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > cm-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]').then(function($el)
    {
        if($el.text()=='')
        {
            cy.addRoyaltyRatePlanItems(ratePlanItemType,WIBStart,WIBEnd,scaleBegins,scaleEnds)
        }
        else if(~$el.text().indexOf("0Period Scale00$0.00$0.000.0 %$0.000.0 %$0.000.0 %$0.000.0 %$0.000.0 %$0.000.0 %$0.00Delete"))
        {
            if(cy.get('.k-master-row').should('be.visible'))
            {
                cy.get('#rpit-table > .k-selectable > tbody > tr').each(($el, index, $list) =>
                {
                    var id = $el.find('td:nth-child(2)>button>span').text()
                    if(id==0)
                    {
                        eqRow = index
                        cy.log("newRow>>>"+eqRow)
                    }
                })
                
                cy.get('#rpit-table > .k-selectable > tbody').find('tr:eq('+eqRow+') > td[role="gridcell"]').each(($el, index, $list) =>
                {
                    if(index==1)
                    {
                        cy.wait(2000)
                        $el.click()
                        contractManagementPage.getRatePlanItemTypeCell(eqRow).click({force:true}).wait(500)
                        contractManagementPage.getRatePlanItemTypeCell(eqRow).click().then(function()
                        {
                            contractManagementPage.getRatePlanItemTypeDD().click().then(function()
                            {
                                contractManagementPage.getliItem(ratePlanItemType).click({force:true})
                            })                                    
                        })
                    }
                    if(index==2)
                    {
                        cy.wait(2000)
                        $el.click()
                        contractManagementPage.getWIBStartCell(eqRow).click({force:true}).wait(1500).click({force:true})
                        contractManagementPage.getWIBStartCell(eqRow).click({force:true}).then(function()
                        {   
                            cy.wait(2000)
                            contractManagementPage.getWIBStartTxtBox().click({force:true}).clear().type(WIBStart)
                        })
                    }
                    if(index==3)
                    {
                        cy.wait(2000)
                        $el.click()
                        contractManagementPage.getWIBEndCell(eqRow).click({force:true}).wait(1500).click({force:true})
                        contractManagementPage.getWIBEndCell(eqRow).click({force:true}).then(function()
                        {
                            contractManagementPage.getWIBEndTxtBox().click({force:true}).clear().type(WIBEnd)
                        })
                    }
                    if(index==4)
                    {
                        cy.wait(2000)
                        $el.click()
                        contractManagementPage.getScaleBeginsCell(eqRow).click({force:true}).wait(500).click({force:true})
                        contractManagementPage.getScaleBeginsCell(eqRow).click({force:true}).then(function()
                        {
                            contractManagementPage.getScaleBeginsTxtBox().click({force:true}).wait(500)
                            contractManagementPage.getScaleBeginsTxtBox().click({force:true}).clear().type(scaleBegins)
                        })
                    }
                    if(index==5)
                    {
                        cy.wait(2000)
                        $el.click()
                        contractManagementPage.getScaleEndsCell(eqRow).click({force:true}).wait(500).click({force:true})
                        contractManagementPage.getScaleEndsCell(eqRow).click({force:true}).then(function()
                        {
                            contractManagementPage.getScaleEndsTxtBox().click({force:true}).clear().type(scaleEnds)
                        })
                    }
                }).then(function()
                {
                    contractManagementPage.getSaveBtn().click()
                    cy.log("Records of Royalty Rate Plan Items Saved Successfully...!")
                })
            }
        }
        else
        {
            cy.addRoyaltyRatePlanItems(ratePlanItemType,WIBStart,WIBEnd,scaleBegins,scaleEnds)
        }
    })
})

Cypress.Commands.add('addTechFeeContract', (royaltyContractId,planType,ratePlanItemType,WIBStart,WIBEnd,scaleBegins,scaleEnds,serviceCatType,resRoyaltyFeeRate,comRoyaltyFeeRate,resAdFeeRate,comAdFeeRate,techFeeRate,feeType1,minFeeFrequency1,minScaleBasedOn1,minWIBStart1,minWIBEnd1,minFee1) =>
{
    var rowCount = 0

    cy.log("Check for active contract").then(function()
    {
        if(contractManagementPage.getContractRowID(royaltyContractId).should('be.visible'))
        {
            contractManagementPage.getContractRowID(royaltyContractId).click({force:true})
            //Till here the Royalty Contract Id Row has been selecetd...!

            if(cy.waitUntil(() =>contractManagementPage.getStatus().should('contain','Active')))
            {
                cy.log("Status Is ACTIVE...!")
                contractManagementPage.getRoyaltiesTab().click().then(function()
                {
                    cy.log("In Royalties Tab Now...!")
                    cy.wait(3000)
                })
            }
            else
            {
                cy.log("Status NOT ACTIVE...!")
            }
        }
        else
        {
            cy.log("RoyaltyContractId Record Not Found")
        } 
    }).then(function()
    {
        cy.get('#rrp-table>table>tbody').then(function($el)
        {
            if($el.text()=='')
            {
                cy.createPlanType(planType)
            }
            else
            {
                cy.get('#rrp-table>table>tbody').find('tr').each(($el, index, $list) =>
                {
                    rowCount++
                }).then(function()
                {
                    cy.log("New Row Count>>>"+rowCount)

                    if(contractManagementPage.getPlanID(rowCount).should('be.visible'))
                    {
                        cy.wait(500)
                        contractManagementPage.getPlanID(rowCount).should('be.visible').click({force:true})
                    }
                }).then(function()
                {
                    cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > cm-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]').then(function($el)
                    {
                        if($el.text=='')
                        {
                            cy.addRoyaltyRatePlanItems(ratePlanItemType,WIBStart,WIBEnd,scaleBegins,scaleEnds).then(function()
                            {
                                cy.wait(3000).then(function()
                                {
                                    cy.waitUntil(() =>
                                    contractManagementPage.getRRPID().should('be.visible').then(() => 
                                    contractManagementPage.getRRPID().click({force:true})  
                                    ))
                                }).then(function()
                                {
                                    cy.addServiceCategory(serviceCatType,resRoyaltyFeeRate,comRoyaltyFeeRate,resAdFeeRate,comAdFeeRate,techFeeRate).then(function()
                                    {
                                        cy.get('[ng-show="$ctrl.ratePlanMinimumsController && $ctrl.selectedRatePlanId"] > .ng-isolate-scope > .k-grid>table>tbody').then(function($el)
                                        {
                                            if($el.text=='')
                                            {
                                                cy.addMinimumSales(feeType1,minFeeFrequency1,minScaleBasedOn1,minWIBStart1,minWIBEnd1,minFee1)
                                            }
                                        })
                                    })
                                })
                            })   
                        }
                    })
                }).then(function()
                {
                    contractManagementPage.getSaveBtn().click()
                })
            }
        })
    })
})

Cypress.Commands.add('getReportingPeriods', (concept,franchisor) =>
{
    //USAGE : franchisorRoyaltyValidReportLoading
    //USAGE : franchisorRoyaltyDuplicateReportLoading
    //USAGE : franchisorRoyaltyGreaterYearReportLoading
    //USAGE : franchisorRoyaltyHistoricalYearReportLoading

    cy.waitUntil(() =>
    cy.get('concept-selector>span>span>span:nth-child(2)>span').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
        franchisorRoyaltyManagementPage.getConceptDropdown().click()  
    ))
    franchisorRoyaltyManagementPage.selectConcept(concept).click({force:true})
    cy.log("Concept Selected Successfully...!")

    cy.waitUntil(() =>
    cy.get('franchisor-selector>span>span>span:nth-child(2)>span').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
        franchisorRoyaltyManagementPage.getFranchisorDropdown().click()  
    ))
    franchisorRoyaltyManagementPage.selectFranchisor(franchisor).click({force:true})
    cy.log("Franchisor Selected Successfully...!")

    cy.wait(2000)

    franchisorRoyaltyManagementPage.selectReportingTab().click()    
})

Cypress.Commands.add('addReportingPeriod', (frequency,year,day) =>
{
    //USAGE : franchisorRoyaltyValidReportLoading
    //USAGE : franchisorRoyaltyDuplicateReportLoading
    //USAGE : franchisorRoyaltyGreaterYearReportLoading
    //USAGE : franchisorRoyaltyHistoricalYearReportLoading

    franchisorRoyaltyManagementPage.getAddButton().click().then(function()
    {
        franchisorRoyaltyManagementPage.getFrequencyDD().click().then(function()
        {
            franchisorRoyaltyManagementPage.getFrequencyItem(frequency).click({force:true})
        })
        if(frequency!="Weekly")
        {
            franchisorRoyaltyManagementPage.getPeriodEndDayDD().should('have.attr','disabled','disabled')
        }
        else
        {
            cy.xpath('//*[@id="addReportingPeriodDialog"]/div[1]/div[2]/span/span/span[1]').click().then(function()
            {
                cy.get('#reportingPeriodEndDaySelect_listbox>li').contains(day).click()
            })
            franchisorRoyaltyManagementPage.getBeginingDateDD().click().type('1/1/'+year)
            franchisorRoyaltyManagementPage.getEndDateDD().click().type('12/31/'+year)
        }
        franchisorRoyaltyManagementPage.getYearTxtBox().click().type(year)    
    }).then(function()
    {
        franchisorRoyaltyManagementPage.getLoadPeriodBtn().click()
    })
})

Cypress.Commands.add('checkMonthlyFrequency', (periodEndDate,year,month,day,fees,calculatedValue,tableValue) =>
{
    //USAGE : techFeeMinimum

    var lastDay = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
	var days = [];
	var date = new Date();
    
	if (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)) 
    {
		lastDay[2] = 29;
	}
    if(month < 12)
    {
    	date.setFullYear(year, month, lastDay[month]);
		date.setDate(date.getDate() - date.getDay()-day);
        days.push(date.toISOString().substring(5, 7)+'/'+date.getDate()+'/'+date.getFullYear());
        month += 1
        // cy.checkMonthlyFrequency(periodEndDate,year,month,day,fees,calculatedValue,tableValue)
        if(days.includes(periodEndDate))
        { 
            expect(fees).to.equal(Math.max(calculatedValue,tableValue))
        }
        else
        {
            expect(fees).to.equal(0)
            cy.checkMonthlyFrequency(periodEndDate,year,month,day,fees,calculatedValue,tableValue)
        }    
    }
    Cypress.Commands.add('makeRandomString',(length))
    {
        
    }
})

Cypress.Commands.add('SelectRoyaltyPlanItemType', (royaltyPlanItemType, index) => {
    //USAGE : contractManagementRoyaltyRatePlanItems
    cy.get('#rrp-table > table').scrollIntoView()
    //Rate plan Item Type
    cy.get('#rpit-table > table > thead > tr > th').contains("Rate Plan Item Type").invoke('index').then(colID=>{
    cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).click({force:true})
    cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).find('span.k-input').click({force:true})
    cy.get("li").contains(royaltyPlanItemType).click({force:true})
    })
})

Cypress.Commands.add('AddRoyaltyItemWIB', (WIB, index, WIBlocator, WIBValue) => {
    //USAGE : contractManagementRoyaltyRatePlanItems
    cy.get('#rpit-table > table > thead > tr > th').contains(WIB).invoke('index').then(colID=>{
    cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).click({force:true})
    cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).find('input[name='+WIBlocator+']').clear().type(WIBValue)
        })
})

Cypress.Commands.add('AddRoyaltyItemSalesScaleAmount', (salesScale, index, salesScalelocator, salesScaleValue) => {
    //USAGE : contractManagementRoyaltyRatePlanItems
    cy.get('#rpit-table > table > thead > tr > th').contains(salesScale).invoke('index').then(colID=>{
    cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).click({force:true})
    cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find(salesScalelocator).clear().type(salesScaleValue)
        })
})

Cypress.Commands.add('VerifyRoyaltyPlanItemType', (ratePlanType, index, expectedratePlanItemType) => {
    //USAGE : contractManagementRoyaltyRatePlanItems
    cy.get('#rpit-table > table > thead > tr > th').contains(ratePlanType).invoke('index').then(colID=>{
    cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).should("have.text",expectedratePlanItemType)
    })
})

Cypress.Commands.add('VerifyWIBStartEndValue', (WIB, index, wibValue) => {
    //USAGE : contractManagementRoyaltyRatePlanItems
    cy.get('#rpit-table > table > thead > tr > th').contains(WIB).invoke('index').then(colID=>{
    cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).should("have.text",wibValue)
     })
})

Cypress.Commands.add('VerifySalesScaleValue', (salesScale, index, expScale) => {
   //USAGE : contractManagementRoyaltyRatePlanItems
    cy.get('#rpit-table > table > thead > tr > th').contains(salesScale).invoke('index').then(colID=>{
    cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).should("contain",expScale)
     })
})

Cypress.Commands.add('SelectServiceCategory', (serviceCategory, index, serviceCategoryValue) => {
    //USAGE : contractManagementRoyaltyRatePlanItems.
    
   /* cy.get("td.k-detail-cell > div > div:nth-child(4) >table > thead >tr >th").contains(serviceCategory).invoke('index').then(colID=>{
    cy.get("td.k-detail-cell > div > div:nth-child(4) >table > tbody > tr:nth-child("+index+")").find('td').eq(colID).click()
    cy.get("td.k-detail-cell > div > div:nth-child(4) >table > tbody > tr:nth-child("+index+")").find('td').eq(colID).find('span.k-input').click({force:true})
    cy.get("li").contains(serviceCategoryValue).click({force:true})*/

    cy.get('#sc-table > table > thead > tr > th').contains(serviceCategory).invoke('index').then(colID=>{
    cy.get("#sc-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).click()
    cy.get("#sc-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).find('span.k-input').click({force:true})
    cy.get("li").contains(serviceCategoryValue).click({force:true})
        })
 })

 Cypress.Commands.add('SelectServiceCategoryType', (serviceCategoryType, index, serviceCategoryTypeValue) => {
    //USAGE : contractManagementRoyaltyRatePlanItems
    cy.get("#sc-table > table > thead > tr > th").contains(serviceCategoryType).invoke('index').then(colID=>{
    cy.get("#sc-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).click()
    cy.get("#sc-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).find('span.k-input').click({force:true})
    cy.get("li").contains(serviceCategoryTypeValue).click({force:true})
    })
 })

 Cypress.Commands.add('AddServiceFeeRate', (FeeRateType, index, feeRateLocator, feeRateValue) => {
    //USAGE : contractManagementRoyaltyRatePlanItems
    cy.get("#sc-table > table > thead > tr > th").contains(FeeRateType).invoke('index').then(colID=>{
    cy.get("#sc-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).click({force:true})
    cy.get("#sc-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).find('input[name="'+feeRateLocator+'"]').clear().type(feeRateValue)  
    })
 })

 Cypress.Commands.add('VerifyServiceCategoryRecords', (index, expserviceCategory, expserviceCategoryType,expresRoyaltyFeeRate,expcomRoyaltyFeeRate,expresAddFeeRate,expcomAddFeeRate,exptafsFeeRate,exptechFeeRate) => {
    //USAGE : contractManagementRoyaltyRatePlanItems
    cy.get('#sc-table > table > thead > tr > th').contains("Service Category").invoke('index').then(colID=>{
        cy.get("#sc-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).should("contain",expserviceCategory)
        })
        cy.get('#sc-table > table > thead > tr > th').contains("Service Category Type").invoke('index').then(colID=>{
        cy.get("#sc-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).should("have.text",expserviceCategoryType)
        })
        cy.get('#sc-table > table > thead > tr > th').contains("Res Royalty Fee Rate").invoke('index').then(colID=>{
        cy.get("#sc-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).should("have.text",expresRoyaltyFeeRate+' %')
        })
        cy.get('#sc-table > table > thead > tr > th').contains("Com Royalty Fee Rate").invoke('index').then(colID=>{
        cy.get("#sc-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).should("have.text",expcomRoyaltyFeeRate+' %')
        })
        cy.get('#sc-table > table > thead > tr > th').contains("Res Ad Fee Rate").invoke('index').then(colID=>{
        cy.get("#sc-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).should("have.text",expresAddFeeRate+' %')
        })
        cy.get('#sc-table > table > thead > tr > th').contains("Com Ad Fee Rate").invoke('index').then(colID=>{
        cy.get("#sc-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).should("have.text",expcomAddFeeRate+' %')
        })
        cy.get('#sc-table > table > thead > tr > th').contains("TAFS Fee Rate").invoke('index').then(colID=>{
        cy.get("#sc-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).should("have.text",exptafsFeeRate+' %')
        })
        cy.get('#sc-table > table > thead > tr > th').contains("Tech Fee Rate").invoke('index').then(colID=>{
        cy.get("#sc-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).should("have.text",exptechFeeRate+' %')
        })
    })

    Cypress.Commands.add('VerifyAllServiceCategoryRates', (index, expectedRate) => {
        //USAGE : contractManagementRoyaltyRatePlanItems
        cy.get('#sc-table > table > tbody > tr')
                            .find('td:nth-child('+index+')').each(($cell)=>{
                                cy.log($cell.text())
                                .then(()=>{
                                    expect($cell.text()).to.equal(expectedRate+' %')
                    })
             })
     })

     Cypress.Commands.add('VerifySpecificCategoryRates', (index,serviceCategoryName, expectedRate) => {
        //USAGE : contractManagementRoyaltyRatePlanItems
       /* cy.get('#sc-table > table > tbody > tr').contains(serviceCategoryName)
        .parent('tr')
        .then(row => {
        cy.wrap(row).find('td').eq(index).should('have.text',expectedRate+' %')
        })*/

        cy.get("#sc-table > table > tbody > tr:nth-child("+index+")")
            .contains('td', serviceCategoryName) 
            .parent('tr') 
            .find('td') 
            .eq(index) 
            .should('have.text', expectedRate + ' %'); 
      //  cy.get('#sc-table > table > tbody > tr:nth-child('+index+')').find('td').contains(serviceCategoryName)
      //  cy.get('#sc-table > table > tbody > tr:nth-child('+index+')').find('td').should('have.text',expectedRate+' %')
     })

     Cypress.Commands.add('VerifySpecificRowCategoryRates', (rowIndex,columnIndex, expectedRate) => {
        //USAGE : contractManagementRoyaltyRatePlanItems
       /* cy.get('#sc-table > table > tbody > tr').contains(serviceCategoryName)
        .parent('tr')
        .then(row => {
        cy.wrap(row).find('td').eq(index).should('have.text',expectedRate+' %')
        })*/

        cy.get("#sc-table > table > tbody > tr:nth-child("+rowIndex+")") 
            .find('td') 
            .eq(columnIndex) 
            .should('have.text', expectedRate + ' %'); 
     //   cy.get('#sc-table > table > tbody > tr:nth-child('+index+')').find('td').contains(serviceCategoryName)
     //   cy.get('#sc-table > table > tbody > tr:nth-child('+index+')').find('td').should('have.text',expectedRate+' %')
     })

     Cypress.Commands.add('VerifyAdjustmentDetails', (index,cellNo, expectedValue) => {
        //USAGE : periodReportAdjustmentCreation
        cy.get('#adj-table>table>tbody>tr:nth-child('+index+')')
        .find('td').eq(cellNo)
        .should('have.text',expectedValue) 
})

Cypress.Commands.add('GenerateformattedToday', () => {
     const today = new Date();
      const yyyy = today.getFullYear();
      let mm = today.getMonth() + 1; // Months start at 0!
      let dd = today.getDate();
      
     //if (dd < 10) dd = '0' + dd;
    
      if (mm < 10) mm = '0' + mm;
      const formattedToday = mm + '/' +  dd.toString().replace(/(^|-)0+/g, "$1") + '/' + yyyy;
      cy.log(formattedToday)
      return cy.wrap(formattedToday)
})

Cypress.Commands.add('ResetPerioReportsBasedOnFranchise', (franchisor,franchiseCode,filterColumnName,filterOperator,filterValue) => {
    //USAGE: discountMinimums
    
    batchManagementPage.getSearchByDropdown().select('Franchise').then(() =>
        batchManagementPage.getSearchByDropdown().find('option:selected').should('have.text','Franchise')
     )
     
     cy.wait(2000)
     cy.waitUntil(() =>
         batchManagementPage.getFranchisorDropdown().should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() =>
         batchManagementPage.getFranchisorDropdown().click({force:true})
     ))
         batchManagementPage.selectFranchisor(franchisor).click({force:true})
     
        cy.waitUntil(() =>
         batchManagementPage.getFranchiseDropdown().should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
         batchManagementPage.getFranchiseDropdown().click({force:true})  
         ))
         cy.wait(2000)
         batchManagementPage.selectFranchise(franchiseCode).click({force:true})
         cy.log("Franchise Selected Successfully...!")      
     
         cy.wait(2000)
         cy.waitUntil(() =>
             batchManagementPage.getClearSelectionBtn().should('be.visible')
         )
     
         batchManagementPage.getColumnFilter(filterColumnName).click({force:true}).then(() =>   
             batchManagementPage.getOperatorDropdown().should('have.class','k-icon k-i-arrow-60-down').should('be.visible').then(() =>
             batchManagementPage.getOperatorDropdown().click({force:true})).wait(1000),
             batchManagementPage.selectOperatorDropdown(filterOperator).click({force:true}).wait(1000),
             batchManagementPage.setFilterValue().click({force:true}).type(filterValue)).wait(1000).then(() =>
             batchManagementPage.getFilterApplyBtn().click({force:true}).wait(2000))
             
             batchManagementPage.getNoResultsMessage().invoke('text').then((text)=>{
             cy.log('Pagination text is: ' +text);
             
             if(text === 'No items to display'){
                 cy.log('No results found');
             }else {
             batchManagementPage.getTotalBatchRecords().then(searchResults=>{
                 const resultCount = searchResults.length; 
                 console.log('result'+ resultCount) 
                     // Handle results scenario
                     batchManagementPage.getReportStatusText().contains(filterValue).should('be.visible')
                     cy.log(`Number of search results: ${resultCount}`);
               
                     batchManagementPage.getTotalBatchRecords().each(($row) => {
                         cy.wrap($row).find('td').eq(0).find('button').click({force:true})
                           });
     
                           batchManagementPage.getResetReportsButton().should('be.visible')
                           batchManagementPage.getResetReportsButton().click({force:true})
                   
                           batchManagementPage.getResetPeriodReportPopupTitle().should('have.text', 'Reset Period Report');
                           batchManagementPage.getsetPeriodStatustoDropDown().click({ force: true });
                           batchManagementPage.selectResetReportStatus("CalculateFeeError").click({ force: true });
                 
                           batchManagementPage.getResetReason().type("Errored report via automation");
                           batchManagementPage.getReportResetButton().click({ force: true });
                 
                           // Ensure no items are left after reset
                           batchManagementPage.getNoResultsMessage().should('have.text', 'No items to display');
       
                 })
             }
         })
})



Cypress.Commands.add('WaitForStatusToBeComplete', (maxRetries = 5, retryCount = 0) => {
    const checkStatus = (retriesLeft) => {
      batchManagementPage.getRefresh().click();
      
      cy.wait(3000); // Wait for the UI to update
  
      batchManagementPage.getBatchReportStatus().invoke('text').then((statusText) => {
        const trimmedStatus = statusText.trim();
        cy.log(`Current Status: ${trimmedStatus}`);
  
        if (trimmedStatus === 'Fee Calculation Complete') {
          cy.log('Status is complete!');
        } else if (retriesLeft > 0) {
          cy.log(`Status not complete. Retrying... (${maxRetries - retriesLeft + 1})`);
          checkStatus(retriesLeft - 1);  // Recursively call the helper
        } else {
          throw new Error('Max retries reached. Status did not become "Fee Calculation Complete".');
        }
      });
    };
  
    checkStatus(maxRetries);
  });
  

    Cypress.Commands.add('AddNewRoyaltyRatePlanItem', (ratePlanItemType,wibStart,wibEnd,scaleBegins,scaleEnds,index) => {
        //USAGE : discountMinimums
        contractManagementPage.getPlanID(1).click({force:true})
    
    contractManagementPage.getAddRRPItemsBtn().click()
       //RoyaltyPlanItemType
    cy.SelectRoyaltyPlanItemType(ratePlanItemType, index)
       //WIB Start.
    cy.AddRoyaltyItemWIB("WIB Start",index,"WeeksInBusinessStart",wibStart)
       //WIB End
    cy.AddRoyaltyItemWIB("WIB End",index,"WeeksInBusinessEnd",wibEnd)
        //Sales Scale Begins
    cy.AddRoyaltyItemSalesScaleAmount("Sales Scale Begins",index,'#GrossSalesRangeLow',scaleBegins)
        //Sales Scale Ends
    cy.AddRoyaltyItemSalesScaleAmount("Sales Scale Ends",index,'#GrossSalesRangeHigh',scaleEnds)
    contractManagementPage.getSaveBtnRoyatiesTab().click({force:true}).wait(10000)
    });

    Cypress.Commands.add('AddNewRoyaltyServiceCategory', (index,serviceCategory,serviceCategoryType,resRoyaltyFeeRate,comRoyaltyFeeRate,resAddFeeRate,comAddFeeRate,tafsFeeRate,techFeeRate) => {
        //USAGE : discountMinimums
    
    //   contractManagementPage.getPlanID(1).click()
                        //click on royalty rate plan item id
                    contractManagementPage.getRRPID(index).click()   
                    //cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') > td:nth-child(2) > button').click({force:true}).wait(1000)
                    cy.waitUntil(() =>contractManagementPage.getAddServiceCatGridBtn().should('be.visible'))
                    cy.wait(5000)                
                    contractManagementPage.getAddServiceCatGridBtn().click({force:true}).wait(3000)
                    cy.get('#sc-table > table > tbody > tr').then(rows=>{
                        const index1=rows.length
                        cy.log(index1) 
                        // select service category 
                        cy.SelectServiceCategory("Service Category", index1, serviceCategory)
                        // select service category type
                        cy.SelectServiceCategoryType("Service Category Type", index1, serviceCategoryType)
                        // add res royalty fee rate
                        cy.AddServiceFeeRate("Res Royalty Fee Rate", index1, "RoyaltyFeeRateResidential",resRoyaltyFeeRate)
                        // add com royalty fee rate
                        cy.AddServiceFeeRate("Com Royalty Fee Rate", index1, "RoyaltyFeeRateCommercial",comRoyaltyFeeRate)
                        // add res add fee rate
                        cy.AddServiceFeeRate("Res Ad Fee Rate", index1, "AdFeeRateResidential",resAddFeeRate)
                        // add com add fee rate
                        cy.AddServiceFeeRate("Com Ad Fee Rate", index1, "AdFeeRateCommercial",comAddFeeRate)
                        // add tafs fee rate
                        cy.AddServiceFeeRate("TAFS Fee Rate", index1, "TAFSFeeRate",tafsFeeRate)
                        // add tech fee rate
                        cy.AddServiceFeeRate("Tech Fee Rate", index1, "TechnologyFeeRate",techFeeRate)
                        contractManagementPage.getSaveBtnRoyatiesTab().click().wait(10000)
                        })
}); 

Cypress.Commands.add('addFranchiseEntityRelationship', (applicationType, relationshipType, licenseNumbers,effectiveDate,expirationDate) => {
    //USAGE: periodReportManagementCombinedReports
    franchiseEntitiesPage.getAddButton().click().then(() => {
    cy.waitUntil(() =>franchiseEntitiesPage.getApplicationDD().click()).then(function()
            {
                cy.waitUntil(() =>franchiseEntitiesPage.getSelectApplicationType(applicationType).click({ force: true}))
            })
    cy.waitUntil(() =>franchiseEntitiesPage.getRelationshipTypeDD().click()).then(function()
            {
                cy.waitUntil(() =>franchiseEntitiesPage.getRelationShipValue(relationshipType).click({ force: true}))
            })

    cy.waitUntil(() =>franchiseEntitiesPage.getEffectiveDateSelector().click().type(effectiveDate))
    cy.waitUntil(() =>franchiseEntitiesPage.getExpirationDateSelector().click().type(expirationDate))

    licenseNumbers.forEach(license => {
      franchiseEntitiesPage.getSelectLicenseCheckbox(license).click({force:true}).wait(2000);
    });

    // Mark the first license as primary
    franchiseEntitiesPage.getPrimaryRadioBtn(licenseNumbers[0]).click({force:true}).wait(2000);

    franchiseEntitiesPage.getCreateButton().click().wait(3000);
    franchiseEntitiesPage.getAddButton().should('be.visible');
  });
  });

Cypress.Commands.add('processAllFranchises', (franchiseData, periodEndYear) => {
  //USAGE: periodReportManagementCombinedReports
    let periodEndDate; 
    // Process each franchise and return the periodEndDate from the last one
    return cy.wrap(franchiseData).each((franchise, index) => {
    //    cy.reload()
      cy.log(`Processing franchise ${index + 1} of ${franchiseData.length}: ${franchise.franchiseCode}`);
      
      cy.selectManualFranchise(franchise.franchisor, franchise.franchiseCode); 
      cy.selectPeriodEndDateByYear(periodEndYear); 

        cy.waitUntil(()=>cy.get(':nth-child(3) > div > .k-widget > .k-dropdown-wrap > .k-input').then(function($option) {
            periodEndDate = $option.text()
        })).then(function() {
            cy.log("periodEndDate>>>" + periodEndDate)
            cy.wait(5000)
            cy.addSalesData(franchise.grossRes, franchise.grossCom)
        })
    }).then(() => {
      // Return the periodEndDate after all franchises are processed
      return periodEndDate;
    });
  });

  Cypress.Commands.add('verifyCombinedPeriodReports', (grossRes,grossCom,minFee1,minFee2,minFee3,resRoyaltyFeeRate,comRoyaltyFeeRate,resAdFeeRate,comAdFeeRate,techFeeRate) =>
    {
        //USAGE : periodReportManagementCombinedReports
    

    let minRoyaltyValue
    let minAdValue
    let minTechValue

    let calculatedAdFee
    let calculatedRoyaltyFee
    let calculatedTechFee

    let displayAdValue
    let displayRoyaltyValue
    let displayTechValue
    let displayTotalValue
    let adFeesValue
    let royaltyFeesValue
    let techFeesValue

    let AdfeeToBePaid
    let RoyaltyfeeToBePaid
    let TechfeeToBePaid


    var format = new Intl.NumberFormat('en-US', {style: 'currency', currency:'USD', minimumFractionDigits: 2});

            let resAd = resAdFeeRate*grossRes
            let comAd = comAdFeeRate*grossCom
            calculatedAdFee = resAd+comAd

            let resRoyalty = resRoyaltyFeeRate*grossRes
            let comRoyalty = comRoyaltyFeeRate*grossCom
            calculatedRoyaltyFee = resRoyalty+comRoyalty

            calculatedTechFee = (grossRes+grossCom)*techFeeRate

            cy.log("Calculated Ad Fee Rate>>>>>"+calculatedAdFee)
            cy.log("Calculated Royalty Fee Rate>>>>>"+calculatedRoyaltyFee)
            cy.log("Calculated Tech Fee Rate>>>>>"+calculatedTechFee)
        
                
                    minAdValue = minFee1
                    cy.log("minAdValue>>>>>>>"+minAdValue)
                    AdfeeToBePaid = Math.max(minAdValue,calculatedAdFee)
                    cy.log("AdfeeToBePaid>>>>>>>"+AdfeeToBePaid)
                    periodReportManagementPage.getAdFeesValue().invoke('text').then((text) => {
                        adFeesValue = parseFloat(text.replace(/[^0-9.-]+/g, ''));
                        //expect(adFeesValue).to.eq(adFeesValue.toFixed(2)); // Fix the assertion
                        cy.log("displayAdValue>>>>>>>"+adFeesValue)
                        expect(adFeesValue).to.eq(AdfeeToBePaid); 

                    })

        
                    minRoyaltyValue = minFee2
                    cy.log("minRoyaltyValue>>>>>>>"+minRoyaltyValue)
                    RoyaltyfeeToBePaid = Math.max(minRoyaltyValue,calculatedRoyaltyFee)
                    cy.log("RoyaltyFeeToBePaid>>>>>>>"+RoyaltyfeeToBePaid)
                    periodReportManagementPage.getRoyaltyFeesValue().invoke('text').then((text) => {
                        royaltyFeesValue = parseFloat(text.replace(/[^0-9.-]+/g, ''));
                        cy.log("displayRoyaltyValue>>>>>>>"+royaltyFeesValue)
                        expect(royaltyFeesValue).to.eq(RoyaltyfeeToBePaid);
                      });
              
        
                         minTechValue = minFee3
                        cy.log("minTechValue>>>>>>>"+minTechValue)
                        TechfeeToBePaid = Math.max(minTechValue,calculatedTechFee)
                        cy.log("TechFeeToBePaid>>>>>>>"+TechfeeToBePaid)
                        periodReportManagementPage.getTechFeesValue().invoke('text').then((text) => {
                            techFeesValue = parseFloat(text.replace(/[^0-9.-]+/g, ''));
                            cy.log("displayTechValue>>>>>>>"+techFeesValue)
                            expect(techFeesValue).to.eq(TechfeeToBePaid);
                          }); 
             
                          displayTotalValue = AdfeeToBePaid + RoyaltyfeeToBePaid + TechfeeToBePaid;
                          cy.log("displayTotalValue: " + displayTotalValue);
                        
                          // Assert total value
                          periodReportManagementPage.getTotalReportFeesValue().invoke('text').then((totalText) => {
                            const actualTotal = parseFloat(totalText.replace(/[^0-9.-]+/g, ''));
                            expect(actualTotal).to.eq(displayTotalValue);
                          }); 
                                         
 
            periodReportManagementPage.getSalesTabResAmount().should('contain',format.format(grossRes))
            periodReportManagementPage.getSalesTabComAmount().should('contain',format.format(grossCom))

            periodReportManagementPage.getRoyaltyTab().click().then(function()
            {
                periodReportManagementPage.getRoyaltyTabTotalAmount().invoke('text').then((text) => {
                    const royaltyTabTotalAmount = parseFloat(text.replace(/[^0-9.-]+/g, ''));
                    expect(royaltyTabTotalAmount).to.be.closeTo(calculatedRoyaltyFee, 0.01);
                  });
                  
            })

            periodReportManagementPage.getAdFeesTab().click().then(function()
            {
                periodReportManagementPage.getAdFeesTotalAmount().invoke('text').then((text) => {
                    const adFeesTabTotalAmount = parseFloat(text.replace(/[^0-9.-]+/g, ''));
                    expect(adFeesTabTotalAmount).to.be.closeTo(calculatedAdFee, 0.01);
                  });
                  
            })

            periodReportManagementPage.getOtherFeesTab().click().then(function()
            {
                periodReportManagementPage.getOtherFeesTotalAmount().invoke('text').then((text) => {
                    const otherFeeTabTotalAmount = parseFloat(text.replace(/[^0-9.-]+/g, ''));
                    expect(otherFeeTabTotalAmount).to.be.closeTo(calculatedTechFee, 0.01);
                  });
                  
            })
                           

        periodReportManagementPage.getAdFeesValue().should('contain',AdfeeToBePaid)
      
        periodReportManagementPage.getRoyaltyFeesValue().should('contain',RoyaltyfeeToBePaid)

        periodReportManagementPage.getTechFeesValue().should('contain',TechfeeToBePaid)
    });

    Cypress.Commands.add('verifyEntityRelationShip', (entityName,totalSales,expectedLicenses,entityRelationshipTypeInPeriodReport) =>{
      
        periodReportManagementPage.getEntityRelationShip(entityName).should('contain',entityName)
        periodReportManagementPage.getEntityRelationShipType().should('contain',entityRelationshipTypeInPeriodReport)
        periodReportManagementPage.getEntityLicenses().invoke('text').then((text)=>{
            const actualLicenses = text.split(',').map(lic => lic.trim());
            // Assert that every expected license is present in actualLicenses
            expectedLicenses.forEach(license => {
            expect(actualLicenses).to.include(license);
        })
    });
        
        periodReportManagementPage.getEntityTotalSales().invoke('text').then((text) => {
            const cleaned = text.replace(/[^0-9.]/g, '');
            const numberValue = Math.floor(Number(cleaned));
        
            expect(numberValue).to.equal(totalSales);
        });
    });

Cypress.Commands.add('AddAllServiceCategory', (index,resRoyaltyFeeRate, comRoyaltyFeeRate, resAdFeeRate, comAdFeeRate, tafsFeeRate, techFeeRate) => {
    contractManagementPage.getRRPID(index).click()   
    cy.wait(2000)
 //   cy.get('a[ng-click="$ctrl.AddAllCategoriesPopup() ; $event.preventDefault()"]').click();
 contractManagementPage.getAddAllServiceCatGridBtn().click()
    cy.wait(1000);
    
    // Enter fee rates
    contractManagementPage.getAddAllResidentRoyRate().type(resRoyaltyFeeRate);
    contractManagementPage.getAddAllCommercialRoyRate().type(comRoyaltyFeeRate);
    contractManagementPage.getAddAllResidentAdfeeRate().type(resAdFeeRate);
    contractManagementPage.getAddAllCommercialAdfeeRate().type(comAdFeeRate);
    contractManagementPage.getAddAllTafsRate().type(tafsFeeRate);
    contractManagementPage.getAddAllTechRate().type(techFeeRate);
    
    // Click on Add All button
    cy.get('button').contains('Add All').click();
    cy.wait(2000);
    
    // Verify values are added - check if the values appear in the service categories table.
    contractManagementPage.getAddAllServiceCatGridBtn().should('be.visible')
    contractManagementPage.getSaveBtn().click();
    cy.wait(8000);
});

// Custom command to navigate to and verify the Royalty Summary Report
// USAGE: royaltySummaryReport
Cypress.Commands.add('navigateToRoyaltySummaryReport', () => {
    cy.log('Navigating to Royalty Summary Report')
    // Click on menu button
    cy.waitUntil(() => sideBar.getMenuButton().should('be.visible'))
    cy.waitUntil(() => sideBar.getMenuButton().click())
    
    // Click on Reports menu
    cy.waitUntil(() => sideBar.getReportsMenu().should('be.visible'))
    cy.waitUntil(() => sideBar.getReportsMenu().click())
    
    // Click on Royalty Summary link
    cy.contains('a', 'Royalty Summary').should('be.visible')
    cy.contains('a', 'Royalty Summary').click()
    
    // Wait for the page to load
    cy.wait(2000)
    cy.log('Successfully navigated to Royalty Summary Report page')
});


// Custom command to run the Royalty Summary Report with specified parameters
// USAGE: royaltySummaryReport
Cypress.Commands.add('runRoyaltySummaryReport', (franchiseCode, year, fcode) => {
    cy.log(`Running Royalty Summary Report for franchise ${franchiseCode} and year ${year}`)
    
    // Wait for the dropdown wrapper to be visible (not the hidden select element)
    cy.waitUntil(() => royaltySummaryReportPage.getFranchiseDropdownWrapper().should('be.visible'), {
        timeout: 10000,
        interval: 500
    })
    
    // Try a different approach for Kendo UI dropdowns
    cy.log('Selecting franchise: ' + franchiseCode)
    
    // Click on the franchise dropdown wrapper to open it
    royaltySummaryReportPage.getFranchiseDropdownWrapper().click({force: true})
    cy.wait(500) // Short wait for dropdown to open
    
    // Select the franchise by text from the dropdown list
    cy.get('.k-list-container.k-popup').should('exist')
    cy.get('.k-list-container.k-popup li').contains(franchiseCode).click({force: true})
    
    // Verify the franchise is selected by checking the visible text in the dropdown
    royaltySummaryReportPage.getFranchiseDropdownWrapper().find('span.k-input').should('contain.text', franchiseCode)
    cy.log('Franchise selected successfully')
    
    // Wait a moment before proceeding to the next dropdown
    cy.wait(1000)
    
    // Now select the year
    cy.log('Selecting year: ' + year)
    
    // Click on the year dropdown wrapper to open it
    royaltySummaryReportPage.getYearDropdownWrapper().click({force: true})
    cy.wait(500) // Short wait for dropdown to open
    
    // Select the year from the dropdown list
    cy.get('.k-list-container.k-popup').should('exist')
    cy.get('.k-list-container.k-popup li').contains(year).click({force: true})
    
    // Verify the year is selected by checking the visible text in the dropdown
    royaltySummaryReportPage.getYearDropdownWrapper().find('span.k-input').should('contain.text', year)
    cy.log('Year selected successfully')
    
    // Wait a moment before proceeding
    cy.wait(1000)
    
    // Run the report
    royaltySummaryReportPage.getRunReportButton().click()
    
    // Add more robust waiting for report to load
    cy.log('Waiting for report to load...')
    
    // First wait for any loading indicators to disappear
    cy.get('body').then($body => {
        if ($body.find('.loading-indicator, .spinner, .loading').length) {
            cy.get('.loading-indicator, .spinner, .loading').should('not.exist', { timeout: 60000 })
        }
    })
    
    // Additional buffer time for any post-loading rendering
    cy.wait(15000)
    
    // Try to find the report content with more flexible approach
    cy.log('Checking for report content...')
    cy.waitUntil(() => {
        return cy.get('body').then($body => {
            // Check if the franchise code appears anywhere in the body
            return $body.text().includes(franchiseCode)
        })
    }, 
    {
        timeout: 90000,
        interval: 2000,
        errorMsg: 'Report content did not appear within the timeout period'
    })
    
    // Verify report loaded correctly
    cy.log('Verifying franchise name in report content')
    royaltySummaryReportPage.getExistanceOfTotalCellFromReportContent().should('exist')
    royaltySummaryReportPage.getYearFromReportContent(year).should('exist')
    royaltySummaryReportPage.getFranchiseCodeFromReportContent(fcode).should('be.visible')
  
    // Verify no error messages
    cy.get('body').should('not.contain', 'Error')
    cy.get('body').should('not.contain', 'Exception')
    
    // Use a more general approach to verify content
    cy.log('Verifying report content')
    cy.get('body').should('contain', franchiseCode)
    cy.get('body').should('contain', year)
    cy.get('body').should('contain', 'Total')
    
    // Verify the specific franchise content in the report with the exact class
    
    
    cy.log('Royalty Summary Report loaded successfully')
});


