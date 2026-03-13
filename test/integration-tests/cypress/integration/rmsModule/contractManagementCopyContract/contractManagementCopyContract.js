/// <reference types="Cypress" />

import { When, Then, Given, And } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import ContractManagementPage from '../../../support/page-objects/contractManagementPage';

const sideBar = new SideBar();
const contractManagementPage = new ContractManagementPage();


let data = {};

var lastIndex
var initialBaseUrl
var initialContractId
let dataId=null
var newContractId
var newContractId2
let todayDate = null

var randomNumber = Math.floor(Math.random() * 899999 + 10000)



beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('contractManagementCopyContractData').then(function(jsonData)
    {
        data = jsonData
    })
});

Given('Franchise Details', () => {
    sideBar.getMenuButton().click()
    sideBar.getRMSMenu().click({force:true}) 
    sideBar.getContractMMenu().click({ force: true}).wait(5000) 

    var concept = data.concept
    var franchisor = data.franchisor
    var franchise = data.franchise
    var royaltyContractId = data.royaltyContractId

    cy.selectContract(concept,franchisor,franchise).then(function() 
    {
        cy.wait(10000)
        contractManagementPage.getContractRowID(royaltyContractId).click({force:true}).wait(3000)
    })
});
  
When('Contract is copied to new Contract', () => {
    cy.url().then((initialUrl) => {
        cy.log(initialUrl)
        lastIndex = initialUrl.lastIndexOf("=")
        initialBaseUrl = initialUrl.slice(0,lastIndex)
        initialContractId = initialUrl.slice(lastIndex+1)
        cy.log('initialBaseUrl :',initialBaseUrl)
        cy.log('initialContractId :',initialContractId)
        
        contractManagementPage.getCopyToNewContractButton().click().wait(5000)
        contractManagementPage.getCancelDoNotCopyButton().click()
        
        contractManagementPage.getCopyToNewContractButton().click().wait(5000)
        contractManagementPage.getContinueToCopyButton().click()
    })
});

Then('New Contract ID must be generated for the copied contract', () => {
    cy.wait(3000)
    cy.url().then((newUrl) => {
        cy.log('newUrl :',newUrl);
        var lastIndexNew = newUrl.lastIndexOf("=")
        var newBaseUrl = newUrl.slice(0,lastIndex)
        var newContractId = newUrl.slice(lastIndexNew+1)
        cy.log('newBaseUrl :',newBaseUrl)
        cy.log('newContractId :',newContractId)
        expect(newBaseUrl).to.equal(initialBaseUrl)
        expect(Number(newContractId)).to.not.equal(Number(initialContractId))
    });
});

When('IsException is checked and addfeecap value is updated', () => {
        contractManagementPage.getIsExceptionCheckBox().check()
        contractManagementPage.getAddFeeCapAmountTxtBox().focused().clear()
        cy.log('random number generated is :', randomNumber)
        contractManagementPage.getAddFeeCapAmountTxtBox().type(randomNumber)
        contractManagementPage.getGeneralTabSaveBtn().click().wait(5000)
});

Then('Verify addfeecap value is retained', () => {
    contractManagementPage.getAddFeeCapAmountTxtBox().invoke('val').then(sometext => cy.wrap(+sometext.replace(/,/g,'')).should('equal',randomNumber));
    //contractManagementPage.getAddFeeCapAmountTxtBox().invoke('val').then(sometext => cy.log(sometext));
    //contractManagementPage.getAddFeeCapAmountTxtBox().should('have.value',randomNumber);
});

When('Comment is updated', () => {
    var comment = data.comments
    contractManagementPage.getCommentTextBox().focus().clear()
    contractManagementPage.getCommentTextBox().type(comment)
    contractManagementPage.getGeneralTabSaveBtn().click().wait(5000)

});

When('Minimum fee is updated in the minium sales in Royalties tab', () => {
    var minimumFee = data.minimumFee
    contractManagementPage.getRoyaltiesTab().click()
    contractManagementPage.getPlanID(1).click()
    contractManagementPage.getMinFeeCell().click({force:true}).wait(2000)
    contractManagementPage.getMinFeeTxtBox().focused().clear().wait(2000)
    contractManagementPage.getMinFeeTxtBox().click({force:true}).focused().type(minimumFee,{force:true})
    contractManagementPage.getSaveBtnRoyatiesTab().click({force:true}).wait(2000)
    //contractManagementPage.getAddFeeCapAmountTxtBox().invoke('val').then(sometext => cy.log(sometext));
    contractManagementPage.getGeneralTab().click({force:true}).wait(2000)
});

When('YTD Sales Override Amount is added and click on save', () => {
    var minimumFee = data.minimumFee
    contractManagementPage.getYTDSalesOverrideAmountTxtBox().should('be.visible')
    contractManagementPage.getYTDSalesOverrideAmountTxtBox().clear()
    contractManagementPage.getYTDSalesOverrideAmountTxtBox().focused().type(minimumFee,{force:true})
    contractManagementPage.getGeneralTabSaveBtn().click({force:true}).wait(2000)
});

