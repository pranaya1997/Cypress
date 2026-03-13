/// <reference types="Cypress" />

import { When, Then, Given, And, After } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import ContractManagementPage from '../../../support/page-objects/contractManagementPage';
import BatchManagementPage from '../../../support/page-objects/batchManagementPage';
import PeriodReportManagementPage from '../../../support/page-objects/periodReportManagementPage';
import ManualSalesEntryPage from '../../../support/page-objects/manualSalesEntryPage';

const sideBar = new SideBar();
const contractManagementPage = new ContractManagementPage();
const batchManagementPage = new BatchManagementPage();
const periodReportManagementPage = new PeriodReportManagementPage();
const manualSalesEntryPage = new ManualSalesEntryPage();

let data = {};

var batchValue

var periodEndDate

let contractWIB //from report
var royaltyFees //from report
var adFees //from report
var techFees //from report

var tableRoyaltyMin
var tableAdMin
var tableTechMin

let calculatedAdFee
let calculatedRoyaltyFee
let calculatedTechFee

var grossRes
var grossCom

var salesRes //from sales tab
var salesCom //from sales tab

var totalRoyalty //from royalty Tab
var totalAdFees //from adFees Tab

var totalSales //from batch table

var serviceCatResRoyalty //from contract table
var serviceCatComRoyalty //from contract table
var serviceCatResAdFees //from contract table
var serviceCatComAdFees //from contract table
var serviceCatTechFees //from contract table

var adFrequency //>>new
var royaltyFrequency //>>new
var techFrequency //>>new

var reportFrequency //>>new

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('techFeeMinimumData').then(function(jsonData)
    {
        data = jsonData
    }).then(function()
    {
        var concept = data.concept
        var franchisor = data.franchisor
        var franchise = data.franchise
        
        var royaltyContractId = data.royaltyContractId

        var planType = data.planType

        var ratePlanItemType = data.ratePlanItemType
        var WIBStart = data.WIBStart
        var WIBEnd = data.WIBEnd
        var scaleBegins = data.scaleBegins
        var scaleEnds = data.scaleEnds

        var serviceCatType = data.serviceCatType
        var resRoyaltyFeeRate = data.resRoyaltyFeeRate
        var comRoyaltyFeeRate = data.comRoyaltyFeeRate
        var resAdFeeRate = data.resAdFeeRate
        var comAdFeeRate = data.comAdFeeRate
        var techFeeRate = data.techFeeRate

        var feeType1 = data.feeType1
        var minFeeFrequency1 = data.minFeeFrequency1
        var minScaleBasedOn1 = data.minScaleBasedOn1
        var minWIBStart1 = data.minWIBStart1
        var minWIBEnd1 = data.minWIBEnd1
        var minFee1 = data.minFee1

        cy.wait(3000)
        cy.log('Check if Contract Exists with all the requirements').then(function()
        {
            sideBar.getMenuButton().click()
            sideBar.getRMSMenu().click({force:true}) 
            sideBar.getContractMMenu().click({ force: true}).wait(5000) 

            cy.waitUntil(() =>contractManagementPage.getConceptDropdown().should('be.visible'))
            cy.waitUntil(() =>contractManagementPage.getFranchisorDropdown().should('be.visible'))
            cy.waitUntil(() =>contractManagementPage.getFranchiseDropdown().should('be.visible'))

            cy.selectContract(concept,franchisor,franchise).then(function()
            {
                cy.addTechFeeContract(royaltyContractId,planType,ratePlanItemType,WIBStart,WIBEnd,scaleBegins,scaleEnds,serviceCatType,resRoyaltyFeeRate,comRoyaltyFeeRate,resAdFeeRate,comAdFeeRate,techFeeRate,feeType1,minFeeFrequency1,minScaleBasedOn1,minWIBStart1,minWIBEnd1,minFee1)
            })
        })
    })
});

//--------------------------------------------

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

And('Reset Batch ID', () => {
    var franchisor = data.franchisor
    var franchiseCode = data.franchise
    var filterValue = data.searchStatusDesc
    var filterOperator = data.filterOperator
    var filterColumnName = data.filterColumnName

    cy.wait(5000)
  // sideBar.getMenuButton().should('be.visible').click()
   sideBar.getBatchManagementMenu().click({ force: true})

   cy.ResetPerioReportsBasedOnFranchise(franchisor,franchiseCode,filterColumnName,filterOperator,filterValue)
});

