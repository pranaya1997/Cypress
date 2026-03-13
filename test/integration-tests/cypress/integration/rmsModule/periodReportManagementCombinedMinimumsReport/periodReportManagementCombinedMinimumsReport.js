/// <reference types="Cypress" />

import { When, Then, Given, And, After } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import ManualSalesEntryPage from '../../../support/page-objects/manualSalesEntryPage';
import HomePage from '../../../support/page-objects/homePage';
import PeriodReportManagementPage from '../../../support/page-objects/periodReportManagementPage';
import ContractManagementPage from '../../../support/page-objects/contractManagementPage';
import BatchManagementPage from '../../../support/page-objects/batchManagementPage';

const sideBar = new SideBar();
const manualSalesEntryPage = new ManualSalesEntryPage();
const homePage = new HomePage();
const periodReportManagementPage = new PeriodReportManagementPage();
const contractManagementPage = new ContractManagementPage();
const batchManagementPage = new BatchManagementPage();

let data = {};

var planFlag = false
var rpiFlag = false
var minSalesFlag = false
var eqRowRRP

var periodEndDate
var batchValue

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('periodReportManagementCombinedMinimumsReportData').then(function(jsonData)
    {
        data = jsonData
    })
});

//------------------------------------------------------------

Given('Franchise Details for Contract Management', () => {
    var concept = data.concept
    var franchisor = data.franchisor
    var franchise = data.franchise

    cy.waitUntil(() =>sideBar.getMenuButton().click())
    cy.waitUntil(() =>sideBar.getRMSMenu().click())
    cy.waitUntil(() =>sideBar.getContractMMenu().click({ force: true})).wait(2000)

    cy.waitUntil(() =>contractManagementPage.getConceptDropdown().should('be.visible'))
    cy.waitUntil(() =>contractManagementPage.getFranchisorDropdown().should('be.visible'))
    cy.waitUntil(() =>contractManagementPage.getFranchiseDropdown().should('be.visible'))

    cy.selectContract(concept,franchisor,franchise)
})

When('Royalty Contract Id is selected', () => {
    var royaltyContractId = data.royaltyContractId

    cy.waitUntil(() =>contractManagementPage.getContractRowID(royaltyContractId).should('be.visible')).then(function()
    {
        contractManagementPage.getContractRowID(royaltyContractId).click({force:true}).then(function()
        {
            if(cy.waitUntil(() =>contractManagementPage.getStatus().should('contain','Active')))
            {
                cy.log("Status Is ACTIVE...!")
                contractManagementPage.getRoyaltiesTab().click().then(function()
                {
                    cy.wait(3000)
                })
            }
        })
    })
})

//------------------------------------------------------------

Then('Plan Type should exist else Create Plan Type', () => {
    var planType = data.planType

    cy.get('#rrp-table>table>tbody').then(function($el)
    {
        if($el.text()=='')
        {
            cy.createPlanType(planType)
            planFlag = true
        }
    })
});

//------------------------------------------------------------

And('Plan Id is selected', () => {
    var rowCount = 0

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
    })
});

Then('Data should be added in the Royalty Rate Plan Items Table', () => {
    var ratePlanItemType = data.ratePlanItemType
    var WIBStart = data.WIBStart
    var WIBEnd = data.WIBEnd
    var scaleBegins = data.scaleBegins
    var scaleEnds = data.scaleEnds

    var id = []

    var max

    cy.addRoyaltyRatePlanItems(ratePlanItemType,WIBStart,WIBEnd,scaleBegins,scaleEnds).then(function()
    {
        rpiFlag = true
        // cy.waitUntil(() =>cy.get('.k-loading-image').should('not.be.visible')).then(function()
        // {
        //     cy.get('#rpit-table > .k-selectable > tbody > tr').each(($el, index, $list) =>
        //     {
        //         id[index] = $el.find('td:nth-child(2)>button>span').text()
        //     }).then(function()
        //     {
        //         max = Math.max(...id)
        //     }).then(function()
        //     {
        //         cy.log("max>>>"+max)
        //         cy.get('#rpit-table > .k-selectable > tbody > tr').each(($el, index, $list) =>
        //         {
        //             if($el.find('td:nth-child(2)>button>span').text()==max)
        //             {
        //                 eqRowRRP = index
        //                 cy.log("inside if>>>>"+eqRowRRP)
        //             }
        //         })
        //     })
        // })
    })
});