When('YTD Sales Effective Date is added and click on save', () => {
    var YTDSalesEffectiveDate = data.YTDSalesEffectiveDate
    contractManagementPage.getYTDSalesEffectiveDate().should('be.visible')
    contractManagementPage.getYTDSalesEffectiveDate().clear()
    contractManagementPage.getYTDSalesEffectiveDate().focused().type(YTDSalesEffectiveDate,{force:true})
    contractManagementPage.getGeneralTabSaveBtn().click({force:true}).wait(2000)
});

When('License Number is not Selected', () => {
    contractManagementPage.getCopyToNewContractButton().click().wait(5000)
    cy.waitUntil(() =>
    cy.get('ces-reports-franchise-selector>span>span>span:nth-child(2)>span').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
        contractManagementPage.getLicenseNumberDropDown().click()  
    ))
    cy.xpath('(//div[@data-role="popup"]/div[text()="Select Franchise..."])[2]').click({force:true})
    cy.log("Dropdown value Selected Successfully...!") 
})
Then('Verify the alert displaying', () => {
    var alertMessage = data.alertMessageLicense
    contractManagementPage.getContinueToCopyButton().click()
    contractManagementPage.getAlertMessage(alertMessage).should('be.visible')
})
When('DO NOT COPY  button is clicked', () => {
    contractManagementPage.getCopyToNewContractButton().click().wait(5000)
    contractManagementPage.getCancelDoNotCopyButton().click()

})

Then('Verify that a Copy of the contract has not been created', () => {
    contractManagementPage.getCopyToNewContractButton().should('be.visible')
})

Given('Franchise Details of original contract', () => {
    sideBar.getMenuButton().click()
    sideBar.getRMSMenu().click({force:true}) 
    sideBar.getContractMMenu().click({ force: true}).wait(5000) 

    var concept = data.concept2
    var franchisor = data.franchisor2
    var franchise = data.franchise2
    var royaltyContractId = data.royaltyContractId2

    cy.selectContract(concept,franchisor,franchise).then(function() 
    {
        cy.wait(10000)
        contractManagementPage.getContractRowID(royaltyContractId).click({force:true}).wait(3000)
    })
});
  
When('User updates general info details', () => {
    var reportLateDays = data.reportLateDays
    var lateFeeAmount = data.lateFeeAmount
    var originalAccountCode = data.originalAccountCode
    var ytdSalesOverideAmount = data.ytdSalesOverideAmount
    var ytdSalesEffectiveDate = data.ytdSalesEffectiveDate
    var previousYearSale = data.previousYearSale
    var previousYear = data.previousYear
    var resaleFrom = data.resaleFrom
    var contractSignedDate = data.contractSignedDate
    var contractAmendedDate = data.contractAmendedDate
    var contractBeginsDate = data.contractBeginsDate
    var contractEndDate = data.contractEndDate
    var royaltyBeginsDate = data.royaltyBeginsDate
    var royaltyEndDate = data.royaltyEndDate
    var adFeeCapAmnt = data.adFeeCapAmnt
    var contractNotes = data.contractNotes
    var royaltyKey = data.royaltyKey
    var royaltyDescriptn = data.royaltyDescriptn
    var royaltyValue = data.royaltyValue

    contractManagementPage.getReportLateDays().should('be.visible')
    contractManagementPage.getReportLateDays().clear().type(reportLateDays)
    
    contractManagementPage.getYTDSalesOverrideAmountTxtBox().should('be.visible')
    contractManagementPage.getYTDSalesOverrideAmountTxtBox().clear()
    contractManagementPage.getYTDSalesOverrideAmountTxtBox().focused().type(ytdSalesOverideAmount,{force:true})
   
    contractManagementPage.getLateFeeAmount().should('be.visible')
    contractManagementPage.getLateFeeAmount().clear()
    contractManagementPage.getLateFeeAmount().focused().type(lateFeeAmount,{force:true})
   
    contractManagementPage.getOriginalAccountCode().should('be.visible')
    contractManagementPage.getOriginalAccountCode().clear()
    contractManagementPage.getOriginalAccountCode().focused().type(originalAccountCode,{force:true})
   
    contractManagementPage.getPreviousYearSales().should('be.visible')
    contractManagementPage.getPreviousYearSales().clear()
    contractManagementPage.getPreviousYearSales().focused().type(previousYearSale,{force:true})
   
    contractManagementPage.getYTDSalesEffectiveDate().should('be.visible')
    contractManagementPage.getYTDSalesEffectiveDate().clear()
    contractManagementPage.getYTDSalesEffectiveDate().focused().type(ytdSalesEffectiveDate,{force:true})
   
    //select resale from
    cy.waitUntil(() =>
        cy.get('franchise-selector>span>span>span:nth-child(2)>span').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
            contractManagementPage.getFranchiseDropdown().click()  
        ))
        contractManagementPage.selectFranchise(resaleFrom).click({force:true})
        cy.log("Resale from Franchise Selected Successfully...!") 

        //select previos year
    cy.waitUntil(() =>
        cy.get('year-selector>span>span>span:nth-child(2)>span').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
            contractManagementPage.getPreviousYearDropDown().click()  
        ))
        contractManagementPage.selectPreviousYear(previousYear).click({force:true})
        cy.log("Previous year Selected Successfully...!")          

    contractManagementPage.getContractSignedDate().type('{selectall}{backspace}').focused().type(contractSignedDate,{force:true})
   
    contractManagementPage.getContractAmmendedDate().type('{selectall}{backspace}').focused().type(contractAmendedDate,{force:true})
   
    contractManagementPage.getContractBeginDate().type('{selectall}{backspace}').focused().type(contractBeginsDate,{force:true})
   
    contractManagementPage.getContractEndDate().type('{selectall}{backspace}').focused().type(contractEndDate,{force:true})

    contractManagementPage.getRoyaltyBeginDate().type('{selectall}{backspace}').focused().type(royaltyBeginsDate,{force:true})

    contractManagementPage.getRoyaltyEndDate().type('{selectall}{backspace}').focused().type(royaltyEndDate,{force:true})
    contractManagementPage.getIsExceptionCheckBox().should('be.visible')
    contractManagementPage.getIsExceptionCheckBox().check()
    contractManagementPage.getAddFeeCapAmountTxtBox().first().clear()
    contractManagementPage.getAddFeeCapAmountTxtBox().first().type(adFeeCapAmnt)
    contractManagementPage.getCommentTextBox().clear().type(contractNotes)
    contractManagementPage.getGeneralTabSaveBtn().click()
});