When('Sales Data is Added and Processed with Gross Commercial Amount as zero', () => {
    // var grossRes = data.grossRes
    // var grossCom = 0
    grossRes = data.grossRes
    grossCom = 0
    var errorMsg = data.errorMessage

    cy.get(':nth-child(3) > div > .k-widget > .k-dropdown-wrap > .k-input').then(function($option)
    {
        periodEndDate = $option.text()
    }).then(function()
    {
        cy.log("periodEndDate>>>"+periodEndDate)
        cy.addSalesData(grossRes,grossCom)
    }).then(function()
    {
        cy.processReports(periodEndDate).then(function()
        {
            cy.wait(1000)
            cy.get('.k-master-row > [data-field="RoyaltyReportBatchId"]') //parent
            cy.wait(3000)

            cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').then(function($batchValue)
            {
                batchValue = $batchValue.text()
                cy.log("batchValue>>>>>"+batchValue)
                batchManagementPage.getBatchReportStatus().should('not.have.text', errorMsg)
                periodReportManagementPage.getTotalSalesFromBatchTable().then(function($value)
                {
                    totalSales = $value.text()
                    totalSales = Number(totalSales.replace(/[^0-9.-]+/g,""))
                    cy.log("totalSales>>>"+totalSales)
                })
            })
            cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').click('left').then(function()
            {
                cy.wait(3000)
                cy.WaitForStatusToBeComplete(10,0);
            })                    
        })
    })
})

When('Sales Data is Added and Processed with Gross Residential Amount as zero', () => {
    // var grossRes = 0
    /// var grossCom = data.grossCom
    grossRes = 0
    grossCom = data.grossCom
    var errorMsg = data.errorMessage

    cy.get(':nth-child(3) > div > .k-widget > .k-dropdown-wrap > .k-input').then(function($option)
    {
        periodEndDate = $option.text()
    }).then(function()
    {
        cy.log("periodEndDate>>>"+periodEndDate)
        cy.addSalesData(grossRes,grossCom)
    }).then(function()
    {
        cy.processReports(periodEndDate).then(function()
        {
            cy.wait(1000)
            cy.get('.k-master-row > [data-field="RoyaltyReportBatchId"]') //parent
            cy.wait(3000)

            cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').then(function($batchValue)
            {
                batchValue = $batchValue.text()
                cy.log("batchValue>>>>>"+batchValue)
                batchManagementPage.getBatchReportStatus().should('not.have.text', errorMsg)
                periodReportManagementPage.getTotalSalesFromBatchTable().then(function($value)
                {
                    totalSales = $value.text()
                    totalSales = Number(totalSales.replace(/[^0-9.-]+/g,""))
                    cy.log("totalSales>>>"+totalSales)
                })
            })
            cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').click('left').then(function()
            {
                cy.wait(3000)
                batchManagementPage.getSelectedBatchReportStatus().should('not.have.text', errorMsg)
            })                    
        })
    })
})

When('Sales Data is Added and Processed with Gross Commercial Amount and Gross Residential as zero', () => {
    // var grossRes = 0
    // var grossCom = 0
    grossRes = 0
    grossCom = 0
    var errorMsg = data.errorMessage

    cy.get(':nth-child(3) > div > .k-widget > .k-dropdown-wrap > .k-input').then(function($option)
    {
        periodEndDate = $option.text()
    }).then(function()
    {
        cy.log("periodEndDate>>>"+periodEndDate)
        cy.addSalesData(grossRes,grossCom)
    }).then(function()
    {
        cy.processReports(periodEndDate).then(function()
        {
            cy.wait(1000)
            cy.get('.k-master-row > [data-field="RoyaltyReportBatchId"]') //parent
            cy.wait(3000)

            cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').then(function($batchValue)
            {
                batchValue = $batchValue.text()
                cy.log("batchValue>>>>>"+batchValue)
                batchManagementPage.getBatchReportStatus().should('not.have.text', errorMsg)
                periodReportManagementPage.getTotalSalesFromBatchTable().then(function($value)
                {
                    totalSales = $value.text()
                    totalSales = Number(totalSales.replace(/[^0-9.-]+/g,""))
                    cy.log("totalSales>>>"+totalSales)
                })
            })
            cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').click('left').then(function()
            {
                cy.wait(3000)
                batchManagementPage.getSelectedBatchReportStatus().should('not.have.text', errorMsg)
            })                    
        })
    })
})