Then('Data should be added in the Minimum Sales Table', () => {
    var feeType = data.feeType
    var minFeeFrequency = data.minFeeFrequency
    var minScaleBasedOn = data.minScaleBasedOn
    var minWIBStart = data.minWIBStart
    var minWIBEnd = data.minWIBEnd
    var minFee = data.minFee
    var grossSalesAmt = data.grossSalesAmt

    cy.addMinimumSales(feeType,minFeeFrequency,minScaleBasedOn,minWIBStart,minWIBEnd,minFee,grossSalesAmt).then(function()
    {
        contractManagementPage.getSaveBtn().click()
        cy.wait(3000)
        cy.log("Records of  Minimum Sales / Fee Scales Saved Successfully...!")
    }).then(function()
    {
        minSalesFlag = true
    })
});

Then('Data should be added in the Service Category Grid', () => {
    var serviceCatType = data.serviceCatType
    var resRoyaltyFeeRate = data.resRoyaltyFeeRate
    var comRoyaltyFeeRate = data.comRoyaltyFeeRate
    var resAdFeeRate = data.resAdFeeRate
    var comAdFeeRate = data.comAdFeeRate
    var techFeeRate = data.techFeeRate

    var id = []

    var max

    cy.wait(5000)

    //cy.waitUntil(() =>cy.get('.k-loading-image').should('not.be.visible')).then(function()
   // {
        cy.get('#rpit-table > .k-selectable > tbody > tr').each(($el, index, $list) =>
        {
            id[index] = $el.find('td:nth-child(2)>button>span').text()
        }).then(function()
        {
            max = Math.max(...id)
        }).then(function()
        {
            cy.log("max>>>"+max)
            cy.get('#rpit-table > .k-selectable > tbody > tr').each(($el, index, $list) =>
            {
                if($el.find('td:nth-child(2)>button>span').text()==max)
                {
                    eqRowRRP = index
                    cy.log("inside if>>>>"+eqRowRRP)
                }
            })
        }).then(function()
        {
            cy.waitUntil(() =>contractManagementPage.getRRPIDService(eqRowRRP).should('exist').should('be.visible'))
            contractManagementPage.getRRPIDService(eqRowRRP).click({force:true}).then(function()
            {
                cy.addServiceCategoryPeriodReport(serviceCatType,resRoyaltyFeeRate,comRoyaltyFeeRate,resAdFeeRate,comAdFeeRate,techFeeRate)
            })
        })
    });
    // cy.waitUntil(() =>contractManagementPage.getRRPIDService(eqRowRRP).should('exist').should('be.visible'))
    // contractManagementPage.getRRPIDService(eqRowRRP).click({force:true}).then(function()
    // {
    //     cy.addServiceCategoryPeriodReport(serviceCatType,resRoyaltyFeeRate,comRoyaltyFeeRate,resAdFeeRate,comAdFeeRate,techFeeRate)
    // })
//})

//------------------------------------------------------------

Given('Franchise Details for Sales Data', () => {
    var franchisor = data.franchisor
    var franchiseCode = data.franchiseCode
    var peariodEndYear = data.peariodEndYear

    cy.waitUntil(() =>sideBar.getMenuButton().should('be.visible').click())
    cy.waitUntil(() =>sideBar.getManualSalesEntryMenu().click({ force: true}))

    cy.wait(1000)

    cy.selectManualFranchise(franchisor,franchiseCode).then(function()
    {
        cy.wait(1000)
        cy.selectPeriodEndDateByYear(peariodEndYear)
    })
});

When('Sales Data is Added', () => {
    var grossRes = data.grossRes
    var grossCom = data.grossCom

    cy.get(':nth-child(3) > div > .k-widget > .k-dropdown-wrap > .k-input').then(function($option)
    {
        periodEndDate = $option.text()
    }).then(function()
    {
        cy.log("periodEndDate>>>"+periodEndDate)
        cy.addSalesData(grossRes,grossCom)
    })
});

