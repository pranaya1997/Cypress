/// <reference types="Cypress" />

import { When, Then, Given, And, After } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import FDDManagementPage from '../../../support/page-objects/fddManagementPage';

const sideBar = new SideBar();
const fddManagementPage = new FDDManagementPage();

let data = {};

var planID 
var planFlag = false
var ratePlanItemFlag = false
var minimumSalesFlag = false

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('fddManagementTablesAndColumnsData').then(function(jsonData)
    {
        data = jsonData
    })
});

//--------------------------------------------

Given('Franchisor Details for FDD', () => {
    sideBar.getMenuButton().should('be.visible').click()
    sideBar.getRMSMenu().click()
    sideBar.getFDDManagementMenu().click({ force: true })

    var concept = data.concept
    var franchisor = data.franchisor

    cy.selectFDDFranchise(concept,franchisor)
});
  
When('Year is selected', () => {
    var year = data.year

    cy.wait(2000)
    cy.waitUntil(() =>fddManagementPage.getRow(year).should('be.visible'))
    fddManagementPage.getRow(year).click({ force: true }).wait(2000)
});

Then('If Plan Type doesnt exist then Create Plan Type', () => {
    var planType = data.planType
    var rowCount = 0 

    fddManagementPage.getRoyaltiesTab().click().wait(3000).then(function()
    {
        cy.get('#rrp-table>table>tbody').then(function($el)
        {
            if($el.text()=='')
            {
                cy.createPlanType(planType)
                planFlag = true
            }
            else
            {
                cy.get('#rrp-table>table>tbody').find('tr').each(($el, index, $list) =>
                {
                    rowCount++
                }).then(function()
                {
                    cy.log("New Row Count>>>"+rowCount)

                    if(fddManagementPage.getPlanID(rowCount).should('be.visible'))
                    {
                        cy.wait(500)
                        fddManagementPage.getPlanID(rowCount).should('be.visible').click({force:true})
                    }
                })
            }
        })    
    }).then(function()
    {
        cy.waitUntil(() =>fddManagementPage.getPlanIDBtn(1).click())
        fddManagementPage.getPlanIDNum(1).invoke('text').then((text) =>
        {
            planID = "Id:"+text 
            cy.log(planID)
        })
    }).then(function()
    {
        fddManagementPage.getPlanIDBtn(1).click()
        cy.waitUntil(() =>fddManagementPage.getRatePlanItemsTable().should('exist'))
        //cy.waitUntil(() =>fddManagementPage.getMinimumSalesTable().should('exist'))
    })
});

And('Add Row If Rate Plan Items doesnt exist', () => {
    var ratePlanItemType = data.ratePlanItemType
    var start = data.start
    var end = data.end
    var capita = data.capita
    var begins = data.begins
    var ends = data.ends
    var resRoyaltyFeeRate = data.resRoyaltyFeeRate
    var resRoyaltyFixedAmount = data.resRoyaltyFixedAmount
    var comRoyaltyFeeRate = data.comRoyaltyFeeRate
    var comRoyaltyFixedAmount = data.comRoyaltyFixedAmount
    var resAdFeeRate = data.resAdFeeRate
    var resAdFixedAmount = data.resAdFixedAmount
    var comAdFeeRate = data.comAdFeeRate
    var comAdFixedAmount = data.comAdFixedAmount
    var TAFSFeeRate = data.TAFSFeeRate
    var TAFSFixedAmount = data.TAFSFixedAmount
    var TechFeeRate = data.TechFeeRate
    var TechFixedAmount = data.TechFixedAmount

    cy.wait(2500)
    fddManagementPage.getRatePlanItemsTable().then(function($text)
    {
        if($text.text()=='')
        {
            cy.addFDDRatePlanItems(ratePlanItemType,start,end,capita,begins,ends,resRoyaltyFeeRate,resRoyaltyFixedAmount,comRoyaltyFeeRate,comRoyaltyFixedAmount,resAdFeeRate,resAdFixedAmount,comAdFeeRate,comAdFixedAmount,TAFSFeeRate,TAFSFixedAmount,TechFeeRate,TechFixedAmount)
            ratePlanItemFlag = true
        }
    }).then(function()
    {
        if(ratePlanItemType==true)
        {
            fddManagementPage.save().click().then(function()
            {
                cy.wait(1000)
                cy.waitUntil(() =>cy.get('#saveAllBtn').should('not.have.attr','class','pure-button ng-isolate-scope loading'))
                cy.waitUntil(() =>cy.get('#saveAllBtn').should('have.attr','class','pure-button ng-isolate-scope'))
            })     
        }
    })
}); 