When('Sales Data is Added and Processed with Gross Commercial and Gross Residential Amount as non-zero', () => {
    // var grossRes = data.grossRes
    // var grossCom = data.grossCom
    grossRes = data.grossRes
    grossCom = data.grossCom
    var errorMsg = data.errorMessage

    cy.get(':nth-child(3) > div > .k-widget > .k-dropdown-wrap > .k-input').then(function($option)
    {
        periodEndDate = $option.text()
    }).then(function()
    {
        cy.log("periodEndDate>>>"+periodEndDate)
        cy.addSalesData(grossRes,grossCom)
    }).then(function()
    {
        cy.processReports(periodEndDate).then(function()
        {
            cy.wait(1000)
            cy.get('.k-master-row > [data-field="RoyaltyReportBatchId"]') //parent
            cy.wait(3000)

            cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').then(function($batchValue)
            {
                batchValue = $batchValue.text()
                cy.log("batchValue>>>>>"+batchValue)
                batchManagementPage.getBatchReportStatus().should('not.have.text', errorMsg)
                periodReportManagementPage.getTotalSalesFromBatchTable().then(function($value)
                {
                    totalSales = $value.text()
                    totalSales = Number(totalSales.replace(/[^0-9.-]+/g,""))
                    cy.log("totalSales>>>"+totalSales)
                })
            })
            cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').click('left').then(function()
            {
                cy.wait(3000)
                batchManagementPage.getSelectedBatchReportStatus().should('not.have.text', errorMsg)
            })                    
        })
    })
})

And('Proceed to View Report', () => {
    cy.get('button[ng-show="dataItem.RoyaltyReportBatchId"]').should('be.visible').click().then(function()
    {
        cy.viewReport().then(function()
        {
            periodReportManagementPage.getContractWIB().then(function($value)
            {
                contractWIB = Number($value.text())
                cy.log('contractWIB>>>'+contractWIB)
            })
            periodReportManagementPage.getRoyaltyFeesValue().then(function($value)
            {
                royaltyFees = $value.text()
                royaltyFees = Number(royaltyFees.replace(/[^0-9.-]+/g,""))
                cy.log('royalty>>>'+royaltyFees)
            })
            periodReportManagementPage.getAdFeesValue().then(function($value)
            {
                adFees = $value.text()
                adFees = Number(adFees.replace(/[^0-9.-]+/g,""))
                cy.log('ad>>>'+adFees)
            })
            periodReportManagementPage.getTechFeesValue().then(function($value)
            {
                techFees = $value.text()
                techFees = Number(techFees.replace(/[^0-9.-]+/g,""))
                cy.log('tech>>>'+techFees)
            })
            periodReportManagementPage.getSalesTabResAmount().then(function($value)
            {
                salesRes = $value.text()
                salesRes = Number(salesRes.replace(/[^0-9.-]+/g,""))
                cy.log('salesRes>>>'+salesRes)
            })
            periodReportManagementPage.getSalesTabComAmount().then(function($value)
            {
                salesCom = $value.text()
                salesCom = Number(salesCom.replace(/[^0-9.-]+/g,""))
                cy.log('salesCom>>>'+salesCom)
            })
            periodReportManagementPage.getRoyaltyTab().click().then(function()
            {
                periodReportManagementPage.getRoyaltyTabTotalAmount().then(function($value)
                {
                    totalRoyalty = $value.text()
                    totalRoyalty = Number(totalRoyalty.replace(/[^0-9.-]+/g,""))
                    cy.log("totalRoyalty>>>"+totalRoyalty)
                })
            })
            periodReportManagementPage.getAdFeesTab().click().then(function()
            {
                periodReportManagementPage.getAdFeesTotalAmount().then(function($value)
                {
                    totalAdFees = $value.text()
                    totalAdFees = Number(totalAdFees.replace(/[^0-9.-]+/g,""))
                    cy.log("totalAdFees>>>"+totalAdFees)
                })
            })
        })
    })
})