Then('delete royaly rate plan and readd the royalty details', () => {
    var royaltyRateWibStart = data.royaltyRateWibStart
    var royaltyRateWibEnd = data.royaltyRateWibEnd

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
    

})

And('Add new rate plan Item', () => {
    var ratePlanItemType = data.ratePlanItemType
    var wibStart = data.WIBStart
    var wibEnd = data.WIBEnd
    var scaleBegins = data.scaleBegins
    var scaleEnds = data.scaleEnds
    var grossYearlyRollIn = data.grossYearlyRollIn
    var grossMonthlyRollIn = data.grossMonthlyRollIn
    var grossWeeklyRollIn = data.grossWeeklyRollIn
    var royaltyScaleBasedOn = data.royaltyScaleBasedOn
    var index=1

    cy.wait(5000)
    contractManagementPage.getPlanID(1).click({force:true})
    contractManagementPage.getAddRRPItemsBtn().click({force:true}).wait(3000)

    contractManagementPage.getGrossSalesYearlyRollIn().type('{selectall}{backspace}').focused().type(grossYearlyRollIn,{force:true})
    contractManagementPage.getGrossSalesMonthlyRollIn().type('{selectall}{backspace}').focused().type(grossMonthlyRollIn,{force:true})
    contractManagementPage.getGrossSalesWeeklyRollIn().type('{selectall}{backspace}').focused().type(grossWeeklyRollIn,{force:true})
    contractManagementPage.getRoyaltyScaleBasedOn().select(royaltyScaleBasedOn)
    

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

And('Add new Categories clicked and fee rate added', () => {
    var serviceCategory = data.serviceCategory2
    var serviceCategoryType = data.serviceCategoryType
    var resRoyaltyFeeRate = data.resRoyaltyFeeRate
    var comRoyaltyFeeRate = data.comRoyaltyFeeRate
    var resAddFeeRate = data.resAddFeeRate
    var comAddFeeRate = data.comAddFeeRate
    var tafsFeeRate = data.tafsFeeRate
    var techFeeRate = data.techFeeRate

    
    contractManagementPage.getPlanID(1).click()
    cy.get('#rpit-table > table').scrollIntoView()
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
        const index=rows.length
    //get the royalty rate plan item id
        cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
            cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                cy.log(id)
                dataId=id.text()
                cy.log(dataId) 
                cy.wait(2000)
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
                })  
            })               
        })               
    });

    And('add roll in rates and minimums', () => {
    var rollInRoyaltyFeeRate = data.rollInRoyaltyFeeRate
    var rollInRoyaltyFeeFixedRateAmount = data.rollInRoyaltyFeeFixedRateAmount
    var rollInAdFeeRate = data.rollInAdFeeRate
    var rollInAdFixedRateAmount = data.rollInAdFixedRateAmount
    var rollInFeeType = data.rollInFeeType
    var minFeeFrequency = data.minFeeFrequency
    var minScaleBasedOn = data.minScaleBasedOn
    var minWibStart = data.minWibStart
    var minWibEnd = data.minWibEnd
    var minimumFee = data.minimumFee
    var grossSalesMinAmt = data.grossSalesMinAmt

    cy.reload()
    contractManagementPage.getPlanID(1).click()
    cy.get('#rpit-table > table').scrollIntoView()
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
        const index=rows.length
    //get the royalty rate plan item id
        cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
            cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                cy.log(id)
                dataId=id.text()
                cy.log(dataId) 
                    //click on royalty rate plan item id
                //contractManagementPage.getRRPID(index).click()  
                cy.wait(2000) 
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+')').click()
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') >td:nth-child(1)').click()
                cy.wait(2000) 
    
    contractManagementPage.getRollInRoyaltyFeeRate().type('{selectall}{backspace}').focused().type(rollInRoyaltyFeeRate,{force:true})
    contractManagementPage.getRollInRoyaltyFeeFixedRateAmount().type('{selectall}{backspace}').focused().type(rollInRoyaltyFeeFixedRateAmount,{force:true})
    contractManagementPage.getRollInAdFeeRate().type('{selectall}{backspace}').focused().type(rollInAdFeeRate,{force:true})
    contractManagementPage.getRollInAdFeeFixedRateAmount().type('{selectall}{backspace}').focused().type(rollInAdFixedRateAmount,{force:true})

    //Add minimums:
    //Add royaltyFeeType
    contractManagementPage.getAddMinSales().click()
    cy.waitUntil(() =>
        cy.get('[data-field="RoyaltyFeeTypeId"]>span>span>span:nth-child(2)>span').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
            contractManagementPage.getMinimumFeeTypeDropDown().click()  
        ))
        contractManagementPage.selectMinimumFeeTypeDropDown(rollInFeeType).click({force:true})
        cy.log("Roll in Fee type Selected Successfully...!") 

    //Add minimum fee frequency
    cy.xpath('(//*[@data-field="RoyaltyPeriodFrequencyId"])[2]').click()
    cy.waitUntil(() =>
        cy.get('[data-field="RoyaltyPeriodFrequencyId"]>span>span>span:nth-child(2)>span').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
            contractManagementPage.getMinimumFeeFrequencyDropDown().click()  
        ))
        contractManagementPage.selectMinimumFeeFrequencyDropDown(minFeeFrequency).click({force:true})
        cy.log("Minimum Fee Frequency Selected Successfully...!") 

     //Add minimum Scale based on
     cy.xpath('(//*[@data-field="FindScaleBasedOnId"])[2]').click()
     cy.waitUntil(() =>
        cy.get('[data-field="FindScaleBasedOnId"]>span>span>span:nth-child(2)>span').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
            contractManagementPage.getMinimumScaleBasedOnDropDown().click()  
        ))
        contractManagementPage.selectMinimumScaleBasedOnDropDown(minScaleBasedOn).click({force:true})
        cy.log("Scale based on Selected Successfully...!") 
        
        contractManagementPage.getMinWIBStartCell().type(minWibStart)
        contractManagementPage.getMinWIBEndCell().type(minWibEnd)
        contractManagementPage.getMinFeeCell().type(minimumFee)
        contractManagementPage.getGrossSalesMinAmtCell().type(grossSalesMinAmt)
        contractManagementPage.getSaveBtnRoyatiesTab().click({force:true}).wait(8000)
            })
        })
    })
})

