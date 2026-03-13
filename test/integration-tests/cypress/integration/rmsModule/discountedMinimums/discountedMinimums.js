/// <reference types="Cypress" />

import { When, Then, Given, And, After } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import ContractManagementPage from '../../../support/page-objects/contractManagementPage';
import BatchManagementPage from '../../../support/page-objects/batchManagementPage';
import ManualSalesEntryPage from '../../../support/page-objects/manualSalesEntryPage';
import PeriodReportManagementPage from '../../../support/page-objects/periodReportManagementPage';
import FDDManagementPage from '../../../support/page-objects/fddManagementPage';

const sideBar = new SideBar();
const contractManagementPage = new ContractManagementPage();
const batchManagementPage = new BatchManagementPage();
const manualSalesEntryPage = new ManualSalesEntryPage();
const periodReportManagementPage = new PeriodReportManagementPage();
const fddManagementPage = new FDDManagementPage();

const cesPortalUrl = Cypress.env('CES_URL');
let data = {};

var batchValue
var periodEndDate

var ratePlanFlag = false
var min1Flag = false
var min2Flag = false
var min3Flag = false
var min4Flag = false
var min5Flag = false
var min6Flag = false
var legacyFlag = false

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('discountedMinimumsData').then(function(jsonData)
    {
        data = jsonData
    })
});


Given('Franchise Details for Contract Management', () => {
    sideBar.getMenuButton().click()
    sideBar.getRMSMenu().click({force:true}) 
    sideBar.getContractMMenu().click({ force: true}).wait(5000) 

    var concept = data.contractConcept
    var franchisor = data.contractFranchisor
    var franchise = data.contractFranchiseId   

    cy.selectContract(concept,franchisor,franchise).then(function() 
    {
        cy.wait(10000)
    })
});
  
When('Royalty Contract ID is selected', () => {
    var royaltyContractId = data.royaltyContractId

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
});

Then('If Plan Type doesnt exist then Create Plan Type', () => {
    var royaltyRateWibStart = data.WIBStart
    var royaltyRateWibEnd = data.WIBEnd
    var royaltyScaleBasedOn = data.royaltyScaleBasedOn
    var frequency = data.frequency

    contractManagementPage.getRoyaltiesTab().click()
    cy.get('#rrp-table > table > tbody > tr').then(rows=>{
    var rrpLength=rows.length
    cy.log(rrpLength)

    while(rrpLength!=0)
        {
           
            cy.get('#rrp-table > table > tbody > tr:nth-child('+rrpLength+') > td.k-command-cell >a').click()
            cy.wait(1000)
           rrpLength = rrpLength -1
        }
    })
    
    contractManagementPage.getAddRoyaltyRatePlanBtn().click().wait(1000)
    contractManagementPage.getRoyaltyRatePlanWibStart().type(royaltyRateWibStart)
    contractManagementPage.getRoyaltyRatePlanWibEnd().type(royaltyRateWibEnd)
    contractManagementPage.getSaveBtnRoyatiesTab().click().wait(8000)
    contractManagementPage.getPlanID(1).click({force:true})
    contractManagementPage.getRoyaltyScaleBasedOn().select(royaltyScaleBasedOn)
    contractManagementPage.getCalculateRoyaltyFeeCheckbx().check()
    contractManagementPage.getCalculateAdFeeCheckbx().check()
    contractManagementPage.getCalculateTechnologyFeeCheckbx().check({force:true})
    contractManagementPage.getRoyaltyFeeFrequencyInRoyaltyTab().select(frequency)
    contractManagementPage.getAdFeeFrequencyInRoyaltyTab().select(frequency)
    contractManagementPage.getTechFeeFrequencyInRoyaltyTab().select(frequency)
    contractManagementPage.getSaveBtnRoyatiesTab().click().wait(8000)
})