And('Add Row If Minimum Sales doesnt exist', () => {
    var minStart = data.minStart
    var minEnd = data.minEnd
    var minRoyaltyFee = data.minRoyaltyFee
    var minAddFee = data.minAddFee
    var grossSalesMin = data.grossSalesMin
    var minFeeFrequency = data.minFeeFrequency
    var minScaleBasedOn = data.minScaleBasedOn

    cy.wait(2500)
    fddManagementPage.getMinimumSalesTable().then(function($text)
    {
        if($text.text()=='')
        {
            cy.addFDDMinimumSales(minStart,minEnd,minRoyaltyFee,minAddFee,grossSalesMin,minFeeFrequency,minScaleBasedOn)
            minimumSalesFlag = true
        }
    }).then(function()
    {
        if(minimumSalesFlag==true)
        {
            fddManagementPage.save().click().then(function()
            {
                cy.wait(1000)
                cy.waitUntil(() =>cy.get('#saveAllBtn').should('not.have.attr','class','pure-button ng-isolate-scope loading'))
                cy.waitUntil(() =>cy.get('#saveAllBtn').should('have.attr','class','pure-button ng-isolate-scope'))
            })     
        }
    })
});

Then('The Rate Plan Minimums Table should Exist under Minimums Tab', () => {
    fddManagementPage.getRatePlanItemsTableRows().should('be.visible')
});

And('The Roll In Minimums Table should Exist under Minimums Tab', () => {
    fddManagementPage.getMinimumSalesTableRows().should('be.visible')
});

And('The Rate Plan Dropdown should be selectable under the Minimums Tab', () => {
   /* fddManagementPage.getMinimumsTab().click().wait(1000).then(function()
    {
        fddManagementPage.getRateSelectorDropdown().click()
        fddManagementPage.selectRatePlan(planID).click()
    })*/
    var ratePlan = data.ratePlan
    fddManagementPage.getRoyaltiesTab().click().wait(3000).then(function()
    {
        if(fddManagementPage.getPlanID(1).should('be.visible'))
        {
            cy.wait(500)
            fddManagementPage.getPlanID(1).should('be.visible').click({force:true})
        }
    }).then(function()
    {  
        cy.wait(1000)
        fddManagementPage.getRateSelectorDropdown().click()
        fddManagementPage.selectRatePlan(ratePlan).click()
    })
});

//--------------------------------------------------------------------------

And('Plan ID is selected', () => {
    fddManagementPage.getRoyaltiesTab().click().then(function()
    {
        if(fddManagementPage.getPlanID(1).should('be.visible'))
        {
            cy.wait(500)
            fddManagementPage.getPlanID(1).should('be.visible').click({force:true})
        }
    })
});

Then('The Res Royalty Fixed Amount Column should Exist in Royalty Rate Plan Items Table', () => {
    var resRoyaltyFixedAmountTxt = data.resRoyaltyFixedAmountTxt
    cy.wait(3000)
    fddManagementPage.getRatePlanItemsTableFirstRecord().click()
    cy.waitUntil(() =>fddManagementPage.getTableHeaderResRoyaltyFixedAmount().contains(resRoyaltyFixedAmountTxt).should('be.visible'))
});

And('The Com Royalty Fee Rate Column Should Exist in Royalty Rate Plan Items Table', () => {
    var comRoyaltyFeeRateTxt = data.comRoyaltyFeeRateTxt

    cy.waitUntil(() =>fddManagementPage.getTableHeaderComRoyaltyFeeRate().contains(comRoyaltyFeeRateTxt).should('be.visible'))
});

//--------------------------------------------------------------------------

And('Rate Plan Is selected', () => {
    var ratePlan = data.ratePlan

    //fddManagementPage.getMinimumsTab().click().then(function()
    fddManagementPage.getRoyaltiesTab().click().wait(3000).then(function()
    {
        if(fddManagementPage.getPlanID(1).should('be.visible'))
        {
            cy.wait(500)
            fddManagementPage.getPlanID(1).should('be.visible').click({force:true})
        }
    }).then(function()
    {  
        cy.wait(1000)
        fddManagementPage.getRateSelectorDropdown().click()
        fddManagementPage.selectRatePlan(ratePlan).click()
        cy.wait(1000)
        cy.waitUntil(() =>fddManagementPage.getRatePlanMinimumsTable().should('exist'))
        //cy.waitUntil(() =>fddManagementPage.getRollInMinimumsTable().should('exist'))
        cy.wait(3000)
    })
});

Then('The Fee Rate Column Should Exist in the Rate Plan Minimums Table', () => {
    var feeRateTxt = data.feeRateTxt
    
    cy.waitUntil(() =>fddManagementPage.getTableHeaderFeeRate().contains(feeRateTxt).should('be.visible'))
});

//--------------------------------------------------------------------------

Then('The Res Royalty Fixed Amount Column should not exist in the Rate Plan Minimums Table', () => {
    cy.get('fdd-royalties-rate-plan-minimums>div>table>thead>tr').find('th>a').each(($value, index, $list) =>
    {
        var text = $value.text()
        expect(text).to.not.contain("Res Royalty Fixed Amount")
    })
});