And('update the territory details and save', () => {
    var territoryType = data.territoryType
    var THH = data.THH
    var ownedAtTimeOfContractCreation = data.ownedAtTimeOfContractCreation
    var totalAtTimeOfContractCreation = data.totalAtTimeOfContractCreation
    var totalTargetedValue = data.totalTargetedValue
    contractManagementPage.getTerritoryTab().click()
    cy.waitUntil(() =>
        cy.get('contract-territory-type-selector>span>span>span:nth-child(2)>span').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
            contractManagementPage.getContractTerritoryTypeDropDown().click({force:true}).wait(1000)  
            
        ))
        
        contractManagementPage.selectContractTerritoryTypeDropDown(territoryType).click({force:true})
        cy.log("Territory type Selected Successfully...!") 

        contractManagementPage.getTHHTHV().type('{selectall}{backspace}').focused().type(THH,{force:true})
        contractManagementPage.getOwnedAtContractCreation().type('{selectall}{backspace}').focused().type(ownedAtTimeOfContractCreation,{force:true})
        contractManagementPage.getTotalAtContractCreation().type('{selectall}{backspace}').focused().type(totalAtTimeOfContractCreation,{force:true})
        contractManagementPage.getTotalTargetedValue().type('{selectall}{backspace}').focused().type(totalTargetedValue,{force:true})
        contractManagementPage.getSaveBtnTerritoryTab().click().wait(8000)
    });

And('performs copy contract for the same franchisee', () => {
        var royaltyContractId2 = data.royaltyContractId2
        var licenseNumber = data.license1
        cy.wait(5000)
        contractManagementPage.getGeneralTab().click()
        contractManagementPage.getCopyToNewContractButton().click().wait(5000)
        contractManagementPage.getContinueToCopyButton().click().wait(5000)
        cy.wait(3000)
        cy.url().then((newUrl) => {
        cy.log('newUrl :',newUrl);
        var lastIndexNew = newUrl.lastIndexOf("=")
        var newBaseUrl = newUrl.slice(0,lastIndex)
        var newContractId2 = newUrl.slice(lastIndexNew+1)
        cy.log('newBaseUrl :',newBaseUrl)
        cy.log('newContractId :',newContractId)
      //  expect(newBaseUrl).to.equal(initialBaseUrl)
        expect(Number(newContractId2)).to.not.equal(Number(royaltyContractId2))
        contractManagementPage.getFranchiseLicenseTextFromHeader().should('contain',licenseNumber)
    });     
});