And('Royalty Rate Plan Item Row Should be Added', () => {
    var ratePlanItemType = data.ratePlanItemType
    var wibStart1 = data.WIBStart1
    var wibEnd1 = data.WIBEnd1
    var scaleBegins1 = data.scaleBegins
    var scaleEnds1 = data.scaleEnds
    var grossYearlyRollIn1 = data.grossYearlyRollIn
    var grossMonthlyRollIn1 = data.grossMonthlyRollIn
    var grossWeeklyRollIn1 = data.grossWeeklyRollIn
    var index1=1

    var wibStart2 = data.WIBStart2
    var wibEnd2 = data.WIBEnd2
    var scaleBegins2 = data.scaleBegins2
    var scaleEnds2 = data.scaleEnds2
    var grossYearlyRollIn2 = data.grossYearlyRollIn2
    var grossMonthlyRollIn2 = data.grossMonthlyRollIn2
    var grossWeeklyRollIn2 = data.grossWeeklyRollIn2
    var index2=2

    cy.AddNewRoyaltyRatePlanItem(ratePlanItemType,wibStart1,wibEnd1,scaleBegins1,scaleEnds1,index1)
    cy.AddNewRoyaltyRatePlanItem(ratePlanItemType,wibStart2,wibEnd2,scaleBegins2,scaleEnds2,index2)
    
});