And('The Com Royalty Fee Rate Column should not exist in the Rate Plan Minimums Table', () => {
    cy.get('fdd-royalties-rate-plan-minimums>div>table>thead>tr').find('th>a').each(($value, index, $list) =>
    {
        var text = $value.text()
        expect(text).to.not.contain("Com Royalty Fee Rate")
    })
});

//--------------------------------------------------------------------------

after(() => { 
    var ratePlan = data.ratePlan
    fddManagementPage.getRoyaltiesTab().click().wait(2000).then(function()
    {   
        cy.waitUntil(() =>fddManagementPage.getRatePlanItemsTable().should('be.visible'))        
    })
    
    var format = new Intl.NumberFormat('en-US', {style: 'currency', currency:'USD', minimumFractionDigits: 2});
    var ratePlanString = data.ratePlanItemType+data.start+data.end+data.capita+format.format(data.begins)+format.format(data.ends)+((data.resRoyaltyFeeRate)*100).toFixed(1)+" %"+format.format(data.resRoyaltyFixedAmount)+((data.comRoyaltyFeeRate)*100).toFixed(1)+" %"+format.format(data.comRoyaltyFixedAmount)+((data.resAdFeeRate)*100).toFixed(1)+" %"+format.format(data.resAdFixedAmount)+((data.comAdFeeRate)*100).toFixed(1)+" %"+format.format(data.comAdFixedAmount)+((data.TAFSFeeRate)*100).toFixed(1)+" %"+format.format(data.TAFSFixedAmount)+((data.TechFeeRate)*100).toFixed(1)+" %"+format.format(data.TechFixedAmount)
    var minSalesString = data.minStart+data.minEnd+format.format(data.minRoyaltyFee)+format.format(data.minAddFee)+format.format(data.grossSalesMin)+data.minFeeFrequency+data.minScaleBasedOn

    cy.log("ratePlanString>>>>"+ratePlanString)
    cy.log("minSalesString>>>>"+minSalesString)
    cy.log("planFlag>>>"+planFlag)
    cy.log("ratePlanFlag>>>"+ratePlanItemFlag)
    cy.log("minSaleFlag>>>"+minimumSalesFlag)

    if(planFlag==true)
    {
        cy.get('#rrp-table>table>tbody').find('tr').each(($el, index, $list) =>
        {
            $el.find('td:nth-child(4)').click()
            cy.wait(1000)
            cy.get('#rrp-table > .k-selectable > tbody > .ng-scope > .k-command-cell > .k-button').click()
        }).then(function()
        {
            fddManagementPage.save().click().then(function()
            {
                cy.wait(1000)
                cy.waitUntil(() =>cy.get('#saveAllBtn').should('not.have.attr','class','pure-button ng-isolate-scope loading'))
                cy.waitUntil(() =>cy.get('#saveAllBtn').should('have.attr','class','pure-button ng-isolate-scope'))
            }) 
        })
    }
    if(planFlag==false)
    {
        if(ratePlanItemFlag==true)
        {
            cy.get('div[ng-show="$ctrl.ratePlanItemsController && $ctrl.selectedRatePlanId"] > fdd-royalties-rate-plan-items[class="ng-isolate-scope"] > div[class="pure-u-1 ng-pristine ng-valid"] > div[id="rpit-table"] > table[class="k-selectable"] > tbody[role="rowgroup"]').find('tr').each(($el, index, $list) =>
            {
                if($el.text().includes(ratePlanString))
                {
                    $el.find('td:nth-child(21)').click()
                    cy.wait(1000)
                    cy.get('.k-state-selected > .k-command-cell > .k-button').click()
                }
            }).then(function()
            {
                fddManagementPage.save().click().then(function()
                {
                    cy.wait(1000)
                    cy.waitUntil(() =>cy.get('#saveAllBtn').should('not.have.attr','class','pure-button ng-isolate-scope loading'))
                    cy.waitUntil(() =>cy.get('#saveAllBtn').should('have.attr','class','pure-button ng-isolate-scope'))
                }) 
            })
        } 
        if(minimumSalesFlag==true)
        {
            cy.get('#ms-table>table>tbody').find('tr').each(($el, index, $list) =>
            {
                if($el.text().includes(minSalesString))
                {
                    $el.find('td:nth-child(10)').click()
                    cy.wait(1000)
                    cy.get('#ms-table > .k-selectable > tbody > .k-state-selected > .k-command-cell > .k-button').click()
                }
            }).then(function()
            {
                fddManagementPage.save().click().then(function()
                {
                    cy.wait(1000)
                    cy.waitUntil(() =>cy.get('#saveAllBtn').should('not.have.attr','class','pure-button ng-isolate-scope loading'))
                    cy.waitUntil(() =>cy.get('#saveAllBtn').should('have.attr','class','pure-button ng-isolate-scope'))
                }) 
            })
        }    
    }
});