And('Report is Processed', () => {
    var errorMsg = data.statusErrorMsg

    cy.processReports(periodEndDate).then(function()
    {
        cy.waitUntil(() =>cy.get('bm-batches.ng-isolate-scope > .ng-isolate-scope > .wrapper > img').should('not.be.visible'))
        cy.wait(1000)
        cy.get('.k-master-row > [data-field="RoyaltyReportBatchId"]')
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
            batchManagementPage.getSelectedBatchReportStatus().should('not.have.text', errorMsg)
        })                    
    })
});

And('Batch ID is Reset', () => {
    cy.wait(3000)
    cy.deleteMonthRecord(batchValue)
});

Then('Verify Sales Tab Data', () => {
    var format = new Intl.NumberFormat('en-US', {style: 'currency', currency:'USD', minimumFractionDigits: 2});

    var resValue = format.format(data.grossRes)
    var comValue = format.format(data.grossCom)

    var serviceCategory = data.serviceCategory

    cy.viewReportPeriodReport(1920,1080).then(function()
    {
        cy.wait(3000)
        var resSales
        var comSales

        cy.get('.cm-sales-wrap > .ng-isolate-scope > #sc-table > .k-grid-footer > .k-grid-footer-wrap > table > tbody > .k-footer-template').each(($element, index, $list) =>
        {
            resSales = $element.find(':nth-child(4)').text()
            comSales = $element.find(':nth-child(5)').text()
        }).then(function()
        {
            expect(resValue).to.equal(resSales)
            expect(comValue).to.equal(comSales)
        })
    })
});

And('Verify POS Transactions Tab Data', () => {
    var format = new Intl.NumberFormat('en-US', {style: 'currency', currency:'USD', minimumFractionDigits: 2});

    var resValue = format.format(data.grossRes)
    var comValue = format.format(data.grossCom)

    periodReportManagementPage.getPOSTransactionsTab().click().then(function()
    {
        periodReportManagementPage.getPostTabRes().then(function($element)
        {
            cy.log("getPostTabRes>>>"+$element.text())
            expect($element.text()).to.equal(resValue)
        })
        periodReportManagementPage.getPostTabCom().then(function($element)
        {
            cy.log("getPostTabCom>>>"+$element.text())
            expect($element.text()).to.equal(comValue)
        })
    })
});


Then('Verify Populate Staging and Mark Invoices Posted buttons are displaying in Invoice Royalty Batch popup',()=>{
    var statusErrorMsg = data.statusErrorMsg
    var status1 = data.status1
    batchManagementPage.getRefresh().click({force:true}).wait(2000)
    cy.reload()
    batchManagementPage.getBatchIdButton().should('be.visible')
    batchManagementPage.getBatchIdButton().click({force:true})
    batchManagementPage.getBatchReportStatus().should('have.text', status1)
    batchManagementPage.getSelectedBatchReportStatus().should('have.text', status1)
    batchManagementPage.getInvoiceFileBtn().click()
    cy.wait(4000)
    batchManagementPage.getInvoiceRoyaltyBatchRows().then(rows=>{
        const invoiceRows = rows.length
        cy.log(invoiceRows)

            batchManagementPage.getPopulateStagingBtn().should('be.visible')
            batchManagementPage.getMarkAsPostedBtn().should('be.visible')
    })
});

And('Verify validation message when Mark as Posted is clicked without clicking on Populate Staging',()=>{
    var rowCount = data.rowCount
    cy.wait(2000)
    batchManagementPage.getMarkAsPostedBtn().click()
    cy.xpath("//*[contains(text(),'Please click on \"Populate Staging\" and then click on \"Mark as posted\" again!')]").should('be.visible')
    cy.get('bm-finance-integration-invoice-grid > div > div.k-grid.k-widget.k-grid-display-block > div.k-grid-content.k-auto-scrollable > table > tbody > tr').should('have.length', rowCount)
})