And('Service Category Row Should be Added', () => {
    var resRoyaltyFeeRate = data.resRoyaltyFeeRate
    var comRoyaltyFeeRate = data.comRoyaltyFeeRate
    var resRoyaltyFeeRate2 = data.resRoyaltyFeeRate2
    var comRoyaltyFeeRate2 = data.comRoyaltyFeeRate2
    var resAddFeeRate = data.resAdFeeRate
    var comAddFeeRate = data.comAdFeeRate
    var tafsFeeRate = data.tafsFeeRate
    var techFeeRate = data.techFeeRate
    var resAddFeeRate2 = data.resAdFeeRate2
    var comAddFeeRate2 = data.comAdFeeRate2
    var tafsFeeRate2 = data.tafsFeeRate2
    var techFeeRate2 = data.techFeeRate2
    var serviceCategory = data.serviceCategory
    var serviceCategoryType = data.serviceCategoryType
    var index1=1
    var index2=2

        cy.AddNewRoyaltyServiceCategory(index1,serviceCategory,serviceCategoryType,resRoyaltyFeeRate,comRoyaltyFeeRate,resAddFeeRate,comAddFeeRate,tafsFeeRate,techFeeRate)
        cy.AddNewRoyaltyServiceCategory(index2,serviceCategory,serviceCategoryType,resRoyaltyFeeRate2,comRoyaltyFeeRate2,resAddFeeRate2,comAddFeeRate2,tafsFeeRate2,techFeeRate2)
    });

    And('Minimum Sales Rows Should be Added', () => {
        var feeType1 = data.feeType1
        var minFeeFrequency1 = data.minFeeFrequency1
        var minScaleBasedOn1 = data.minScaleBasedOn1
        var minWIBStart1 = data.minWIBStart1
        var minWIBEnd1 = data.minWIBEnd1
        var minFee1 = data.minFee1
        var grossSalesAmt1 = data.grossSalesAmt1
        var monthsArray1 = data.monthsArray1
    
        var feeType2 = data.feeType2
        var minFeeFrequency2 = data.minFeeFrequency2
        var minScaleBasedOn2 = data.minScaleBasedOn2
        var minWIBStart2 = data.minWIBStart2
        var minWIBEnd2 = data.minWIBEnd2
        var minFee2 = data.minFee2
        var grossSalesAmt2 = data.grossSalesAmt2
        var monthsArray2 = data.monthsArray2
    
        var feeType3 = data.feeType3
        var minFeeFrequency3 = data.minFeeFrequency3
        var minScaleBasedOn3 = data.minScaleBasedOn3
        var minWIBStart3 = data.minWIBStart3
        var minWIBEnd3 = data.minWIBEnd3
        var minFee3 = data.minFee3
        var grossSalesAmt3 = data.grossSalesAmt3
        var monthsArray3 = data.monthsArray3
    
        var feeType4 = data.feeType4
        var minFeeFrequency4 = data.minFeeFrequency4
        var minScaleBasedOn4 = data.minScaleBasedOn4
        var minWIBStart4 = data.minWIBStart4
        var minWIBEnd4 = data.minWIBEnd4
        var minFee4 = data.minFee4
        var grossSalesAmt4 = data.grossSalesAmt4
        var monthsArray4 = data.monthsArray4

        var feeType5 = data.feeType5
        var minFeeFrequency5 = data.minFeeFrequency5
        var minScaleBasedOn5 = data.minScaleBasedOn5
        var minWIBStart5 = data.minWIBStart5
        var minWIBEnd5 = data.minWIBEnd5
        var minFee5 = data.minFee5
        var grossSalesAmt5 = data.grossSalesAmt5
        var monthsArray5 = data.monthsArray5

        var feeType6 = data.feeType6
        var minFeeFrequency6 = data.minFeeFrequency6
        var minScaleBasedOn6 = data.minScaleBasedOn6
        var minWIBStart6 = data.minWIBStart6
        var minWIBEnd6 = data.minWIBEnd6
        var minFee6 = data.minFee6
        var grossSalesAmt6 = data.grossSalesAmt6
        var monthsArray6 = data.monthsArray6
    
       // contractManagementPage.getPlanID(1).click({force:true})
        cy.addMinimumSales(feeType1,minFeeFrequency1,minScaleBasedOn1,minWIBStart1,minWIBEnd1,minFee1,grossSalesAmt1).then(function()
        {
           // fddManagementPage.getToggleMonth(monthsArray1[0]).click().wait(1500).then(function()
            fddManagementPage.getToggleMonth(monthsArray1[0]).wait(1500).then(function()
            {
                cy.clickMonths(monthsArray1)
            })
            min1Flag = true
        }).then(function()
        {
            cy.addMinimumSales(feeType2,minFeeFrequency2,minScaleBasedOn2,minWIBStart2,minWIBEnd2,minFee2,grossSalesAmt2).then(function()
            {
                fddManagementPage.getToggleMonth(monthsArray2[0]).wait(1500).then(function()
                {
                    cy.clickMonths(monthsArray2)
                })
            })
            min2Flag = true
        }).then(function()
        {
            cy.addMinimumSales(feeType3,minFeeFrequency3,minScaleBasedOn3,minWIBStart3,minWIBEnd3,minFee3,grossSalesAmt3).then(function()
            {
                fddManagementPage.getToggleMonth(monthsArray3[0]).wait(1500).then(function()
                {
                    cy.clickMonths(monthsArray3)
                })
            })    
            min3Flag = true
        }).then(function()
        {
            cy.addMinimumSales(feeType4,minFeeFrequency4,minScaleBasedOn4,minWIBStart4,minWIBEnd4,minFee4,grossSalesAmt4).then(function()
            {
                fddManagementPage.getToggleMonth(monthsArray4[0]).wait(1500).then(function()
                {
                    cy.clickMonths(monthsArray4)
                })
            })    
            min4Flag = true
        }).then(function()
        {
            cy.addMinimumSales(feeType5,minFeeFrequency5,minScaleBasedOn5,minWIBStart5,minWIBEnd5,minFee5,grossSalesAmt5).then(function()
            {
                fddManagementPage.getToggleMonth(monthsArray5[0]).wait(1500).then(function()
                {
                    cy.clickMonths(monthsArray5)
                })
            })    
            min5Flag = true
        }).then(function()
        {
            cy.addMinimumSales(feeType6,minFeeFrequency6,minScaleBasedOn6,minWIBStart6,minWIBEnd6,minFee6,grossSalesAmt6).then(function()
            {
                fddManagementPage.getToggleMonth(monthsArray6[0]).wait(1500).then(function()
                {
                    cy.clickMonths(monthsArray6)
                })
            })    
            min6Flag = true
        }).then(function()
        {
            contractManagementPage.getSaveBtn().click()
            cy.log("Records of  Minimum Sales / Fee Scales Saved Successfully...!")
        })    
    });

Given('Franchise Details for Sales Data', () => {
    var franchisor = data.franchisor
    var franchiseCode = data.franchiseCode
    var periodEndYear = data.periodEndYear

    cy.waitUntil(() =>sideBar.getMenuButton().should('be.visible').click())
    cy.waitUntil(() =>sideBar.getManualSalesEntryMenu().click({ force: true}))

    cy.wait(1000)

    cy.selectManualFranchise(franchisor,franchiseCode).then(function()
    {
        cy.selectPeriodEndDateByYear(periodEndYear)
    })
});