Then('verify all the details are copied correctly to the copied contract', () => {
    var reportLateDays = data.reportLateDays
    var lateFeeAmount = data.lateFeeAmount
    var originalAccountCode = data.originalAccountCode
    var ytdSalesOverideAmount = data.ytdSalesOverideAmount
    var ytdSalesEffectiveDate = data.ytdSalesEffectiveDate
    var previousYearSale = data.previousYearSale
    var previousYear = data.previousYear
    var resaleFrom = data.resaleFrom
    var contractSignedDate = data.contractSignedDate
    var contractBeginsDate = data.contractBeginsDate
    var contractEndDate = data.contractEndDate
    var royaltyBeginsDate = data.royaltyBeginsDate
    var royaltyEndDate = data.royaltyEndDate
    var adFeeCapAmnt = data.adFeeCapAmnt
    var contractNotes = data.contractNotes
    var royaltyKey = data.royaltyKey
    var royaltyDescriptn = data.royaltyDescriptn
    var royaltyValue = data.royaltyValue
    var royaltyRateWibStart = data.royaltyRateWibStart
    var royaltyRateWibEnd = data.royaltyRateWibEnd
    var ratePlanItemType = data.ratePlanItemType
    var wibStart = data.WIBStart
    var wibEnd = data.WIBEnd
    var scaleBegins = data.scaleBegins
    var scaleEnds = data.scaleEnds
    var grossYearlyRollIn = data.grossYearlyRollIn
    var grossMonthlyRollIn = data.grossMonthlyRollIn
    var grossWeeklyRollIn = data.grossWeeklyRollIn
    var royaltyScaleBasedOn = data.royaltyScaleBasedOn
    var expserviceCategory = data.serviceCategory2
    var expserviceCategoryType = data.serviceCategoryType
    var expresRoyaltyFeeRate = data.expresRoyaltyFeeRate
    var expcomRoyaltyFeeRate = data.expcomRoyaltyFeeRate
    var expresAddFeeRate = data.expresAddFeeRate
    var expcomAddFeeRate = data.expcomAddFeeRate
    var exptafsFeeRate = data.exptafsFeeRate
    var exptechFeeRate  = data.exptechFeeRate
    var rollInRoyaltyFeeRate = data.rollInRoyaltyFeeRate
    var rollInRoyaltyFeeFixedRateAmount = data.rollInRoyaltyFeeFixedRateAmount
    var rollInAdFeeRate = data.rollInAdFeeRate
    var rollInAdFixedRateAmount = data.rollInAdFixedRateAmount
    var rollInFeeType = data.rollInFeeType
    var minFeeFrequency = data.minFeeFrequency
    var minScaleBasedOn = data.minScaleBasedOn
    var minWibStart = data.minWibStart
    var minWibEnd = data.minWibEnd
    var minimumFee = data.minimumFee
    var grossSalesMinAmt = data.grossSalesMinAmt
    var territoryType = data.territoryType
    var THH = data.THH
    var ownedAtTimeOfContractCreation = data.ownedAtTimeOfContractCreation
    var totalAtTimeOfContractCreation = data.totalAtTimeOfContractCreation
    var totalTargetedValue = data.totalTargetedValue
    var royaltyFeeFrequency = data.royaltyFeeFrequency

    cy.wait(5000)
   //contractManagementPage.getGeneralTab().click()
    contractManagementPage.getFDDInGeneralTab().should('have.text','2019')
    contractManagementPage.getRoyaltyMethodologyInGeneralTab().should('have.text','Special Category')
    contractManagementPage.getStatusInGeneralTab().should('have.text','Pending')
    contractManagementPage.getReportLateDays().invoke('val').should('be.equal','5')
    contractManagementPage.getContractSourceInGeneralTab().should('have.text','Sale')
    contractManagementPage.getLateFeeAmount().invoke('val').should('be.equal','$100.00')
    contractManagementPage.getOriginalAccountCode().invoke('val').should('be.equal',originalAccountCode)
    contractManagementPage.getRoyaltyScaleCalculatnTypeInGeneralTab().should('have.text','Normal')
    contractManagementPage.getRoyaltySummaryInvoiceDisplayInGeneralTab().should('have.text','All Invoices')
    contractManagementPage.getYTDSalesOverrideAmountTxtBox().invoke('val').should('be.equal','$200.00')
    contractManagementPage.getYTDSalesEffectiveDate().invoke('val').should('be.equal','5/29/2024')
     /*There is known issue related to copy contract "303401". Once this is fixed uncomment the below code.*/
  contractManagementPage.getPreviousYearDropDown().should('have.text','2020')
  //  contractManagementPage.getResaleFromDropDown().contains('00125053003') 
    
    contractManagementPage.getContractSignedDate().invoke('val').should('be.equal','3/24/2021')
    cy.GenerateformattedToday().then((amendedDate) => {
        const expAmendedDate =amendedDate.replace(/\b0(?=\d)/g, '')
         cy.log('Expected Amended date value is   = ', expAmendedDate)
         contractManagementPage.getContractAmmendedDate().invoke('val').should('be.equal',expAmendedDate)
       }); 
    contractManagementPage.getContractBeginDate().invoke('val').should('be.equal','3/24/2021')
    contractManagementPage.getContractEndDate().invoke('val').should('be.equal','3/24/2031')
    contractManagementPage.getRoyaltyBeginDate().invoke('val').should('be.equal','3/24/2021')
    contractManagementPage.getRoyaltyEndDate().invoke('val').should('be.equal','3/24/2031')
    contractManagementPage.getAddFeeCapAmountTxtBox().invoke('val').should('be.equal','5,000')
   // contractManagementPage.getAddFeeCapAmountValue().should('have.text','5,000')
    
    contractManagementPage.getCommentTextBox().invoke('val').should('be.equal','Automation-copy contract to same franchise test')
    contractManagementPage.getRoyaltyKey().should('have.text','RollInCalculatesWithSpecialtyService - (Bit)')
    contractManagementPage.getRoyaltyKeyValue().should('have.text','True')
    contractManagementPage.getRoyaltyKeyDescription().should('have.text','Calculate specialty services fees at specialty services rate, not roll-in rate')
    
    contractManagementPage.getRoyaltiesTab().click()
    cy.get('#rrp-table > table > tbody > tr').should('have.length','1')
    contractManagementPage.getPlanTypeNewRow(1).should('have.text','Special FDD')
    contractManagementPage.getRoyaltyRatePlanWibStart().invoke('text').should('be.equal','0')
    contractManagementPage.getRoyaltyRatePlanWibEnd().invoke('text').should('be.equal','999')

    contractManagementPage.getPlanID(1).click()
    cy.get('#rpit-table > table').scrollIntoView()
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
        const index=rows.length
    //get the royalty rate plan item id
        cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
            cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                cy.log(id)
                dataId=id.text()
                cy.log(dataId) 
                    //click on royalty rate plan item id
                //contractManagementPage.getRRPID(index).click()  
                cy.wait(2000) 

    contractManagementPage.getRoyaltyScaleBasedOn().find('option:selected').should('have.text','Current Reporting Period Gross Sales Amount')
    contractManagementPage.getGrossSalesYearlyRollIn().invoke('val').should('be.equal','$300.00')
    contractManagementPage.getGrossSalesMonthlyRollIn().invoke('val').should('be.equal','$400.00')
    contractManagementPage.getGrossSalesWeeklyRollIn().invoke('val').should('be.equal','$500.00')
    contractManagementPage.getCalculateRoyaltyFeeCheckbx().should('be.checked')
    contractManagementPage.getCalculateAdFeeCheckbx().should('be.checked')
    contractManagementPage.getCalculateTafsFeeCheckbx().should('not.be.checked')
    contractManagementPage.getCalculateTechnologyFeeCheckbx().should('not.be.checked')
    contractManagementPage.getRoyaltyFeeFrequencyInRoyaltyTab().find('option:selected').should('have.text',royaltyFeeFrequency)
    contractManagementPage.getAdFeeFrequencyInRoyaltyTab().find('option:selected').should('have.text',royaltyFeeFrequency)
    contractManagementPage.getTafsFeeFrequencyInRoyaltyTab().find('option:selected').should('have.text','Select')
    contractManagementPage.getTechFeeFrequencyInRoyaltyTab().find('option:selected').should('have.text','Select')

    cy.get('#rpit-table > table > tbody > tr').should('have.length','1')
    cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') >  td:nth-child(2) > button').click()
    cy.wait(2000) 
    cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') >  td:nth-child(1)').click()
    cy.wait(2000)
    contractManagementPage.getRollInRoyaltyFeeRate().should('have.text','2.5 %')
    contractManagementPage.getRollInRoyaltyFeeFixedRateAmount().should('have.text','$500.94')
    contractManagementPage.getRollInAdFeeRate().should('have.text','0.5 %')
    contractManagementPage.getRollInAdFeeFixedRateAmount().should('have.text','$400.00') 

    cy.get('#rpit-table>table>tbody>tr[role="row"]>td:nth-child(3)').should('have.text','Annual Scale')
    cy.get('#rpit-table>table>tbody>tr[role="row"]>td:nth-child(4)').invoke('text').should('be.equal','0')
    cy.get('#rpit-table>table>tbody>tr[role="row"]>td:nth-child(5)').invoke('text').should('be.equal','999')
    cy.get('#rpit-table>table>tbody>tr[role="row"]>td:nth-child(6)').should('have.text','$0.00')
    cy.get('#rpit-table>table>tbody>tr[role="row"]>td:nth-child(7)').should('have.text','$999.00')

    cy.get('#sc-table > table > tbody > tr').then(rows=>{
        const index1=rows.length
        cy.log(index1)
        cy.wait(5000)
        cy.VerifyServiceCategoryRecords(index1, expserviceCategory, expserviceCategoryType,expresRoyaltyFeeRate,expcomRoyaltyFeeRate,expresAddFeeRate,expcomAddFeeRate,exptafsFeeRate,exptechFeeRate)
        })
    contractManagementPage.getMinimumFeeTypeDropDown().should('have.text','Royalty / License Fee')
    contractManagementPage.getMinimumFeeFrequencyDropDown().should('have.text',minFeeFrequency)
    contractManagementPage.getMinimumScaleBasedOnDropDown().should('have.text','Current Reporting Period Gross Sales Amount')
    contractManagementPage.getMinWIBStartCell().should('have.text','0')
    contractManagementPage.getMinWIBEndCell().should('have.text','999')
    contractManagementPage.getMinFeeCell().should('have.text','$6,700.00')
    contractManagementPage.getGrossSalesMinAmtCell().should('have.text','$50,000.00')

    cy.wait(2000)
    contractManagementPage.getTerritoryTab().click().wait(2000)
    cy.get('contract-territory-type-selector > span > span > span.k-input.ng-scope').invoke('text').should('be.equal','THH')
    contractManagementPage.getTVHTHH().invoke('val').should('be.equal','2,800')
    contractManagementPage.getOwnedattimeOfContractCreation().invoke('val').should('be.equal','6,000')
  //  contractManagementPage.getTotalAttimeOfContractCreation().invoke('val').should('be.equal','6,000')
  //  contractManagementPage.getTotalTargetedValue().invoke('val').should('be.equal','90,000')
 
            })
        })
    })
});