Then('Fetch all Values for Verification', () => {
    var concept = data.concept
    var franchisor = data.franchisor
    var franchise = data.franchise
    var royaltyContractId = data.royaltyContractId
    // var grossCom = 0
    // var grossRes = data.grossRes

    cy.wait(2000)
    cy.visit('https://portal-test.dwyergroup.com/ContractManagement')
    cy.wait(2000)

    cy.waitUntil(() =>contractManagementPage.getConceptDropdown().should('be.visible'))
    cy.waitUntil(() =>contractManagementPage.getFranchisorDropdown().should('be.visible'))
    cy.waitUntil(() =>contractManagementPage.getFranchiseDropdown().should('be.visible'))

    cy.selectContract(concept,franchisor,franchise).then(function()
    {
        contractManagementPage.getContractRowID(royaltyContractId).click({force:true}).then(function()
        {
            cy.wait(1000)
            contractManagementPage.getRoyaltiesTab().click().then(function()
            {
                cy.wait(5000)
                contractManagementPage.getPlanID(1).should('be.visible').click({force:true})
            }).then(function()
            {
                cy.get('#rpit-table>table>tbody').find('tr').each(($el, index, $list) =>
                {
                    var grossTotal = Number(grossCom+grossRes)

                    var scaleBegins = $el.find('td:nth-child(6)').text()
                    var scaleEnds = $el.find('td:nth-child(7)').text()
                    var WIBStart = $el.find('td:nth-child(4)').text()
                    var WIBEnd = $el.find('td:nth-child(5)').text()

                    scaleBegins = Number(scaleBegins.replace(/[^0-9.-]+/g,""))
                    scaleEnds = Number(scaleEnds.replace(/[^0-9.-]+/g,""))
                    WIBStart = Number(WIBStart.replace(/[^0-9.-]+/g,""))
                    WIBEnd = Number(WIBEnd.replace(/[^0-9.-]+/g,""))

                    if(scaleBegins<=grossTotal && grossTotal<=scaleEnds)
                    {
                        if(WIBStart<=contractWIB && contractWIB<=WIBEnd)
                        {
                            $el.find('td:nth-child(2)>button').click()
                            cy.log("scaleBegins>>>"+scaleEnds)
                            cy.log("scaleEnds>>>"+scaleEnds)
                            cy.log("WIBStart>>>"+WIBStart)
                            cy.log("WIBEnd>>>"+WIBEnd)
                        }
                    }
                }).then(function()
                {
                    cy.wait(3000)
                    cy.get('#sc-table>table>tbody').find('tr').each(($el, index, $list) =>
                    {
                        serviceCatResRoyalty = $el.find('td:nth-child(4)').text()
                        serviceCatComRoyalty = $el.find('td:nth-child(5)').text()
                        serviceCatResAdFees = $el.find('td:nth-child(6)').text()
                        serviceCatComAdFees = $el.find('td:nth-child(7)').text()
                        serviceCatTechFees = $el.find('td:nth-child(9)').text()

                        serviceCatResRoyalty = Number(serviceCatResRoyalty.replace(/[^0-9.-]+/g,""))
                        serviceCatComRoyalty = Number(serviceCatComRoyalty.replace(/[^0-9.-]+/g,""))
                        serviceCatResAdFees = Number(serviceCatResAdFees.replace(/[^0-9.-]+/g,""))
                        serviceCatComAdFees = Number(serviceCatComAdFees.replace(/[^0-9.-]+/g,""))
                        serviceCatTechFees = Number(serviceCatTechFees.replace(/[^0-9.-]+/g,""))
                    })
                }).then(function()
                {
                    cy.log("service cat data>>>>"+serviceCatResRoyalty+','+serviceCatComRoyalty+','+serviceCatResAdFees+','+serviceCatComAdFees+','+serviceCatTechFees)
                    
                    cy.get('cm-royalty-contract-rate-plan-minimums>div>table>tbody').find('tr').each(($el, index, $list) =>
                    {
                        var feeType = $el.find('td[data-field="RoyaltyFeeTypeId"]').text()
                        let WIBStart = Number($el.find('td[data-field="WeeksInBusinessStart"]').text())
                        let WIBEnd = Number($el.find('td[data-field="WeeksInBusinessEnd"]').text())
                        var minimumFee = $el.find('td[data-field="FeeFixedRateAmount"]').text()

                        var minFeeFrequency = $el.find('td[data-field="RoyaltyPeriodFrequencyId"]').text() //>new
                
                        if(feeType == "Technology Fee")
                        {
                            if(WIBStart<=contractWIB && contractWIB<=WIBEnd)
                            {
                                tableTechMin = Number(minimumFee.replace(/[^0-9.-]+/g,""))
                                cy.log('tableTechMin>>>>'+tableTechMin)
                                cy.log("WIBStart>>>"+WIBStart)
                                cy.log("WIBEnd>>>"+WIBEnd)
                                techFrequency = minFeeFrequency //>new
                                cy.log("techFeeFrequency>>>"+techFrequency) //>new
                            }
                        }

                        if(feeType == "Ad / MAP Fee")
                        {
                            if(WIBStart<=contractWIB && contractWIB<=WIBEnd)
                            {
                                tableAdMin = Number(minimumFee.replace(/[^0-9.-]+/g,""))
                                cy.log('tableAdMin>>>>'+tableAdMin)
                                cy.log("WIBStart>>>"+WIBStart)
                                cy.log("WIBEnd>>>"+WIBEnd)
                                adFrequency = minFeeFrequency //>new
                                cy.log("adFeeFrequency>>>"+adFrequency) //>new
                            }
                        }
                        if(feeType == "Royalty / License Fee")
                        {
                            if(WIBStart<=contractWIB && contractWIB<=WIBEnd)
                            {
                                tableRoyaltyMin = Number(minimumFee.replace(/[^0-9.-]+/g,""))
                                cy.log("tableRoyaltyMin>>>>"+tableRoyaltyMin)
                                cy.log("WIBStart>>>"+WIBStart)
                                cy.log("WIBEnd>>>"+WIBEnd)
                                royaltyFrequency = minFeeFrequency //>new
                                cy.log("royaltyFeeFrequency>>>"+royaltyFrequency) //>new
                            }
                        }
                    })
                }).then(function()
                {
                    let resAd = (serviceCatResAdFees/100)*grossRes
                    let comAd = (serviceCatComAdFees/100)*grossCom
                    calculatedAdFee = resAd+comAd
        
                    let resRoyalty = (serviceCatResRoyalty/100)*grossRes
                    let comRoyalty = (serviceCatComRoyalty/100)*grossCom
                    calculatedRoyaltyFee = resRoyalty+comRoyalty

                    calculatedTechFee = (serviceCatTechFees/100)*(grossRes+grossCom)
        
                    cy.log("Calculated Ad Fee Rate>>>>>"+calculatedAdFee)
                    cy.log("Calculated Royalty Fee Rate>>>>>"+calculatedRoyaltyFee)    
                    cy.log("Calculated Tech Fee Rate>>>>>"+calculatedTechFee)    
                })
            })
        })
    })
})