When('Sales Data is Added and Processed with both Gross Amounts as zero', () => {
    var grossRes = 0
    var grossCom = 0
    var errorMsg = data.errorMessage
    let franchisor = data.franchisor

    cy.get(':nth-child(3) > div > .k-widget > .k-dropdown-wrap > .k-input').then(function($option)
    {
        periodEndDate = $option.text()
    }).then(function()
    {
        cy.log("periodEndDate>>>"+periodEndDate)
        cy.addSalesData(grossRes,grossCom)
    }).then(function()
    {
        cy.processReports(periodEndDate,franchisor).then(function()
        {
            cy.wait(1000)
            cy.get('.k-master-row > [data-field="RoyaltyReportBatchId"]') //parent
            cy.wait(3000)

            cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').then(function($batchValue)
            {
                batchValue = $batchValue.text()
                cy.log("batchValue>>>>>"+batchValue)
                batchManagementPage.getBatchReportStatus().should('not.have.text', errorMsg)
            })
            cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').click('left').then(function()
            {
                cy.wait(3000)
                cy.WaitForStatusToBeComplete(10,0);

            })                    
        })
    })
}); 

When('Sales Data is Added and Processed with Commercial Gross Amount as zero', () => {
    var grossRes = data.grossRes
    var grossCom = 0
    var errorMsg = data.errorMessage
    let franchisor = data.franchisor

    cy.get(':nth-child(3) > div > .k-widget > .k-dropdown-wrap > .k-input').then(function($option)
    {
        periodEndDate = $option.text()
    }).then(function()
    {
        cy.log("periodEndDate>>>"+periodEndDate)
        cy.addSalesData(grossRes,grossCom)
    }).then(function()
    {
        cy.processReports(periodEndDate,franchisor).then(function()
        {
            cy.wait(1000)
            cy.get('.k-master-row > [data-field="RoyaltyReportBatchId"]') //parent
            cy.wait(3000)

            cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').then(function($batchValue)
            {
                batchValue = $batchValue.text()
                cy.log("batchValue>>>>>"+batchValue)
                batchManagementPage.getBatchReportStatus().should('not.have.text', errorMsg)
            })
            cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').click('left').then(function()
            {
                cy.wait(3000)
                cy.WaitForStatusToBeComplete(10,0);

            })                    
        })
    })
});

When('Sales Data is Added and Processed with Residential Gross Amount as zero', () => {
    var grossRes = 0
    var grossCom = data.grossCom
    var errorMsg = data.errorMessage
    let franchisor = data.franchisor

    cy.get(':nth-child(3) > div > .k-widget > .k-dropdown-wrap > .k-input').then(function($option)
    {
        periodEndDate = $option.text()
    }).then(function()
    {
        cy.log("periodEndDate>>>"+periodEndDate)
        cy.addSalesData(grossRes,grossCom)
    }).then(function()
    {
        cy.processReports(periodEndDate,franchisor).then(function()
        {
            cy.wait(1000)
            cy.get('.k-master-row > [data-field="RoyaltyReportBatchId"]') //parent
            cy.wait(3000)

            cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').then(function($batchValue)
            {
                batchValue = $batchValue.text()
                cy.log("batchValue>>>>>"+batchValue)
                batchManagementPage.getBatchReportStatus().should('not.have.text', errorMsg)
            })
            cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').click('left').then(function()
            {
                cy.wait(3000)
                cy.WaitForStatusToBeComplete(10,0);

            })                    
        })
    })
});

And ('Reset Batch ID', () => { 
    var franchisor = data.franchisorBatch
    var franchiseCode = data.franchiseBatch
    var filterValue = data.searchStatusDesc
    var filterOperator = data.filterOperator
    var filterColumnName = data.filterColumnName

    cy.wait(5000)
  // sideBar.getMenuButton().should('be.visible').click()
   sideBar.getBatchManagementMenu().click({ force: true})

   cy.ResetPerioReportsBasedOnFranchise(franchisor,franchiseCode,filterColumnName,filterOperator,filterValue)
})