And('performs copy contract for the different franchisee', () => {
    var differentFranchise = data.differentFranchise
    var royaltyContractId2 = data.royaltyContractId2
    var licenseNumber = data.license2
    cy.wait(5000)
    contractManagementPage.getGeneralTab().click()
    contractManagementPage.getCopyToNewContractButton().click().wait(5000)
    cy.waitUntil(() =>
        cy.get('ces-reports-franchise-selector>span>span>span:nth-child(2)>span').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
            contractManagementPage.getLicenseNumberDropDown().click()  
        ))
        contractManagementPage.selectLicenseNumberDropDown(differentFranchise).click({force:true})
        cy.log("Franchise Selected Successfully...!") 
    contractManagementPage.getContinueToCopyButton().click()
    cy.wait(3000)
    cy.url().then((newUrl) => {
    cy.log('newUrl :',newUrl);
    var lastIndexNew = newUrl.lastIndexOf("=")
    var newBaseUrl = newUrl.slice(0,lastIndex)
    var newContractId2 = newUrl.slice(lastIndexNew+1)
    cy.log('newBaseUrl :',newBaseUrl)
    cy.log('newContractId :',newContractId)
  //  expect(newBaseUrl).to.equal(initialBaseUrl)
    expect(Number(newContractId2)).to.not.equal(Number(royaltyContractId2))
    cy.wait(3000)
    contractManagementPage.getFranchiseLicenseTextFromHeader().should('contain',licenseNumber)
});     
});