And('Verify the batch status changed to posted while marking invoice posted manually',()=>{
    var feeCalcCmpltStatus = data.status1
    var postedStatus = data.status2
    cy.wait(2000)
    batchManagementPage.getPopulateStagingBtn().click()
    cy.xpath("//*[contains(text(),'Successfully populated the royalty batches to staging')]").should('be.visible')
    batchManagementPage.getInvoiceRoyaltyBatchCloseBtn().click()
    batchManagementPage.getBatchIdButton().should('be.visible')
    batchManagementPage.getBatchReportStatus().should('have.text', feeCalcCmpltStatus)
    batchManagementPage.getInvoiceFileBtn().click()
    cy.wait(4000)
    batchManagementPage.getMarkAsPostedBtn().click()
    batchManagementPage.getStatusOfBatch().eq(0).should('have.text',postedStatus)
})

And('Void the batch and verify invoiceFile button is disabled',()=>{
    //Verify the batch is voided and the reversed invoice count is same as the invoice count in the batch. Voiding batch helps to reuse the period end date
    var voidedBatchStatus = data.status3
    var rowCount = data.rowCount
    cy.resetBatchStatusToVoid()
    cy.wait(5000)
    batchManagementPage.getPopulateStagingAndMarkAsVoidedBtn().should('be.visible')
    cy.get('bm-finance-integration-invoice-reversal-grid > div > div.k-grid.k-widget.k-grid-display-block > div.k-grid-content.k-auto-scrollable > table > tbody > tr').should('have.length',rowCount)
    batchManagementPage.getPopulateStagingAndMarkAsVoidedBtn().click({force:true})
    batchManagementPage.getBatchIdButton().should('be.visible')
    batchManagementPage.getBatchIdButton().click({force:true})
    batchManagementPage.getStatusOfBatch().eq(0).should('have.text',voidedBatchStatus)
    batchManagementPage.getRefresh().click({force:true}).wait(2000)
    batchManagementPage.getBatchIdButton().should('be.visible')
    batchManagementPage.getBatchIdButton().click({force:true})
    batchManagementPage.getInvoiceFileBtn().should('be.disabled')
})

//--------------------------------------------------------
//--------------------------------------------------------

// after(() => {

//     var concept = data.concept
//     var franchisor = data.franchisor
//     var franchise = data.franchise  

//     var royaltyContractId = data.royaltyContractId

//     cy.wait(3000)
//     cy.viewport(1000, 660)

//         cy.wait(2000)
//         cy.visit("https://portal-test.dwyergroup.com/ContractManagement").then(function()
//         {
//             cy.wait(1500)
//             cy.selectContract(concept,franchisor,franchise).then(function()
//             {
//                 cy.waitUntil(() =>contractManagementPage.getContractRowID(royaltyContractId).should('be.visible')).then(function()
//                 {
//                     contractManagementPage.getContractRowID(royaltyContractId).click({force:true}).then(function()
//                     {
//                         cy.waitUntil(() =>cy.get('[ng-bind="tabName"]:nth-child(2)').contains("royalties").should('be.visible')).click().then(function()
//                         {
//                             contractManagementPage.getPlanID(1).should('be.visible').click({force:true}).wait(3000).then(function()
//                             {
//                                 cy.log("Flag values>>>>"+planFlag+rpiFlag+minSalesFlag)
//                                 if(planFlag==true)
//                                 {
//                                     cy.get('#rrp-table > .k-selectable > tbody > .ng-scope > .k-command-cell > .k-button').click({force:true})
//                                 }
//                                 else
//                                 {
//                                     if(rpiFlag==true)
//                                     {
//                                         cy.get('#rpit-table > .k-selectable > tbody > tr:eq('+eqRowRRP+') > td:eq(-1) > a').click({force:true})
//                                     }
//                                     if(minSalesFlag==true)
//                                     {
//                                         cy.xpath('/html/body/div[1]/div[2]/div/cm-sections/div/div[3]/cm-royalties/form/div/div[2]/cm-royalty-contract-rate-plan-minimums/div/table/tbody/tr[1]/td[11]/a').click()
//                                     }
//                                 }
//                             }).then(function()
//                             {
//                                 contractManagementPage.getSaveBtn().click()
//                             })
//                         })
//                     })
//                 })
//             })
//         })   
// });