Then('Verify Royalty Fee and Ad Fee with both Gross Amounts as zero', () => {
    let grossCom = 0
    let grossRes = 0
    let weeksInBusiness
    let batchId
    let url

    var monthList = data.monthList

    var monthsArray1 = data.monthsArray1
    var monthsArray2 = data.monthsArray2
    var monthsArray3 = data.monthsArray3
    var monthsArray4 = data.monthsArray4
    var monthsArray5 = data.monthsArray5
    var monthsArray6 = data.monthsArray6

    let minFee1 = data.minFee1
    let minFee2 = data.minFee2
    let minFee3 = data.minFee3
    let minFee4 = data.minFee4
    let minFee5 = data.minFee5
    let minFee6 = data.minFee6

    let resRoyaltyFeeRate = data.resRoyaltyFeeRate
    let comRoyaltyFeeRate = data.comRoyaltyFeeRate
    let resAdFeeRate = data.resAdFeeRate
    let comAdFeeRate = data.comAdFeeRate
    let techFeeRate = data.techFeeRate

    let resRoyaltyFeeRate2 = data.resRoyaltyFeeRate2
    let comRoyaltyFeeRate2 = data.comRoyaltyFeeRate2
    let resAdFeeRate2 = data.resAdFeeRate2
    let comAdFeeRate2 = data.comAdFeeRate2
    let techFeeRate2 = data.techFeeRate2
    
    cy.wait(3000)
 
  /*   sideBar.getBatchManagementMenu().click({ force: true})
    batchManagementPage.getSearchByDropdown().select('Batch Id').then(() =>
        batchManagementPage.getSearchByDropdown().find('option:selected').should('have.text','Batch Id')
     )
     batchManagementPage.getBatchIDTextbox().type(247544)
     batchManagementPage.getSearchButton().click()
     cy.wait(1000) */
     
    weeksInBusiness=cy.viewReport().then(function()
    {
            if(weeksInBusiness<=500){
            cy.verifyDiscountedMinimumsValues(grossRes,grossCom,monthList,periodEndDate,monthsArray1,monthsArray2,monthsArray3,monthsArray4,monthsArray5,monthsArray6,minFee1,minFee2,minFee3,minFee4,minFee5,minFee6,resRoyaltyFeeRate,comRoyaltyFeeRate,resAdFeeRate,comAdFeeRate,techFeeRate);
               }
               else{
                cy.verifyDiscountedMinimumsValues(grossRes,grossCom,monthList,periodEndDate,monthsArray1,monthsArray2,monthsArray3,monthsArray4,monthsArray5,monthsArray6,minFee1,minFee2,minFee3,minFee4,minFee5,minFee6,resRoyaltyFeeRate2,comRoyaltyFeeRate2,resAdFeeRate2,comAdFeeRate2,techFeeRate2);
               }  
        })
         });


Then('Verify Royalty Fee and Ad Fee with Commercial Gross Amount as zero', () => {
    let grossCom = 0
    let grossRes = data.grossRes

    let weeksInBusiness
    let batchId
    let url

    var monthList = data.monthList

    var monthsArray1 = data.monthsArray1
    var monthsArray2 = data.monthsArray2
    var monthsArray3 = data.monthsArray3
    var monthsArray4 = data.monthsArray4
    var monthsArray5 = data.monthsArray5
    var monthsArray6 = data.monthsArray6

    let minFee1 = data.minFee1
    let minFee2 = data.minFee2
    let minFee3 = data.minFee3
    let minFee4 = data.minFee4
    let minFee5 = data.minFee5
    let minFee6 = data.minFee6

    let resRoyaltyFeeRate = data.resRoyaltyFeeRate
    let comRoyaltyFeeRate = data.comRoyaltyFeeRate
    let resAdFeeRate = data.resAdFeeRate
    let comAdFeeRate = data.comAdFeeRate
    let techFeeRate = data.techFeeRate

    let resRoyaltyFeeRate2 = data.resRoyaltyFeeRate2
    let comRoyaltyFeeRate2 = data.comRoyaltyFeeRate2
    let resAdFeeRate2 = data.resAdFeeRate2
    let comAdFeeRate2 = data.comAdFeeRate2
    let techFeeRate2 = data.techFeeRate2

    cy.wait(3000)
   /*  sideBar.getBatchManagementMenu().click({ force: true})
    batchManagementPage.getSearchByDropdown().select('Batch Id').then(() =>
        batchManagementPage.getSearchByDropdown().find('option:selected').should('have.text','Batch Id')
     )
     batchManagementPage.getBatchIDTextbox().type(247544)
     batchManagementPage.getSearchButton().click()
     cy.wait(1000)

     batchManagementPage.getPeriodEndDate().invoke('text').then(periodEndDate=>{
        cy.log('PeriodEndDate is :' +periodEndDate) */
    
        weeksInBusiness=cy.viewReport().then(function()
        {
                if(weeksInBusiness<=500){
                cy.verifyDiscountedMinimumsValues(grossRes,grossCom,monthList,periodEndDate,monthsArray1,monthsArray2,monthsArray3,monthsArray4,monthsArray5,monthsArray6,minFee1,minFee2,minFee3,minFee4,minFee5,minFee6,resRoyaltyFeeRate,comRoyaltyFeeRate,resAdFeeRate,comAdFeeRate,techFeeRate);
                   }
                   else{
                    cy.verifyDiscountedMinimumsValues(grossRes,grossCom,monthList,periodEndDate,monthsArray1,monthsArray2,monthsArray3,monthsArray4,monthsArray5,monthsArray6,minFee1,minFee2,minFee3,minFee4,minFee5,minFee6,resRoyaltyFeeRate2,comRoyaltyFeeRate2,resAdFeeRate2,comAdFeeRate2,techFeeRate2);
                   }  
            })
        });