Given('Franchise Details for MOJO', () => {
    sideBar.getMenuButton().click()
    sideBar.getRMSMenu().click({force:true}) 
    sideBar.getContractMMenu().click({ force: true}).wait(5000) 

    var concept = data.concept3
    var franchisor = data.franchisor3
    var franchise = data.franchise3
    var royaltyContractId = data.royaltyContractId3

    cy.selectContract(concept,franchisor,franchise).then(function() 
    {
        cy.wait(10000)
        contractManagementPage.getContractRowID(royaltyContractId).click({force:true}).wait(3000)
    })
});

Then('Verify that new Royalty Summary Invoice Display Type for MOJ',()=>{
    var invoiceDisplayType = data.invoiceDisplayType3
    cy.waitUntil(() =>
        cy.get('rms-royalty-summary-invoice-display-type-selector>span>span>span:nth-child(2)>span').should('have.attr','class','k-icon k-i-arrow-60-down').should('be.visible').then(() => 
            contractManagementPage.getRoyaltySummaryInvoiceDisplayInGeneralTab().click()  
        ))
        contractManagementPage.SelectRoyaltySummaryInvoiceDisplayInGeneralTab(invoiceDisplayType).click({force:true})
        cy.log("New value for Royalty Summary Invoice Display Type is Selected Successfully...!")     
        contractManagementPage.getGeneralTabSaveBtn().click().wait(3000)
    })

And('Verify that new SalesScaleBasedOn in the table for MOJ',()=>{
    var royaltyScaleBasedOn = data.royaltyScaleBasedOn3
    cy.wait(5000)
    contractManagementPage.getRoyaltiesTab().click()
    contractManagementPage.getPlanID(1).click().wait(2000)
    cy.get('#rpit-table > table').scrollIntoView()
    contractManagementPage.getRoyaltyScaleBasedOn().select(royaltyScaleBasedOn)
    contractManagementPage.getRoyaltyScaleBasedOn().find('option:selected').should('have.text','YTD Owned Sales + Current Period Owned Sales')
})

And('Verify error message when WIB start value and WIB end value not within the range',()=>{
    cy.wait(2000)
    contractManagementPage.getRoyaltyRatePlanWibStart().type('{selectall}{backspace}').type(0)
    contractManagementPage.getRoyaltyRatePlanWibEnd().type('{selectall}{backspace}').type(100000)
    contractManagementPage.getSaveBtnRoyatiesTab().click().wait(8000)
    cy.xpath('//*[@class="messageInfoModalPopupContainer ng-binding" and contains(text(),"WIB End should range between -500 to 10000 for Royalty Rate Plan")]').should('be.visible')
    cy.xpath('(//*[@id="messageInfoModalPopup_wnd_title"]/..//a)[2]').click()
})

And('Verify error message when WIB start value is more than WIB end value',()=>{
    cy.wait(2000)
    contractManagementPage.getRoyaltyRatePlanWibStart().type('{selectall}{backspace}').type(999)
    contractManagementPage.getRoyaltyRatePlanWibEnd().type('{selectall}{backspace}').type(1)
    contractManagementPage.getSaveBtnRoyatiesTab().click().wait(8000)
    cy.xpath('//*[@class="messageInfoModalPopupContainer ng-binding" and contains(text(),"WIB Start should be less than WIB End for Royalty Rate Plan")]').should('be.visible')
    cy.xpath('(//*[@id="messageInfoModalPopup_wnd_title"]/..//a)[2]').click()
    contractManagementPage.getRoyaltyRatePlanWibStart().type('{selectall}{backspace}').type(0)
    contractManagementPage.getRoyaltyRatePlanWibEnd().type('{selectall}{backspace}').type(10000)
    contractManagementPage.getSaveBtnRoyatiesTab().click()
})