And('Verify Report Data Values', () => {
    // var grossCom = 0
    // var grossRes = data.grossRes

    var year = data.periodEndYear //>>new
    var month = 0 //>>new
    var day = 1 //>>new

    expect(salesRes).to.equal(grossRes)
    expect(salesCom).to.equal(grossCom)

    expect(totalRoyalty).to.equal(calculatedRoyaltyFee)
    expect(totalAdFees).to.equal(calculatedAdFee)

    if(reportFrequency==techFrequency)
    {
        expect(techFees).to.equal(Math.max(calculatedTechFee,tableTechMin))
    }
    else
    {
        if(techFrequency=="Monthly")
        {
            cy.checkMonthlyFrequency(periodEndDate,year,month,day,techFees,calculatedTechFee,tableTechMin)
        }
    }
    if(reportFrequency==royaltyFrequency)
    {
        expect(royaltyFees).to.equal(Math.max(calculatedRoyaltyFee,tableRoyaltyMin))
    }
    else
    {
        if(royaltyFrequency=="Monthly")
        {
            cy.checkMonthlyFrequency(periodEndDate,year,month,day,royaltyFees,calculatedRoyaltyFee,tableRoyaltyMin)
        }
    }
    if(reportFrequency==adFrequency)
    {
        expect(adFees).to.equal(Math.max(calculatedAdFee,tableAdMin))
    }
    else
    {
        if(adFrequency=="Monthly")
        {
            cy.checkMonthlyFrequency(periodEndDate,year,month,day,adFees,calculatedAdFee,tableAdMin)
        }
    }
})