Then('Verify Royalty Fee and Ad Fee with Residential Gross Amount as zero', () => {
    let grossCom = data.grossCom
    let grossRes = 0

    let weeksInBusiness
    let batchId
    let url

    var monthList = data.monthList

    var monthsArray1 = data.monthsArray1
    var monthsArray2 = data.monthsArray2
    var monthsArray3 = data.monthsArray3
    var monthsArray4 = data.monthsArray4
    var monthsArray5 = data.monthsArray5
    var monthsArray6 = data.monthsArray6

    let minFee1 = data.minFee1
    let minFee2 = data.minFee2
    let minFee3 = data.minFee3
    let minFee4 = data.minFee4
    let minFee5 = data.minFee5
    let minFee6 = data.minFee6

    let resRoyaltyFeeRate = data.resRoyaltyFeeRate
    let comRoyaltyFeeRate = data.comRoyaltyFeeRate
    let resAdFeeRate = data.resAdFeeRate
    let comAdFeeRate = data.comAdFeeRate
    let techFeeRate = data.techFeeRate

    let resRoyaltyFeeRate2 = data.resRoyaltyFeeRate2
    let comRoyaltyFeeRate2 = data.comRoyaltyFeeRate2
    let resAdFeeRate2 = data.resAdFeeRate2
    let comAdFeeRate2 = data.comAdFeeRate2
    let techFeeRate2 = data.techFeeRate2

    cy.wait(3000)
   /*  sideBar.getBatchManagementMenu().click({ force: true})
    batchManagementPage.getSearchByDropdown().select('Batch Id').then(() =>
        batchManagementPage.getSearchByDropdown().find('option:selected').should('have.text','Batch Id')
     )
     batchManagementPage.getBatchIDTextbox().type(247544)
     batchManagementPage.getSearchButton().click()
     cy.wait(1000)

     batchManagementPage.getPeriodEndDate().invoke('text').then(periodEndDate=>{
        cy.log('PeriodEndDate is :' +periodEndDate) */
    
        weeksInBusiness=cy.viewReport().then(function()
        {
                if(weeksInBusiness<=500){
                cy.verifyDiscountedMinimumsValues(grossRes,grossCom,monthList,periodEndDate,monthsArray1,monthsArray2,monthsArray3,monthsArray4,monthsArray5,monthsArray6,minFee1,minFee2,minFee3,minFee4,minFee5,minFee6,resRoyaltyFeeRate,comRoyaltyFeeRate,resAdFeeRate,comAdFeeRate,techFeeRate);
                   }
                   else{
                    cy.verifyDiscountedMinimumsValues(grossRes,grossCom,monthList,periodEndDate,monthsArray1,monthsArray2,monthsArray3,monthsArray4,monthsArray5,monthsArray6,minFee1,minFee2,minFee3,minFee4,minFee5,minFee6,resRoyaltyFeeRate2,comRoyaltyFeeRate2,resAdFeeRate2,comAdFeeRate2,techFeeRate2);
                   }  
            })
        });     
                    
    
    

    
    
       