And('Verify WIB default value should be 0', () => {
    cy.wait(2000); // Replace with a more reliable wait strategy
    contractManagementPage.getAddRRPItemsBtn().click();
    
    // Wait for the table to update after the button click
    cy.get('#rpit-table > table > tbody tr').should('exist'); // Ensure rows are visible after the click
    
    // Find the column index for "ID"
    cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID => {
      let stopLoop = false;  // Flag to control loop exit
      
      cy.get("#rpit-table > table > tbody > tr").each(($row, index) => {
        // If stopLoop is true, exit the loop early
  
        // Find the ID column and extract its text
        cy.wrap($row).find('td').eq(colID).invoke('text').then((text) => {
            if (stopLoop) return; 
          cy.log('ID Value: ' + text);
          
          // Convert the text to an integer
          const idValue = parseInt(text.trim(), 10);
  
          // Check if the ID value is '0'
          if (!isNaN(idValue) && idValue === 0) {
            // Verify the WIB Start and End cells for the row where the ID is '0'
            contractManagementPage.getWIBStartCell(index + 1).invoke('text').should('be.equal', '0');
            contractManagementPage.getWIBEndCell(index + 1).invoke('text').should('be.equal', '0');

            // Set stopLoop to true to prevent further iterations
            stopLoop = true;
            
          }
        });
      });
    });
  });
  
  


And('Verify that new Service category Out of Territory Sales available for MOJ',()=>{
   var serviceCategory = data.serviceCategory3
    cy.get('#rpit-table > table > tbody > tr').then(rows=>{
        const index=rows.length
    //get the royalty rate plan item id
        cy.get('#rpit-table > table > thead > tr > th').contains("ID").invoke('index').then(colID=>{
            cy.get("#rpit-table > table > tbody > tr:nth-child("+index+")").find('td').eq(colID).then(id=>{
                cy.log(id)
                dataId=id.text()
                cy.log(dataId) 
         
                cy.wait(2000) 
                cy.get('#rpit-table > table > tbody > tr:nth-child('+index+') >  td:nth-child(2) > button').click({force:true})
                cy.wait(2000)  
                contractManagementPage.getAddServiceCatGridBtn().click({force:true}).wait(3000)
                cy.get('#sc-table > table > tbody > tr').then(rows=>{
                    const index1=rows.length
                    cy.log(index1) 
                    // select service category 
                    cy.SelectServiceCategory("Service Category", index1, serviceCategory)
                })
            })
        })
    })
});

When('Invalid value is provided into {string},{string},{string},{string} and dropdown values not selected',(wibStartData,wibEndData,minimumFeeAmount,grossSalesMinAmount)=>{
    cy.wait(2000)
    contractManagementPage.getRoyaltiesTab().click()
   contractManagementPage.getPlanID(1).click()
   cy.get('cm-royalty-contract-rate-plan-minimums').then(()=>{
       contractManagementPage.getAddMinSales().should('be.visible')
       cy.wait(2000)
       contractManagementPage.getAddMinSales().click({force:true})
       contractManagementPage.getMinWIBStartCell().type('{selectall}{backspace}').focused().type(wibStartData,{force:true})
       contractManagementPage.getMinWIBEndCell().type('{selectall}{backspace}').focused().type(wibEndData,{force:true})
       contractManagementPage.getMinFeeCell().type('{selectall}{backspace}').focused().type(minimumFeeAmount,{force:true})
       contractManagementPage.getGrossSalesMinAmtCell().type('{selectall}{backspace}').focused().type(grossSalesMinAmount,{force:true})
       contractManagementPage.getSaveBtnRoyatiesTab().click().click({force:true}).wait(5000)
    })  
});

Then('Verify validation message for {string},{string},{string},{string},{string},{string},{string}',(wibStartValidationMsg,wibEndValidationMsg,minimumFeeAmountValidationMsg,grossSalesMinAmountValidationMsg,royaltyFeeTypeValidatnMsg,minimumFeeFrequencyValidatnMsg,minimumScaleBasedOnValidatnMsg)=>{
    cy.wait(2000)
    contractManagementPage.getValidationPopUpErrorMsg(wibStartValidationMsg).should('be.visible')
    contractManagementPage.getValidationPopUpErrorMsg(wibEndValidationMsg).should('be.visible')
    contractManagementPage.getValidationPopUpErrorMsg(minimumFeeAmountValidationMsg).should('be.visible')
    contractManagementPage.getValidationPopUpErrorMsg(grossSalesMinAmountValidationMsg).should('be.visible')
    contractManagementPage.getValidationPopUpErrorMsg(royaltyFeeTypeValidatnMsg).should('be.visible')
    contractManagementPage.getValidationPopUpErrorMsg(minimumFeeFrequencyValidatnMsg).should('be.visible')
    contractManagementPage.getValidationPopUpErrorMsg(minimumScaleBasedOnValidatnMsg).should('be.visible')
    contractManagementPage.getValidationErrorPopupCloseBtn().click({force:true})
    });
