/// <reference types="Cypress" />

import { When, Then, Given, And, After } from 'cypress-cucumber-preprocessor/steps';

import SideBar from '../../../support/page-objects/sideBar';
import FDDManagementPage from '../../../support/page-objects/fddManagementPage';

const sideBar = new SideBar();
const fddManagementPage = new FDDManagementPage();

let data = {};

let initialRowCountRatePlanMinimums = 0
let initialRowCountRollInMinimums = 0

beforeEach(() => {
    cy.visit(Cypress.env('CES_PORTAL_URL')).then(function()
    {
        cy.login(Cypress.env('USER_ID'),Cypress.env('PASSWORD'))
    })
    cy.fixture('fddManagementSplitFeeMinimumsData').then(function(jsonData)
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
  
When('Year and Rate Plan are selected', () => {
    var year = data.year
    var ratePlan = data.ratePlan

    cy.wait(2000)
    cy.waitUntil(() =>fddManagementPage.getRow(year).should('be.visible'))
    fddManagementPage.getRow(year).click({ force: true }).wait(2000).then(function()
    {   fddManagementPage.getRoyaltiesTab().click().wait(1000)
        //fddManagementPage.getMinimumsTab().click().wait(1000)
    }).then(function()
    {
        fddManagementPage.getRateSelectorDropdown().click()
        fddManagementPage.selectRatePlan(ratePlan).click()
    }).then(function()
    {
        cy.waitUntil(() =>fddManagementPage.getRatePlanMinimumsTable().should('exist'))
        cy.waitUntil(() =>fddManagementPage.getRollInMinimumsTable().should('exist'))
        cy.wait(3000)
    })
});

And('Rate Plan Minimums are Added', () => {
    var feeType = data.feeType
    var minFeeFrequency = data.minFeeFrequency
    var minScaleBasedOn = data.minScaleBasedOn
    var wibStart = data.wibStart
    var wibEnd = data.wibEnd
    var minRoyaltyFee = data.minRoyaltyFee
    var feeRate = data.feeRate
    var grossSales = data.grossSales
    var monthsArray = data.monthsArray

     cy.get('fdd-royalties-rate-plan-minimums.ng-isolate-scope > .k-grid > table > tbody').then(function($element)
    {
        if($element.text()=='')
        {
            initialRowCountRatePlanMinimums = 0
        }
        else{
        cy.get('fdd-royalties-rate-plan-minimums >div >table >tbody >tr').then(rows=>{
            let initialRowCountRatePlanMinimums=rows.length        
            while(initialRowCountRatePlanMinimums!=0)
                    {
                        cy.get('fdd-royalties-rate-plan-minimums >div >table >tbody >tr:nth-child('+initialRowCountRatePlanMinimums+')> td.k-command-cell >a').click()
                        initialRowCountRatePlanMinimums = initialRowCountRatePlanMinimums -1
                    }
            })
        }
    })

        cy.addRatePlanMinimumsFDD(feeType,minFeeFrequency,minScaleBasedOn,wibStart,wibEnd,minRoyaltyFee,feeRate,grossSales).then(function()
        {
           /* fddManagementPage.getToggleMonth(monthsArray[0]).click().wait(1500).then(function()
            {
                cy.clickMonths(monthsArray)
            }).then(function()
            {*/
                 fddManagementPage.save().click().then(function()
                {
                    cy.wait(1000)
                    cy.waitUntil(() =>cy.get('#saveAllBtn').should('not.have.attr','class','pure-button ng-isolate-scope loading'))
                    cy.waitUntil(() =>cy.get('#saveAllBtn').should('have.attr','class','pure-button ng-isolate-scope'))
                }) 
            })
        });


And('Roll In Minimums are Added',()=>{
    var rollInRange = data.rollInRange
    var rollMinFeeType = data.rollMinFeeType
    var rollMinFeeFreq = data.rollMinFeeFreq
    var rollMinFeeBasedOn = data.rollMinFeeBasedOn
    var rollWIBStart = data.rollWIBStart
    var rollWIBEnd = data.rollWIBEnd
    var rollMinRoyaltyFee = data.rollMinRoyaltyFee
    var rollFeeRate = data.rollFeeRate
    var rollGrossSales = data.rollGrossSales
    cy.wait(2000)
    cy.log('test')
    
   
    cy.get('fdd-royalties-roll-in-minimums.ng-isolate-scope > div > div > table > tbody').then(function($element)
    {
        if($element.text()=='')
        {
            initialRowCountRatePlanMinimums = 0
        }
        else{
        cy.get('fdd-royalties-roll-in-minimums.ng-isolate-scope > div > div > table > tbody >tr').then(rows=>{
            let initialRowCountRatePlanMinimums=rows.length        
            while(initialRowCountRatePlanMinimums!=0)
                    {
                        cy.get('fdd-royalties-roll-in-minimums.ng-isolate-scope > div > div > table > tbody > tr:nth-child('+initialRowCountRatePlanMinimums+')  > td:nth-child(13)>a').click()
                        initialRowCountRatePlanMinimums = initialRowCountRatePlanMinimums -1
                    }
            })
        }
    })
        cy.addRollInMinimumsFDD(rollInRange,rollMinFeeType,rollMinFeeFreq,rollMinFeeBasedOn,rollWIBStart,rollWIBEnd,rollMinRoyaltyFee,rollFeeRate,rollGrossSales).then(function()
        {
            fddManagementPage.save().click().then(function()
            {
                cy.wait(1000)
                cy.waitUntil(() =>cy.get('#saveAllBtn').should('not.have.attr','class','pure-button ng-isolate-scope loading'))
                cy.waitUntil(() =>cy.get('#saveAllBtn').should('have.attr','class','pure-button ng-isolate-scope'))
            }) 
        })
    });



Then('Check if Row was Added for Rate Plan Minimums and Fee rate with 3 decimal places added', () => {
    let rowCount = 0
    cy.wait(1000)
    cy.get('fdd-royalties-rate-plan-minimums.ng-isolate-scope > .k-grid > table > tbody').find('tr').each(($el, index, $list) =>
    {
        rowCount ++
    }).then(function()
    {
        cy.log("rowCount>>>>"+rowCount)
        expect(rowCount).to.be.greaterThan(initialRowCountRatePlanMinimums)
    }).then(function(){
            cy.xpath('//*[contains(@kendo-grid,"ratePlanMinimumGrid")]//td[@data-field="FeeRate"]').should('have.text','2.5 %')
    })
});

Then('Check if Row was Added for Roll In Minimums and Fee rate with 3 decimal places added', () => {
    let rowCount = 0
    cy.get('fdd-royalties-roll-in-minimums.ng-isolate-scope > div.ng-pristine > .k-grid > table >tbody').find('tr').each(($el, index, $list) =>
    {
        rowCount ++
    }).then(function()
    {
        cy.log("rowCount>>>>"+rowCount)
        expect(rowCount).to.be.greaterThan(initialRowCountRollInMinimums)
    }).then(function()
    {
        cy.xpath('//*[contains(@kendo-grid,"rollInMinimumGrid")]//td[@data-field="FeeRate"]').should('have.text','0.5 %')
    })
});

// after(() => { 
//     var format = new Intl.NumberFormat('en-US', {style: 'currency', currency:'USD', minimumFractionDigits: 2});
//     var ratePlanString = data.feeType+data.minFeeFrequency+data.minScaleBasedOn+data.wibStart+data.wibEnd+format.format(data.minRoyaltyFee)+((data.feeRate)*100).toFixed(1)+" %"+format.format(data.grossSales)
//     var rollInString = data.rollInRange+data.rollMinFeeType+data.rollMinFeeFreq+data.rollMinFeeBasedOn+data.rollWIBStart+data.rollWIBEnd+format.format(data.rollMinRoyaltyFee)+((data.rollFeeRate)*100).toFixed(1)+" %"+format.format(data.rollGrossSales)

//     cy.wait(1000).then(function()
//     {
//         cy.log("ratePlanString>>>>>>>>>>>>>>>>>>"+ratePlanString)
//         cy.log("rollInString>>>>>>>>>>>>>>>>>>"+rollInString)
//     })
    
//     cy.wait(2000).then(function()
//     {
//         //forRatePlan>>>
//         cy.get('fdd-royalties-rate-plan-minimums.ng-isolate-scope > .k-grid > table > tbody').find('tr').each(($element, index, $list) =>
//         {
//             if($element.text().includes(ratePlanString))
//             {
//                 $element.find('td:nth-child(11)').click()
//                 cy.wait(1000)
//                 cy.get('.k-state-selected > .k-command-cell > .k-button').click()
//             }
//         })
//         //forRollIn>>>
//         cy.get('fdd-royalties-roll-in-minimums.ng-isolate-scope > div.ng-pristine > .k-grid > table >tbody').find('tr').each(($element, index, $list) =>
//         {
//             if($element.text().includes(rollInString))
//             {
//                 $element.find('td:nth-child(12)').click()
//                 cy.wait(1000)
//                 cy.get('.k-state-selected > .k-command-cell > .k-button').click()
//             }
//         })    
//     }).then(function()
//     {
//         fddManagementPage.save().click().then(function()
//         {
//             cy.wait(1000)
//             cy.waitUntil(() =>cy.get('#saveAllBtn').should('not.have.attr','class','pure-button ng-isolate-scope loading'))
//             cy.waitUntil(() =>cy.get('#saveAllBtn').should('have.attr','class','pure-button ng-isolate-scope'))
//         }) 
//     })
// });